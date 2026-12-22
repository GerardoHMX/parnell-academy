// Borrador de las páginas legales. Debe revisarlo la academia (o su asesoría) antes de publicar.
import { CONFIG as c } from '../config.js';

const falta = (valor, aviso) => valor || `<mark>${aviso}</mark>`;
const direccion = 'Plaza del Bulevar, Edif. Supersol, 1.ª planta, local 7, 29649 Mijas Costa, Málaga';
const correo = `<a href="mailto:${c.correo}">${c.correo}</a>`;
const aepd = '<a href="https://www.aepd.es">www.aepd.es</a>';

const titularEs = `<ul><li>Titular: ${falta(c.razonSocial, 'PENDIENTE: nombre o razón social')}</li><li>NIF: ${falta(c.nif, 'PENDIENTE: NIF')}</li><li>Domicilio: ${direccion}</li><li>Teléfono: ${c.telefono.visible}</li><li>Correo: ${correo}</li></ul>`;
const titularEn = `<ul><li>Owner: ${falta(c.razonSocial, 'PENDING: name or company name')}</li><li>Tax ID (NIF): ${falta(c.nif, 'PENDING: tax ID')}</li><li>Address: ${direccion}</li><li>Phone: ${c.telefono.visible}</li><li>Email: ${correo}</li></ul>`;

export const LEGAL = {
  aviso: {
    rutas: { es: '/aviso-legal/', en: '/en/legal-notice/' },
    es: ['Aviso legal', `<h2>Quién está detrás de esta web</h2>${titularEs}
<h2>Uso de la web</h2><p>Esta web informa sobre los cursos y servicios de Parnell Academy. Al usarla te comprometes a hacerlo de forma lícita y sin dañar su funcionamiento.</p>
<h2>Información publicada</h2><p>Procuramos que los horarios, las fechas y los precios estén al día. Pueden cambiar, así que confírmalos con nosotros antes de matricularte.</p>
<h2>Propiedad intelectual</h2><p>Los textos, el logotipo, el personaje y las ilustraciones pertenecen a Parnell Academy o se usan con permiso. No se pueden reproducir sin autorización. Los nombres de los exámenes oficiales pertenecen a sus respectivos titulares.</p>
<h2>Enlaces a otras webs</h2><p>Enlazamos a servicios como WhatsApp, Instagram, Facebook y Google Maps. No controlamos su contenido ni sus condiciones.</p>
<h2>Ley aplicable</h2><p>Esta web se rige por la legislación española.</p>`],
    en: ['Legal notice', `<h2>Who is behind this website</h2>${titularEn}
<h2>Using this website</h2><p>This website gives information about the courses and services of Parnell Academy. By using it you agree to do so lawfully and without harming how it works.</p>
<h2>Published information</h2><p>We try to keep timetables, dates and prices up to date. They may change, so please confirm them with us before you enrol.</p>
<h2>Intellectual property</h2><p>The texts, logo, character and illustrations belong to Parnell Academy or are used with permission. They may not be reproduced without authorisation. The names of official exams belong to their respective owners.</p>
<h2>Links to other websites</h2><p>We link to services such as WhatsApp, Instagram, Facebook and Google Maps. We do not control their content or terms.</p>
<h2>Applicable law</h2><p>This website is governed by Spanish law. If the two versions differ, the Spanish text prevails.</p>`],
  },
  privacidad: {
    rutas: { es: '/privacidad/', en: '/en/privacy/' },
    es: ['Política de privacidad', `<h2>Responsable de tus datos</h2>${titularEs}
<h2>Qué datos pedimos y para qué</h2><p>En el formulario pedimos tu nombre, tu teléfono, el curso que te interesa y, si quieres, un mensaje. Los usamos solo para responderte y, si lo pides, para organizar tu prueba de nivel. No enviamos publicidad.</p>
<h2>Base legal</h2><p>Tu consentimiento, que das al marcar la casilla del formulario. Puedes retirarlo cuando quieras escribiendo a ${correo}.</p>
<h2>Menores de edad</h2><p>Si la consulta es para un menor de 14 años, el formulario debe rellenarlo su madre, su padre o su tutor. No incluyas en el mensaje datos de salud ni informes escolares; es mejor hablarlo en persona.</p>
<h2>Quién más puede tratar los datos</h2><p>El formulario se envía a través de los servicios de Google, que nos hace llegar tu consulta por correo electrónico. Google puede tratar datos fuera del Espacio Económico Europeo con las garantías que prevé la normativa. No vendemos ni cedemos tus datos a nadie más, salvo obligación legal.</p>
<h2>Cuánto tiempo los guardamos</h2><p>${'<mark>PENDIENTE DE CONFIRMAR:</mark>'} un máximo de 12 meses desde el último contacto si no llegas a matricularte.</p>
<h2>Tus derechos</h2><p>Puedes pedir acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o llevártelos a otro sitio. Escríbenos a ${correo}. Si crees que no lo hemos hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (${aepd}).</p>`],
    en: ['Privacy policy', `<h2>Who is responsible for your data</h2>${titularEn}
<h2>What we ask for and why</h2><p>The form asks for your name, your phone number, the course you are interested in and, if you like, a message. We only use this to reply to you and, if you ask for it, to arrange your level test. We do not send advertising.</p>
<h2>Legal basis</h2><p>Your consent, which you give by ticking the box on the form. You can withdraw it at any time by writing to ${correo}.</p>
<h2>Children</h2><p>If the enquiry is for a child under 14, a parent or guardian must fill in the form. Please do not include health details or school reports in the message; it is better to discuss those in person.</p>
<h2>Who else may handle the data</h2><p>The form is sent through Google’s services, which deliver your enquiry to us by email. Google may process data outside the European Economic Area with the safeguards required by law. We do not sell or pass on your data to anyone else, unless the law requires it.</p>
<h2>How long we keep it</h2><p>${'<mark>TO BE CONFIRMED:</mark>'} up to 12 months from our last contact if you do not enrol.</p>
<h2>Your rights</h2><p>You can ask to see your data, correct it, delete it, limit or object to its use, or take it elsewhere. Write to ${correo}. If you think we have not handled it properly, you can complain to the Spanish Data Protection Agency (${aepd}).</p>`],
  },
  cookies: {
    rutas: { es: '/cookies/', en: '/en/cookies/' },
    es: ['Cookies', `<h2>Esta web no usa cookies propias</h2><p>No usamos cookies de publicidad ni de estadísticas, y por eso no verás ningún aviso para aceptarlas.</p>
<h2>Qué se guarda en tu navegador</h2><p>Guardamos una copia de los horarios, las fechas y los precios para que la página cargue antes. No contiene datos personales y puedes borrarla desde los ajustes del navegador.</p>
<h2>El mapa de Google</h2><p>El mapa solo se carga si pulsas «Ver el mapa». A partir de ese momento, Google puede instalar sus propias cookies. Si prefieres evitarlo, usa la dirección que aparece junto al mapa.</p>`],
    en: ['Cookies', `<h2>This website does not set its own cookies</h2><p>We do not use advertising or analytics cookies, which is why you won’t see a notice asking you to accept them.</p>
<h2>What is stored in your browser</h2><p>We keep a copy of the timetable, dates and prices so that the page loads faster. It contains no personal data and you can delete it from your browser settings.</p>
<h2>The Google map</h2><p>The map only loads if you press “Show the map”. From then on, Google may set its own cookies. If you would rather avoid that, use the address shown next to the map.</p>`],
  },
};
