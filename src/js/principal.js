import './compartir.js';
import * as listas from './listas.js';

// Menú del móvil: se cierra al elegir una sección, con Escape o al pulsar fuera.
const menus = document.querySelectorAll('[data-menu]');
const cierra = () => menus.forEach((m) => (m.open = false));
document.addEventListener('click', (e) => menus.forEach((m) => (!m.contains(e.target) || e.target.closest('a, [data-fondo]')) && (m.open = false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && cierra());

// Si el servidor solo tiene una página 404, las direcciones de /en/ pasan a la versión en inglés.
const ingles = document.querySelector('[data-no-encontrada="es"]') && location.pathname.includes('/en/') && document.querySelector('a[lang="en"]');
if (ingles) location.replace(ingles.href);

const textos = document.getElementById('textos');
if (textos) portada(JSON.parse(textos.textContent));

function portada(t) {
  const $ = (s) => document.querySelector(s);

  // Horarios, fechas y precios de la hoja de Google
  const pinta = (d) => {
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
  if (t.enlaceGoogle) {
    const CLAVE = 'parnell-datos';
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) pinta(JSON.parse(guardado));
    } catch { /* sin almacenamiento: se sigue con lo que trae la página */ }
    fetch(t.enlaceGoogle)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (!Array.isArray(d.precios)) throw new Error('respuesta inesperada');
        pinta(d);
        try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch { /* igual que arriba */ }
      })
      .catch((e) => console.warn('Hoja de Google no disponible; se muestran los últimos datos.', e));
  }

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
  const contacto = () => f.telefono.setCustomValidity(f.telefono.value.trim() || f.correo.value.trim() ? '' : f.telefono.dataset.falta);
  f.addEventListener('input', contacto);
  contacto();

  // Formulario
  const estado = $('[data-estado]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { acepto, ...datos } = Object.fromEntries(new FormData(f));
    if (!t.enlaceGoogle) {
      const cuerpo = [datos.motivo, datos.nombre, datos.telefono, datos.correo, datos.interes, datos.mensaje].filter(Boolean).join('\n');
      location.href = `mailto:${t.correo}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(cuerpo)}`;
      estado.textContent = t.porCorreo;
      return;
    }
    const boton = f.querySelector('[type="submit"]');
    boton.disabled = true;
    estado.textContent = t.enviando;
    try {
      // Sin cabecera JSON: así el navegador no hace la consulta previa que Google no admite.
      const r = await fetch(t.enlaceGoogle, { method: 'POST', body: JSON.stringify({ ...datos, idioma: t.idioma }) });
      if (!(await r.json()).ok) throw new Error('rechazado');
      f.reset();
      contacto();
      estado.textContent = t.enviado;
    } catch {
      estado.textContent = t.error;
    } finally {
      boton.disabled = false;
    }
  });
}
