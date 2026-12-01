// ══════════════════════════════════════════════════════════════
// BarrCan · AJUSTE A LA HOJA + IMPRESIÓN CONFIABLE (compartido)
// VERSION : v1.0   FECHA : 2026-12-01
// Problemas que resuelve:
//  1) Un documento que en la primera impresión cabía en su hoja, al cambiar el
//     contenido (más conceptos, opciones, una leyenda) se desbordaba y dejaba
//     media página sola (ej. presupuesto 055B: 4 páginas en vez de 3).
//     Ahora cada "hoja" del documento (.hoja, .page-break, .pagina, .pg-break o
//     [data-hoja]) se reduce AL VUELO (zoom, mínimo 62 %) lo justo para caber
//     en una sola página de papel, usando el tamaño y los márgenes de su @page.
//  2) El PDF salía en blanco / incompleto y había que repetirlo 2-3 veces:
//     window.print() se llamaba antes de que cargaran imágenes y fuentes, o se
//     tocaba el botón varias veces mientras el diálogo tardaba en abrir.
//     Ahora window.print() espera a imágenes + fuentes + 2 cuadros de pintura,
//     aplica el ajuste y evita abrir dos diálogos a la vez.
// Uso: BCFitTag() devuelve el <script> listo para insertar antes de </body>
//      de cualquier documento que se imprime (lo hace abrir_doc.js solo).
// ══════════════════════════════════════════════════════════════
(function () {
  function bcFitInit() {
    if (document.documentElement.__bcFit) return; document.documentElement.__bcFit = 1; // por documento: document.open() borra los listeners
    var CAND = '.hoja,.page-break,.pagina,.pg-break,[data-hoja]';
    var MIN = 0.62, PX_MM = 96 / 25.4;

    function aPx(txt) {
      var m = /^(-?[\d.]+)(mm|cm|in|px|pt)?$/.exec(String(txt || '').trim());
      if (!m) return null; var n = parseFloat(m[1]), u = m[2] || 'px';
      return u === 'mm' ? n * PX_MM : u === 'cm' ? n * PX_MM * 10 : u === 'in' ? n * 96 : u === 'pt' ? n * 96 / 72 : n;
    }
    // Área imprimible según el @page del documento (o carta con 10 mm de margen)
    function area() {
      var W = 8.5 * 96, H = 11 * 96, mt = 10 * PX_MM, mr = mt, mb = mt, ml = mt, ok = true;
      try {
        for (var i = 0; i < document.styleSheets.length; i++) {
          var rs; try { rs = document.styleSheets[i].cssRules; } catch (e) { continue; }
          for (var j = 0; j < rs.length; j++) {
            var r = rs[j]; if (r.type !== 6) continue; // CSSPageRule
            var st = r.style, sz = (st.getPropertyValue('size') || '').toLowerCase();
            if (sz) {
              if (/\d\s*(mm|cm|in|px)/.test(sz)) { var p = sz.split(/\s+/); var w = aPx(p[0]), h = aPx(p[1] || p[0]); if (w && h) { W = w; H = h; } }
              else if (/a4/.test(sz)) { W = 210 * PX_MM; H = 297 * PX_MM; }
              if (/landscape/.test(sz)) { var t = W; W = Math.max(W, H); H = Math.min(t, H); }
            }
            var mg = (st.getPropertyValue('margin') || '').trim();
            if (mg) {
              var v = mg.split(/\s+/).map(aPx); if (v.some(function (x) { return x == null; })) continue;
              if (v.length === 1) { mt = mr = mb = ml = v[0]; }
              else if (v.length === 2) { mt = mb = v[0]; mr = ml = v[1]; }
              else if (v.length === 3) { mt = v[0]; mr = ml = v[1]; mb = v[2]; }
              else { mt = v[0]; mr = v[1]; mb = v[2]; ml = v[3]; }
            }
          }
        }
      } catch (e) {}
      return { w: W - ml - mr, h: H - mt - mb };
    }
    function hojas() {
      var todos = Array.prototype.slice.call(document.querySelectorAll(CAND));
      return todos.filter(function (el) { return !todos.some(function (o) { return o !== el && o.contains(el); }); });
    }
    function aplicar() {
      var hs = hojas(); if (!hs.length) return;
      var a = area(), b = document.body, ant = b.style.width, antMin = b.style.minWidth;
      hs.forEach(function (h) { h.style.zoom = ''; });
      b.style.width = a.w + 'px'; b.style.minWidth = a.w + 'px'; // medir con el ancho real de la hoja
      var med = hs.map(function (h) { return h.getBoundingClientRect().height; });
      b.style.width = ant; b.style.minWidth = antMin;
      hs.forEach(function (h, i) {
        var esc = Math.min(1, (a.h - 3) / (med[i] || 1));
        if (esc < 1) h.style.zoom = String(Math.max(MIN, Math.floor(esc * 1000) / 1000));
      });
    }
    function quitar() { hojas().forEach(function (h) { h.style.zoom = ''; }); }
    window.addEventListener('beforeprint', aplicar);
    window.addEventListener('afterprint', quitar);
    window.bcFitAplicar = aplicar;

    // window.print() confiable: espera imágenes + fuentes, ajusta y no se duplica
    var imprimirOriginal = window.__bcPrintOrig || (window.__bcPrintOrig = window.print.bind(window)), ocupado = false;
    window.print = function () {
      if (ocupado) return; ocupado = true;
      var esperas = Array.prototype.slice.call(document.images).map(function (im) {
        if (im.complete && im.naturalWidth) return Promise.resolve();
        return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
      });
      if (document.fonts && document.fonts.ready) esperas.push(document.fonts.ready);
      var lanzado = false;
      function lanzar() {
        if (lanzado) return; lanzado = true;
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          setTimeout(function () {
            try { aplicar(); } catch (e) {}
            try { imprimirOriginal(); } catch (e) {}
            setTimeout(function () { ocupado = false; }, 1500);
          }, 250);
        }); });
      }
      Promise.all(esperas).then(lanzar, lanzar);
      setTimeout(lanzar, 6000); // no esperar más de 6 s por una imagen lenta
    };
  }
  window.BCFitTag = function () { return '<script>(' + bcFitInit.toString() + ')();<\/script>'; };
})();
