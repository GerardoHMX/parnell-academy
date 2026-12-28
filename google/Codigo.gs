/**
 * Hoja de Google de Parnell Academy.
 * - Entrega a la web los horarios, las fechas, los precios y los medios de contacto.
 * - Recibe el formulario de la web y lo manda por correo a la academia.
 * Instrucciones de instalación: README.md, en esta misma carpeta
 */
// A este correo llegan los formularios. No depende de la pestaña Contacto, para que nadie los desvíe desde la hoja.
const CORREO = 'info@parnellacademy.com';
const MAXIMO_POR_HORA = 30;

// Columnas de cada pestaña y nombre con el que las usa la web
const PESTANAS = {
  Horarios: { 'Días': 'dias', 'Empieza': 'inicio', 'Termina': 'fin', 'Curso': 'curso', 'Curso en inglés': 'cursoEn', 'Para quién': 'publico', 'Modalidad': 'modalidad' },
  Fechas: { 'Tipo': 'tipo', 'Fecha': 'fecha', 'Título': 'titulo', 'Título en inglés': 'tituloEn', 'Detalle': 'detalle', 'Detalle en inglés': 'detalleEn', 'Etiqueta': 'etiqueta' },
  Precios: { 'Concepto': 'concepto', 'Concepto en inglés': 'conceptoEn', 'Detalle': 'detalle', 'Detalle en inglés': 'detalleEn', '1 mes': 'mes', '3 meses': 'trimestre', 'Precio suelto': 'precio', 'Por': 'unidad' },
  Contacto: { 'Medio': 'medio', 'Dato': 'valor' },
};

/** Crea las pestañas que falten, con sus columnas, desplegables, precios y contactos actuales. Se puede repetir: no toca las que ya existen. */
function prepararHoja() {
  const libro = SpreadsheetApp.getActive();
  Object.keys(PESTANAS).forEach(function (nombre) {
    if (libro.getSheetByName(nombre)) return; // nunca toca una pestaña que ya existe
    const hoja = libro.insertSheet(nombre);
    const columnas = Object.keys(PESTANAS[nombre]);
    hoja.getRange(1, 1, 1, columnas.length).setValues([columnas]).setFontWeight('bold').setBackground('#ffd33c');
    hoja.setFrozenRows(1);
    if (nombre === 'Horarios') {
      hoja.getRange('B2:C').setNumberFormat('@'); // horas como texto: 17:00
      desplegable(hoja, 'F2:F200', ['Primaria', 'Secundaria', 'Niños', 'Jóvenes', 'Adultos', 'Adultos y jóvenes']);
      desplegable(hoja, 'G2:G200', ['Presencial', 'Online']);
    }
    if (nombre === 'Fechas') {
      hoja.getRange('B2:B').setNumberFormat('dd/mm/yyyy');
      desplegable(hoja, 'A2:A200', ['Matrícula', 'Examen']);
      desplegable(hoja, 'G2:G200', ['Presencial', 'Online', 'Cambridge', 'DELE', 'DELF', 'DALF']);
      hoja.getRange('B2:B200').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
    }
    if (nombre === 'Precios') {
      const precios = [
        ['Idiomas', 'Languages', '2 clases de 1 hora por semana', '2 one-hour classes a week', 75, 195, '', ''],
        ['Cambridge', 'Cambridge', '2 clases por semana', '2 classes a week', 85, 225, '', ''],
        ['Clase particular', 'Private class', 'Para 1 persona', 'For 1 person', '', '', 25, 'hora'],
        ['Clase particular', 'Private class', 'Para 2 personas', 'For 2 people', '', '', 40, 'hora'],
        ['Matrícula', 'Enrolment', 'Válida hasta septiembre de 2027', 'Valid until September 2027', '', '', 60, ''],
      ];
      hoja.getRange(2, 1, precios.length, precios[0].length).setValues(precios);
    }
    if (nombre === 'Contacto') {
      const medios = [
        ['Teléfono', '952 494 094', 'Con espacios, como quieras que se lea'],
        ['WhatsApp', '628 013 616', 'Si no es español, con prefijo: +44…'],
        ['Correo', 'info@parnellacademy.com', 'El que se ve en la web. Los formularios llegan al que está en Apps Script'],
        ['Instagram', 'https://www.instagram.com/parnellacademy/', 'Dirección completa. Vacío: el icono se oculta'],
        ['Facebook', 'https://www.facebook.com/parnellacademy', 'Dirección completa. Vacío: el icono del pie se oculta'],
      ];
      hoja.getRange('B2:B').setNumberFormat('@'); // teléfonos como texto
      hoja.getRange(2, 1, medios.length, 3).setValues(medios);
      hoja.getRange('C1').setValue('Cómo escribirlo').setFontWeight('bold').setBackground('#ffd33c');
      hoja.autoResizeColumn(3);
    }
    hoja.autoResizeColumns(1, columnas.length);
  });
}

