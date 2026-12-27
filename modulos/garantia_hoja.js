// BARRCAN · modulos/garantia_hoja.js · v1.3 (2026-12-26) - la garantía empieza en la fecha de ENTREGA; se agrega 'Fecha de firma'
// (v1.2 2026-12-12) - acta de inspección (cancel existente)
// (v1.1 2026-12-12) - agrega exclusión de hongo/moho en el silicón
// (v1.0 2026-12-11)
// Hoja de Garantía de 6 meses (HTML). La usan entregas.html (última página del Reporte de Instalación)
// y firmar_garantia.html (firma electrónica del cliente). Texto = doc "Garantía BarrCan — 6 meses".
(function(){
// ---- Hoja de Garantía de 6 meses (última página del Reporte de Instalación) ----
// v3.68.0: se agrega al final del reporte de instalación, ya con el cliente, el folio, la fecha de
// instalación y la fecha de vencimiento (6 meses) llenos. Texto = doc "Garantía BarrCan — 6 meses".
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function vence(iso) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return '';
  var y = +m[1], mo = +m[2] - 1 + 6, d = +m[3];
  var f = new Date(y, mo, 1);
  var ult = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
  f.setDate(Math.min(d, ult));
  return f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0');
}
function fechaLarga(iso) {
  var M = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  return m ? (parseInt(m[3], 10) + ' de ' + M[parseInt(m[2], 10) - 1] + ' de ' + m[1]) : '________________';
}
function hoja(o) {
  o = o || {};
  var cliente = o.cliente || '', folio = o.folio || '', fechaIso = o.fechaIso || '', desc = o.desc || '';
  var venceIso = vence(fechaIso);
  // v1.3: fecha de firma = la de la firma electrónica; si no hay, la capturada a mano (o.fechaFirma, AAAA-MM-DD); si no, queda en blanco para llenarse
  var fechaFirmaTxt = (o.firma && o.firma.png && o.firma.fecha) ? esc(String(o.firma.fecha).replace(/(,| a las| a la| a\.? ?m\.?).*$/,'').replace(/\s+\d{1,2}:\d{2}.*$/,'').trim())
    : (o.fechaFirma ? fechaLarga(o.fechaFirma) : '____ / ____ / ________');
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  var li = function(t) { return '<li>' + t + '</li>'; };
  return '<div class="gx">'
    + '<style>.gx{page-break-before:always;max-width:700px;margin:0 auto;padding:10px;color:#1F2937;font-family:Arial,sans-serif}'
    + '.gx-top{background:#1B3A5C;color:#fff;border-radius:8px;padding:12px 16px;display:flex;justify-content:space-between;align-items:flex-end}'
    + '.gx-logo{font-family:Georgia,serif;font-weight:bold;font-size:24px}.gx-logo span{color:#C8923A}'
    + '.gx-sub{font-size:8px;letter-spacing:2px;text-transform:uppercase;color:#C8923A}'
    + '.gx-t{text-align:right;font-family:Georgia,serif;font-weight:bold;font-size:16px}.gx-t small{display:block;font:11px Arial;opacity:.8;font-weight:normal}'
    + '.gx h3{font-family:Georgia,serif;font-size:12.5px;color:#1B3A5C;margin:11px 0 4px;padding-top:7px;border-top:2px solid #C8923A;page-break-after:avoid}'
    + '.gx p{font-size:10.5px;line-height:1.5;margin:2px 0}'
    + '.gx ul{list-style:none;margin:2px 0;padding:0}.gx li{font-size:10.3px;line-height:1.4;padding:3px 0 3px 15px;position:relative;border-bottom:1px solid #e5e9ef;page-break-inside:avoid}'
    + '.gx li:before{content:"";position:absolute;left:0;top:8px;width:6px;height:6px;background:#C8923A;border-radius:50%}'
    + '.gx table{width:100%;border-collapse:collapse;margin:4px 0}.gx th{background:#1B3A5C;color:#fff;font-size:10px;text-align:left;padding:5px 7px}'
    + '.gx td{font-size:10px;line-height:1.4;padding:5px 7px;border-bottom:1px solid #e5e9ef;vertical-align:top}.gx td.k{font-weight:bold;color:#1B3A5C;background:#F5F7FA;width:28%}'
    + '.gx-al{background:#FDF3E7;border-left:5px solid #C8923A;border-radius:6px;padding:8px 12px;margin:8px 0;page-break-inside:avoid}'
    + '.gx-al b{color:#1B3A5C;font-size:11.5px}.gx-al p{margin-top:3px}'
    + '.gx-st{display:flex;gap:9px;align-items:flex-start;margin:4px 0;page-break-inside:avoid}.gx-st i{flex:none;width:21px;height:21px;border-radius:50%;background:#C8923A;color:#fff;font:bold 11px/21px Arial;text-align:center;font-style:normal}'
    + '.gx-dat{page-break-inside:avoid}.gx-dat td{height:24px}'
    + '.gx-fi{display:flex;gap:30px;margin-top:10px}.gx-fi>div{flex:1;font-size:10px;text-align:center}.gx-fi u{display:block;border-top:1px solid #1F2937;padding-top:3px;text-decoration:none}.gx-img{display:block;margin:0 auto;height:56px;max-width:100%;object-fit:contain}.gx-sp{display:block;height:56px}.gx-ok{margin-top:8px;font-size:9.5px;color:#1E8449;text-align:center;font-weight:bold}.gx-pend{margin-top:8px;font-size:9.5px;color:#8A6D3B;text-align:center;word-break:break-all}'
    + '.gx-pie{margin-top:10px;border-top:1px solid #e5e9ef;padding-top:5px;font-size:9px;color:#64748B;text-align:center}</style>'
    + '<div class="gx-top"><div><div class="gx-logo">Barr<span>Can</span></div><div class="gx-sub">Cancelería · Aluminio · Vidrio</div></div>'
    + '<div class="gx-t">Garantía de 6 meses<small>Canceles de baño, ventanas y puertas</small></div></div>'
    + '<h3 style="border-top:0;margin-top:10px">1. Objeto y vigencia</h3>'
    + '<p>BarrCan garantiza durante <b>6 meses</b> los productos que fabrica e instala: canceles de baño, ventanas, puertas, fijos, mosquiteros, espejos y demás trabajos de cancelería de aluminio y vidrio.</p>'
    + '<p>Los 6 meses se cuentan desde la <b>fecha de entrega</b> del trabajo, registrada en este reporte. Cubre defectos de fabricación, de materiales y de instalación, y se hace válida con el folio de tu presupuesto o recibo.</p>'
    + '<h3>2. Qué cubre, por rubro</h3>'
    + '<p>Todo lo que se lista se repara o se repone <b>sin costo y sin deducible</b>, con piezas y mano de obra incluidas.</p>'
    + '<table><tr><th>Rubro</th><th>Qué cubre</th></tr>'
    + '<tr><td class="k">Canceles de baño (corredizos, abatibles, escuadra y sin marco)</td><td>Carretillas, bisagras, clips, jaladeras, sellos y hules con falla. Filtración de agua por sellado o hules. Puertas que rozan, no cierran o se descuadran. Vidrio templado con defecto de fabricación, incluida la rotura espontánea sin golpe.</td></tr>'
    + '<tr><td class="k">Ventanas y puertas de aluminio</td><td>Carretillas, felpas, guías, empaques y chapas de fábrica con falla. Filtración de aire o agua por sellado o instalación. Ajuste de hojas y nivelación. Vidrio con defecto de fabricación.</td></tr>'
    + '<tr><td class="k">Fijos, espejos, barandales y vidrios sueltos</td><td>Defectos de fabricación del vidrio o del bastidor. Falla de fijación, anclaje o sellado. Desprendimiento causado por la instalación.</td></tr>'
    + '<tr><td class="k">Instalación, en todos los rubros</td><td>Ajuste, nivelación, sellado y fijación mal ejecutados.</td></tr></table>'
    + '<p style="font-size:9px;color:#64748B">Mano de obra incluida en CDMX y Área Metropolitana. Fuera de esa zona, el traslado se cotiza antes de la visita.</p>'
    + '<div class="gx-al"><b>Importante: espera 24 horas antes de usar tu baño nuevo</b>'
    + '<p>Después de la instalación, no uses la regadera ni mojes el sellado durante <b>al menos 24 horas</b>. Si el silicón se moja antes de curar, el agua lo diluye y puede aparecer filtración.</p></div>'
    + '<h3>3. Qué no cubre</h3><ul>'
    + li('Golpes, impactos, mal uso, fuerza excesiva o cargas colgadas del vidrio o de la puerta.')
    + li('Filtraciones por usar la regadera o mojar el sellado antes de las 24 horas de curado del silicón.')
    + li('Productos químicos, solventes o limpiadores abrasivos.')
    + li('Reparaciones, modificaciones o retiros hechos por personal ajeno a BarrCan.')
    + li('Humedad que venga de muros, losa, tubería o de la edificación.')
    + li('Hongo o moho en el silicón por humedad, poca ventilación o falta de limpieza.')
    + li('Fuerza mayor: sismo, inundación, incendio, vandalismo y robo.')
    + li('Desgaste normal por uso, rayones leves, manchas y cambio de color por exposición.')
    + li('Vidrio con orilla o canto dañado que no se reportó al recibir el trabajo.')
    + li('Material suministrado por el cliente: en ese caso solo se garantiza la instalación.')
    + li('Productos que BarrCan no fabricó ni instaló.')
    + '</ul>'
    + '<h3>4. Cómo reportar una incidencia</h3>'
    + '<p>Escríbenos por WhatsApp al <b>56 1515 8415</b> con tu nombre, el folio de tu presupuesto o recibo, una descripción del problema y fotos o un video corto.</p>'
    + '<div class="gx-st"><i>1</i><p>Confirmamos la recepción y te contactamos en un máximo de <b>2 días hábiles</b>.</p></div>'
    + '<div class="gx-st"><i>2</i><p>Agendamos una visita de revisión, normalmente dentro de los <b>5 días hábiles</b> siguientes.</p></div>'
    + '<div class="gx-st"><i>3</i><p>Si la incidencia está cubierta, reparamos o reponemos la pieza sin costo. Si hay que fabricar vidrio, te informamos el tiempo estimado al revisar.</p></div>'
    + '<div class="gx-st"><i>4</i><p>Si no está cubierta, te lo explicamos por escrito y te ofrecemos la reparación con costo.</p></div>'
    + '<p style="font-size:9px;color:#64748B">La reparación o reposición no amplía el plazo original de 6 meses.</p>'
    + '<div style="page-break-inside:avoid"><h3>5. Condiciones y cuidados</h3>'
    + '<p>Para hacer efectiva la garantía, el trabajo debe estar liquidado y la incidencia debe reportarse dentro de la vigencia. Estos cuidados mantienen tu garantía:</p><ul>'
    + li('Limpia el vidrio con agua y jabón neutro, con un paño suave o microfibra, y sécalo para evitar marcas de sarro.')
    + li('No uses abrasivos, solventes, cloro ni espátulas sobre el vidrio, los herrajes o el silicón.')
    + li('Mantén limpios los rieles y los desagües.')
    + li('No cuelgues objetos del vidrio ni fuerces las puertas.')
    + li('Avísanos de inmediato ante cualquier filtración, ruido o roce.')
    + '</ul><p style="margin-top:5px">Esta garantía no sustituye los derechos que la ley otorga al consumidor. Al terminar los 6 meses puedes contratar la <b>Garantía Extendida</b> de 1 año: barrcan.com.mx/pages/garantia-extendida</p></div>'
    + '<div class="gx-dat"><h3>6. Datos de tu garantía</h3>'
    + '<table><tr><td class="k">Cliente</td><td>' + esc(cliente) + '</td><td class="k">Folio</td><td>' + esc(folio) + '</td></tr>'
    + '<tr><td class="k">Producto o trabajo</td><td>' + (desc ? esc(desc) : '') + '</td><td class="k">Fecha de entrega (inicio de la garantía)</td><td>' + fechaLarga(fechaIso) + '</td></tr>'
    + '<tr><td class="k">Fecha de firma</td><td>' + fechaFirmaTxt + '</td><td class="k">Vigente hasta (6 meses)</td><td><b>' + fechaLarga(venceIso) + '</b></td></tr></table>'
    + '<div class="gx-al"><b>Curado del silicón</b><p>El cliente confirma que fue informado de las 24 horas de curado antes de usar la regadera y de los cuidados de limpieza de esta garantía.</p></div>'
    + '<div class="gx-fi">'
    + '<div>' + (o.firmaBarrcan ? '<img src="' + o.firmaBarrcan + '" class="gx-img">' : '<span class="gx-sp"></span>') + '<u>Por BarrCan · Mauricio Barrera Espinosa</u></div>'
    + '<div>' + (o.firma && o.firma.png ? '<img src="' + o.firma.png + '" class="gx-img">' : '<span class="gx-sp"></span>') + '<u>Por el cliente · ' + esc(o.firma && o.firma.nombre ? o.firma.nombre : cliente) + '</u></div></div>'
    + (o.firma && o.firma.png
        ? '<p class="gx-ok">✔ Firmada electrónicamente por ' + esc(o.firma.nombre || cliente) + (o.firma.fecha ? ' · ' + esc(o.firma.fecha) : '') + (o.firma.hash ? ' · Huella ' + esc(String(o.firma.hash).slice(0, 16)) : '') + '</p>'
        : (o.liga ? '<p class="gx-pend">Firma electrónica pendiente. El cliente puede firmar desde su celular en: <b>' + esc(o.liga) + '</b></p>' : ''))
    + '</div>'
    + '<div class="gx-pie">BarrCan · Privada Santa Cruz 23, Col. San Simón Ticumac, Benito Juárez, CDMX · WhatsApp 56 1515 8415 · ventas@barrcan.com.mx</div>'
    + '</div>';
}



// ---- v1.2 (2026-12-12): ACTA DE INSPECCIÓN para Garantía Extendida de CANCEL EXISTENTE ----
var CRITERIOS = [
  { id: 'func',   nombre: 'Funcionamiento',            ayuda: 'Desliza, cierra y ajusta sin rozar ni trabarse' },
  { id: 'herr',   nombre: 'Herrajes',                  ayuda: 'Carretillas, bisagras, jaladeras: desgaste o corrosión' },
  { id: 'sellos', nombre: 'Sellos, hules y silicón',   ayuda: 'Resecos, con hongo o con filtración' },
  { id: 'vidrio', nombre: 'Vidrio',                    ayuda: 'Cantos, esquinas, rayones profundos, marca de templado' },
  { id: 'sarro',  nombre: 'Sarro, sosa y jabón',       ayuda: 'Incrustación en vidrio, rieles y herrajes' },
  { id: 'inst',   nombre: 'Instalación',               ayuda: 'Nivelación, anclaje y sellado perimetral' }
];
var NIVEL = ['0 · Bien', '1 · Desgaste', '2 · Mal'];
function money(n) { return '$' + Number(n || 0).toLocaleString('es-MX', { maximumFractionDigits: 0 }); }
function acta(o) {
  o = o || {};
  var m = /<style>[\s\S]*?<\/style>/.exec(hoja({}));
  var css = m ? m[0] : '';
  var cr = o.criterios || {};
  var filas = CRITERIOS.map(function (c) {
    var v = cr[c.id] || { p: 0, n: '' };
    return '<tr><td class="k">' + esc(c.nombre) + '</td><td>' + NIVEL[v.p] + '</td><td>' + esc(v.n || '') + '</td></tr>';
  }).join('');
  var fotos = (o.fotos || []).map(function (f) { return '<img src="' + f + '" style="height:92px;border-radius:6px;border:1px solid #e5e9ef;margin:2px">'; }).join('');
  return '<div class="gx">' + css
    + '<div class="gx-top"><div><div class="gx-logo">Barr<span>Can</span></div><div class="gx-sub">Cancelería · Aluminio · Vidrio</div></div>'
    + '<div class="gx-t">Inspección y Garantía Extendida<small>Cancel existente</small></div></div>'
    + '<h3 style="border-top:0;margin-top:10px">1. Datos</h3>'
    + '<table><tr><td class="k">Cliente</td><td>' + esc(o.cliente) + '</td><td class="k">Folio</td><td>' + esc(o.folio) + '</td></tr>'
    + '<tr><td class="k">Cancel</td><td colspan="3">' + esc(o.producto) + '</td></tr>'
    + '<tr><td class="k">Domicilio</td><td>' + esc(o.direccion) + '</td><td class="k">Fecha de inspección</td><td>' + fechaLarga(o.fecha) + '</td></tr></table>'
    + '<h3>2. Resultado de la inspección</h3>'
    + '<table><tr><th>Revisión</th><th>Calificación</th><th>Observación</th></tr>' + filas + '</table>'
    + '<p><b>Puntos totales: ' + (o.puntos || 0) + '</b> (cada punto suma 1 % a la prima).</p>'
    + (o.preexistentes ? '<div class="gx-al"><b>Condiciones que ya existen y NO se cubren</b><p>' + esc(o.preexistentes) + '</p></div>' : '')
    + (fotos ? '<h3>3. Fotos de la inspección</h3><div>' + fotos + '</div>' : '')
    + '<h3>' + (fotos ? '4' : '3') + '. Prima de la Garantía Extendida (' + esc(o.plan) + ')</h3>'
    + '<table><tr><td class="k">Costo de reposición del cancel</td><td>' + money(o.costo) + '</td></tr>'
    + '<tr><td class="k">Porcentaje aplicado</td><td>' + o.porcBase + ' % base + 8 % por cancel existente + ' + (o.puntos || 0) + ' % por inspección = <b>' + o.porcTotal + ' %</b></td></tr>'
    + '<tr><td class="k">Prima (mínimo $990)</td><td>' + money(o.prima) + '</td></tr>'
    + (o.creditoVisita ? '<tr><td class="k">Crédito por visita de inspección</td><td>− ' + money(o.creditoVisita) + '</td></tr>' : '')
    + '<tr><td class="k">Total a pagar</td><td><b>' + money(o.total) + '</b></td></tr></table>'
    + '<h3>' + (fotos ? '5' : '4') + '. Condiciones especiales de cancel existente</h3><ul>'
    + '<li>La vigencia es de <b>1 año</b> a partir de la fecha de esta inspección. No existe garantía base previa de BarrCan sobre este cancel.</li>'
    + '<li>No se cubren las condiciones anotadas en esta acta como existentes. BarrCan puede repararlas con costo antes de iniciar la cobertura.</li>'
    + '<li>Se excluye la rotura espontánea del vidrio templado. La cobertura de vidrio es de 1 pieza, con el deducible del plan contratado.</li>'
    + '<li>Aplican las demás condiciones de la Garantía Extendida (deducible solo en vidrio, 1 visita anual de limpieza y revisión, fuerza mayor y desgaste normal fuera de cobertura).</li>'
    + '<li>Hongo, sarro y suciedad no se cubren; la visita anual incluye su limpieza.</li>'
    + '</ul>'
    + '<div class="gx-dat"><div class="gx-fi">'
    + '<div>' + (o.firmaBarrcan ? '<img src="' + o.firmaBarrcan + '" class="gx-img">' : '<span class="gx-sp"></span>') + '<u>Por BarrCan · Mauricio Barrera Espinosa</u></div>'
    + '<div>' + (o.firma && o.firma.png ? '<img src="' + o.firma.png + '" class="gx-img">' : '<span class="gx-sp"></span>') + '<u>Por el cliente · ' + esc(o.firma && o.firma.nombre ? o.firma.nombre : o.cliente) + '</u></div></div>'
    + (o.firma && o.firma.png ? '<p class="gx-ok">✔ Firmada electrónicamente por ' + esc(o.firma.nombre || o.cliente) + (o.firma.fecha ? ' · ' + esc(o.firma.fecha) : '') + (o.firma.hash ? ' · Huella ' + esc(String(o.firma.hash).slice(0, 16)) : '') + '</p>' : '')
    + '</div>'
    + '<div class="gx-pie">BarrCan · WhatsApp 56 1515 8415 · ventas@barrcan.com.mx</div></div>';
}

window.BCGarantia = { vence: vence, fechaLarga: fechaLarga, hoja: hoja, acta: acta, CRITERIOS: CRITERIOS, NIVEL: NIVEL };
})();
