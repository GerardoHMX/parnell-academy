// Datos de respaldo: se ven si la hoja de Google aún no está conectada o no responde.
// Horarios y fechas son de ejemplo; los precios son los reales del curso 2026/2027.
export const DATOS = {
  ejemplo: true,
  horarios: [
    { dias: 'Lunes y miércoles', inicio: '17:00', fin: '18:00', curso: 'Inglés para niños', cursoEn: 'English for children', publico: 'Primaria', modalidad: 'Presencial' },
    { dias: 'Martes y jueves', inicio: '18:00', fin: '19:00', curso: 'Inglés, Cambridge B1', cursoEn: 'English, Cambridge B1', publico: 'Jóvenes', modalidad: 'Presencial' },
    { dias: 'Lunes y miércoles', inicio: '10:00', fin: '11:00', curso: 'Español desde cero, A1', cursoEn: 'Spanish from scratch, A1', publico: 'Adultos', modalidad: 'Presencial' },
    { dias: 'Martes y jueves', inicio: '19:00', fin: '20:00', curso: 'Conversación en inglés', cursoEn: 'English conversation', publico: 'Adultos', modalidad: 'Online' },
  ],
  fechas: [
    { tipo: 'Matrícula', fecha: '2027-01-11', titulo: 'Inglés B1, preparación Cambridge', tituloEn: 'English B1, Cambridge preparation', detalle: 'Adultos y jóvenes', detalleEn: 'Adults and teenagers', etiqueta: 'Presencial' },
    { tipo: 'Matrícula', fecha: '2027-01-12', titulo: 'Español desde cero, A1', tituloEn: 'Spanish from scratch, A1', detalle: 'Adultos', detalleEn: 'Adults', etiqueta: 'Presencial' },
    { tipo: 'Matrícula', fecha: '2027-01-18', titulo: 'Conversación en inglés', tituloEn: 'English conversation', detalle: 'Adultos', detalleEn: 'Adults', etiqueta: 'Online' },
    { tipo: 'Examen', fecha: '2027-02-20', titulo: 'B2 First', tituloEn: 'B2 First', detalle: 'Inglés, Cambridge', detalleEn: 'English, Cambridge', etiqueta: 'Cambridge' },
    { tipo: 'Examen', fecha: '2027-03-13', titulo: 'DELE A2', tituloEn: 'DELE A2', detalle: 'Español, para la nacionalidad', detalleEn: 'Spanish, for nationality', etiqueta: 'DELE' },
    { tipo: 'Examen', fecha: '2027-04-10', titulo: 'DELF B1', tituloEn: 'DELF B1', detalle: 'Francés', detalleEn: 'French', etiqueta: 'DELF' },
  ],
  precios: [
    { concepto: 'Idiomas', conceptoEn: 'Languages', detalle: '2 clases de 1 hora por semana', detalleEn: '2 one-hour classes a week', mes: 75, trimestre: 195 },
    { concepto: 'Cambridge', conceptoEn: 'Cambridge', detalle: '2 clases por semana', detalleEn: '2 classes a week', mes: 85, trimestre: 225 },
    { concepto: 'Clase particular', conceptoEn: 'Private class', detalle: 'Para 1 persona', detalleEn: 'For 1 person', precio: 25, unidad: 'hora' },
    { concepto: 'Clase particular', conceptoEn: 'Private class', detalle: 'Para 2 personas', detalleEn: 'For 2 people', precio: 40, unidad: 'hora' },
    { concepto: 'Matrícula', conceptoEn: 'Enrolment', detalle: 'Válida hasta septiembre de 2027', detalleEn: 'Valid until September 2027', precio: 60 },
  ],
};
