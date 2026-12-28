// Datos generales de la academia y enlaces. Es el primer sitio donde mirar para cambiar algo.
export const CONFIG = {
  web: 'https://parnellacademy.com',
  nombre: 'Parnell Academy',
  telefono: { visible: '952 494 094', enlace: '+34952494094' },
  whatsapp: { visible: '628 013 616', enlace: '34628013616' },
  correo: 'info@parnellacademy.com',
  instagram: 'https://www.instagram.com/parnellacademy/',
  facebook: 'https://www.facebook.com/parnellacademy',
  direccion: ['Plaza del Bulevar,', 'Edif. Supersol, 1.ª planta, local 7', '29649 Mijas Costa, Málaga'],
  mapa: 'Parnell Academy, La Cala de Mijas, Málaga',

  // Dirección de la aplicación web de la hoja de Google (termina en /exec).
  // Mientras esté vacía, la web usa src/datos.js y el formulario abre el correo del visitante.
  enlaceGoogle: 'https://script.google.com/macros/s/AKfycbyIqG5UcOMeP5Tck_wFW_NsyEfMDBJoEbjddRh4R64L-nEPqUuA7evsydpU8jZ7VQwQ/exec',

  // Fotos reales de la academia: guárdalas en src/img y escribe aquí el nombre, por ejemplo 'aula.webp'.
  // Vacías, la web muestra un marco con la marca PENDIENTE.
  fotos: { fachada: '', aula: '', equipo: '' },

  // Datos legales. Obligatorios antes de publicar.
  razonSocial: '',
  nif: '',
};

// Direcciones de la web antigua y a dónde llevan ahora.
export const REDIRECCIONES = {
  '/es/inicio-es/': '/',
  '/en/home-2/': '/en/',
  '/es/sobre-nosotros-es/': '/#nosotros',
  '/es/cursos-es/': '/#cursos',
  '/es/cursos-de-ingles/': '/#cursos',
  '/es/cursos-de-espanol/': '/#cursos',
  '/es/curso-de-frances/': '/#cursos',
  '/es/conversacion-en-ingles/': '/#cursos',
  '/es/conversacion-espanol/': '/#cursos',
  '/es/clases-de-idioma-para-ninos/': '/#cursos',
  '/es/clases-de-apoyo-para-ninos/': '/#deberes',
  '/es/club-de-deberes-primaria/': '/#deberes',
  '/es/club-de-deberes-secundaria/': '/#deberes',
  '/es/servicio-de-atencion-psicopedagogica/': '/#deberes',
  '/es/farmacia/': '/#cursos',
  '/es/sanidad/': '/#cursos',
  '/es/certificados-profesionales/': '/#cursos',
  '/es/recursos-humanos/': '/#cursos',
  '/es/contacto/': '/#contacto',
};
