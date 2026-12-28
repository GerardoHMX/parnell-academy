import './compartir.js';
import * as contacto from './contacto.js';
import * as listas from './listas.js';

// Menú del móvil: se cierra al elegir una sección, con Escape o al pulsar fuera.
const menus = document.querySelectorAll('[data-menu]');
const cierra = () => menus.forEach((m) => (m.open = false));
document.addEventListener('click', (e) => menus.forEach((m) => (!m.contains(e.target) || e.target.closest('a, [data-fondo]')) && (m.open = false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && cierra());

// Si el servidor solo tiene una página 404, las direcciones de /en/ pasan a la versión en inglés.
const ingles = document.querySelector('[data-no-encontrada="es"]') && location.pathname.includes('/en/') && document.querySelector('a[lang="en"]');
if (ingles) location.replace(ingles.href);

// La hoja de Google trae los contactos de todas las páginas y las listas de la portada.
const { enlaceGoogle, contacto: respaldo } = JSON.parse(document.getElementById('ajustes').textContent);
let medios = respaldo;
const textos = document.getElementById('textos');
const pintaListas = textos && portada(JSON.parse(textos.textContent));

const pinta = (d) => {
  const nuevos = contacto.lee(d.contacto, respaldo);
  contacto.pinta(medios, nuevos);
  medios = nuevos;
  pintaListas?.(d);
};
if (enlaceGoogle) {
  const CLAVE = 'parnell-datos';
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (guardado) pinta(JSON.parse(guardado));
  } catch { /* sin almacenamiento: se sigue con lo que trae la página */ }
  fetch(enlaceGoogle)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      if (!Array.isArray(d.precios)) throw new Error('respuesta inesperada');
      pinta(d);
      try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch { /* igual que arriba */ }
    })
    .catch((e) => console.warn('Hoja de Google no disponible; se muestran los últimos datos.', e));
}

function portada(t) {
  const $ = (s) => document.querySelector(s);

  // «Pedir plaza» y el botón de las fechas rellenan el formulario.
  const f = $('[data-formulario]');
  document.addEventListener('click', (e) => {
    const interes = e.target.closest('[data-interes]');
    if (interes) {
      f.motivo[1].checked = true;
      f.mensaje.value = `${t.meInteresa} ${interes.dataset.interes}`;
    }
  });

  // Botones fijos: visibles salvo mientras se ven la portada, el formulario o el pie.
  const enPantalla = new Set();
  const vigia = new IntersectionObserver((cambios) => {
    cambios.forEach((c) => (c.isIntersecting ? enPantalla.add(c.target) : enPantalla.delete(c.target)));
    $('[data-fijo]').toggleAttribute('data-visible', !enPantalla.size);
  });
  ['#inicio', '#formulario', '.pie'].forEach((s) => vigia.observe($(s)));

  // Basta con el teléfono o el correo
  const revisa = () => f.telefono.setCustomValidity(f.telefono.value.trim() || f.correo.value.trim() ? '' : f.telefono.dataset.falta);
  f.addEventListener('input', revisa);
  revisa();

  // Formulario
  const estado = $('[data-estado]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { acepto, ...datos } = Object.fromEntries(new FormData(f));
    if (!enlaceGoogle) {
      const cuerpo = [datos.motivo, datos.nombre, datos.telefono, datos.correo, datos.interes, datos.mensaje].filter(Boolean).join('\n');
      location.href = `mailto:${medios.correo}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(cuerpo)}`;
      estado.textContent = t.porCorreo;
      return;
    }
    const boton = f.querySelector('[type="submit"]');
    boton.disabled = true;
    estado.textContent = t.enviando;
    try {
      // Sin cabecera JSON: así el navegador no hace la consulta previa que Google no admite.
      const r = await fetch(enlaceGoogle, { method: 'POST', body: JSON.stringify({ ...datos, idioma: t.idioma }) });
      if (!(await r.json()).ok) throw new Error('rechazado');
      f.reset();
      revisa();
      estado.textContent = t.enviado;
    } catch {
      estado.textContent = t.error.replace('{whatsapp}', medios.whatsapp.visible).replace('{telefono}', medios.telefono.visible);
    } finally {
      boton.disabled = false;
    }
  });

  // Horarios, fechas y precios de la hoja de Google
  return (d) => {
    const pon = (nombre, html) => ($(`[data-lista="${nombre}"]`).innerHTML = html);
    if (d.horarios) pon('horarios', listas.horarios(d.horarios, t));
    if (d.fechas) {
      pon('matr', listas.fechas(d.fechas, 'matr', t));
      pon('exam', listas.fechas(d.fechas, 'exam', t));
      pon('titulos', listas.titulos(d.fechas, t));
    }
    if (d.precios?.length) {
      pon('grupo', listas.preciosGrupo(d.precios, t));
      pon('sueltos', listas.preciosSueltos(d.precios, t));
      pon('ahorro', listas.ahorro(d.precios, t));
    }
    document.querySelectorAll('[data-ejemplo]').forEach((e) => e.remove());
  };
}
