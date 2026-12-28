// Teléfonos, correo y redes. Los de src/config.js son el respaldo; mandan los de la pestaña Contacto de la hoja de Google.

function numero(v) {
  // Google puede guardar un teléfono como número y perder los espacios o el prefijo +
  let visible = String(v).trim();
  if (!/^[0-9+()\s.\-]{9,25}$/.test(visible)) return null;
  let cifras = visible.replace(/\D/g, '').replace(/^00/, '');
  if (cifras.length === 9) cifras = `34${cifras}`;
  if (cifras.length < 10 || cifras.length > 15) return null;
  if (/^\d+$/.test(visible) && /^34\d{9}$/.test(cifras)) visible = cifras.slice(2).replace(/(\d{3})(?=\d)/g, '$1 ');
  return { visible, enlace: cifras };
}
const telefono = (v) => {
  const n = numero(v);
  return n && { visible: n.visible, enlace: `+${n.enlace}` };
};
const correo = (v) => (/^[^\s@,;<>?&"']+@[^\s@,;<>?&"']+\.[^\s@,;<>?&"']+$/.test(v) ? v : null);

// Vale la dirección completa o solo el usuario. Nunca se acepta otra web.
const red = (dominios) => (v) => {
  if (/^@?[\w.\-]+$/.test(v) && !dominios.some((d) => v.toLowerCase().endsWith(d))) return `https://www.${dominios[0]}/${v.replace('@', '')}`;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (!dominios.some((d) => u.hostname === d || u.hostname.endsWith(`.${d}`)) || u.pathname === '/') return null;
    u.protocol = 'https:';
    return u.href;
  } catch {
    return null;
  }
};

const LEE = { telefono, whatsapp: numero, correo, instagram: red(['instagram.com']), facebook: red(['facebook.com', 'fb.com']) };
const clave = (v) => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

// Lo que falta o está mal escrito se queda como en el respaldo. Una red social vacía se oculta.
export function lee(filas, respaldo) {
  const c = { ...respaldo };
  for (const { medio, valor } of filas ?? []) {
    const m = clave(medio);
    const v = String(valor ?? '').trim();
    if (!Object.hasOwn(LEE, m)) continue;
    if (!v) {
      if (m === 'instagram' || m === 'facebook') c[m] = '';
      continue;
    }
    c[m] = LEE[m](v) ?? c[m];
  }
  return c;
}

const cambiaTexto = (a, antes, ahora) => a.childNodes.forEach((n) => n.nodeType === 3 && n.data.includes(antes) && (n.data = n.data.replace(antes, ahora)));

// Cambia los enlaces de la página de los datos `antes` a los datos `ahora`.
export function pinta(antes, ahora) {
  document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
    a.href = `tel:${ahora.telefono.enlace}`;
    cambiaTexto(a, antes.telefono.visible, ahora.telefono.visible);
  });
  // Los enlaces sin número (wa.me/?text=) son los de compartir y no cambian
  document.querySelectorAll('a[href^="https://wa.me/"]:not([href^="https://wa.me/?"])').forEach((a) => {
    a.href = `https://wa.me/${ahora.whatsapp.enlace}${new URL(a.href).search}`;
    cambiaTexto(a, antes.whatsapp.visible, ahora.whatsapp.visible);
  });
  document.querySelectorAll('a[href^="mailto:"]:not([href^="mailto:?"])').forEach((a) => {
    a.href = `mailto:${ahora.correo}`;
    cambiaTexto(a, antes.correo, ahora.correo);
  });
  document.querySelectorAll('[data-red]').forEach((a) => {
    const href = ahora[a.dataset.red];
    a.style.display = href ? '' : 'none';
    if (href) a.href = href;
  });
}