function desplegable(hoja, rango, opciones) {
  hoja.getRange(rango).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(opciones, true).setAllowInvalid(true).build());
}

/** La web pide los datos. Solo salen las pestañas conocidas y sus columnas. */
function doGet() {
  const salida = {};
  Object.keys(PESTANAS).forEach(function (nombre) {
    salida[nombre.toLowerCase()] = leer(nombre);
  });
  return json(salida);
}

function leer(nombre) {
  const libro = SpreadsheetApp.getActive();
  const hoja = libro.getSheetByName(nombre);
  if (!hoja || hoja.getLastRow() < 2) return [];
  const filas = hoja.getDataRange().getValues();
  const claves = filas.shift().map(function (c) { return PESTANAS[nombre][String(c).trim()]; });
  const zona = libro.getSpreadsheetTimeZone();
  return filas
    .map(function (fila) {
      const o = {};
      fila.forEach(function (v, i) {
        if (!claves[i]) return;
        if (v instanceof Date) v = Utilities.formatDate(v, zona, claves[i] === 'fecha' ? 'yyyy-MM-dd' : 'HH:mm');
        o[claves[i]] = typeof v === 'string' ? v.trim() : v;
      });
      return o;
    })
    // Se ignoran las filas a medio rellenar
    .filter(function (o) {
      if (nombre === 'Horarios') return o.dias && o.inicio && o.curso;
      if (nombre === 'Fechas') return o.tipo && /^\d{4}-\d{2}-\d{2}$/.test(o.fecha) && o.titulo;
      if (nombre === 'Contacto') return o.medio; // sin dato también cuenta: oculta la red social
      return o.concepto;
    });
}

/** Llega un formulario de la web. No se guarda en la hoja: solo se envía por correo. */
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.web) return json({ ok: true }); // campo trampa: lo rellenan los robots
    const t = function (v, max) { return String(v || '').trim().slice(0, max); };
    const nombre = t(d.nombre, 80).replace(/[\r\n]+/g, ' ');
    const telefono = t(d.telefono, 25);
    const correo = t(d.correo, 120);
    // Hace falta el nombre y, al menos, un teléfono o un correo válidos
    if (!nombre || (!telefono && !correo)) return json({ ok: false });
    if (telefono && !/^[0-9+()\s.\-]{9,25}$/.test(telefono)) return json({ ok: false });
    if (correo && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(correo)) return json({ ok: false });

    const cache = CacheService.getScriptCache();
    const clave = 'envios-' + Math.floor(Date.now() / 3600000);
    const enviados = Number(cache.get(clave) || 0);
    if (enviados >= MAXIMO_POR_HORA) return json({ ok: false });
    cache.put(clave, String(enviados + 1), 3600);

    const mensaje = {
      to: CORREO,
      name: 'Web de Parnell Academy',
      subject: 'Web: ' + (t(d.motivo, 60).replace(/[\r\n]+/g, ' ') || 'Consulta') + ' (' + nombre + ')',
      body: [
        'Nombre: ' + nombre,
        'Teléfono: ' + (telefono || '(no lo ha dejado)'),
        'Correo: ' + (correo || '(no lo ha dejado)'),
        !telefono ? null : 'WhatsApp: https://wa.me/' + telefono.replace(/\D/g, '').replace(/^00/, '').replace(/^([6789]\d{8})$/, '34$1'),
        'Necesita: ' + t(d.motivo, 60),
        'Le interesa: ' + t(d.interes, 60),
        'Idioma de la web: ' + (d.idioma === 'en' ? 'inglés' : 'español'),
        '',
        t(d.mensaje, 1500) || '(sin mensaje)',
      ].filter(function (linea) { return linea !== null; }).join('\n'),
    };
    if (correo) mensaje.replyTo = correo; // al responder, le llega a quien ha escrito
    MailApp.sendEmail(mensaje);
    return json({ ok: true });
  } catch (error) {
    console.error(error);
    return json({ ok: false });
  }
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
