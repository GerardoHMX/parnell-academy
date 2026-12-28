import { readFileSync } from 'node:fs';
import * as ico from '../js/iconos.js';
import { CONFIG } from '../config.js';

export const TEL = `tel:${CONFIG.telefono.enlace}`;
export const wa = (texto) => `https://wa.me/${CONFIG.whatsapp.enlace}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const ilus = (n) => readFileSync(new URL(`../ilustraciones/${n}.svg`, import.meta.url), 'utf8').trim();

const MEDIDAS = { saluda: [199, 614], corrige: [582, 652], avisa: [183, 691], camina: [260, 591], telefono: [262, 690], portatil: [539, 652], duda: [235, 204] };
export const profesora = (n, clase, pronto = false) =>
  `<img src="/img/profesora-${n}.webp" alt="" width="${MEDIDAS[n][0]}" height="${MEDIDAS[n][1]}" ${pronto ? 'fetchpriority="high"' : 'loading="lazy"'} class="block h-auto ${clase}">`;

// Dato que falta por confirmar: se ve marcado en la página para que no se escape al publicar.
export const dato = (v, t) => v ?? `<mark>${t.pendiente}</mark>`;
export const mapa = () => `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(CONFIG.mapa)}`;

export const h2 = (t) => `<h2 class="font-titulo text-titulo">${t}</h2>`;
export const h3 = (t) => `<h3 class="font-titulo text-sub">${t}</h3>`;
export const boton = (href, texto, icono = '', clase = '') => `<a href="${href}" class="boton ${clase}">${icono}${texto}</a>`;
const redondo = (href, icono, nombre, clase) => `<a href="${href}" aria-label="${nombre}" class="redondo ${clase}">${icono}</a>`;
const perfil = (red, icono, nombre, clase) => redondo(CONFIG[red], icono, nombre, clase).replace('<a ', `<a data-red="${red}" `);

// Instagram no permite compartir enlaces desde una web: su icono lleva al perfil de la academia.
// Con `paginaFacebook`, el icono de Facebook también lleva al perfil.
// Con `soloIcono`, la frase no se ve: queda como nombre accesible y ayuda al pasar el ratón.
export function compartir(frase, mensaje, t, ancla = '', clase = '', soloIcono = false, paginaFacebook = false) {
  const url = t.listas.web + ancla;
  const texto = encodeURIComponent(`${mensaje} ${url}`);
  return `<div class="flex flex-wrap items-center gap-x-4.5 gap-y-3">
  ${soloIcono ? '' : `<p class="font-bold leading-snug">${frase}</p>`}
  <span class="flex gap-2.5">
    <a href="https://wa.me/?text=${texto}" data-compartir="${mensaje}" data-url="${url}" aria-label="${soloIcono ? frase : t.opciones.compartir}" title="${soloIcono ? frase : t.opciones.compartir}" class="redondo bg-magenta ${clase}">${ico.compartir}</a>
    ${redondo(`https://wa.me/?text=${texto}`, ico.whatsapp('#fff', 26), t.compartir.whatsapp, `bg-whatsapp ${clase}`)}
    ${paginaFacebook ? perfil('facebook', ico.facebook, 'Facebook', `bg-facebook ${clase}`) : redondo(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, ico.facebook, t.compartir.facebook, `bg-facebook ${clase}`)}
    ${perfil('instagram', ico.instagram, 'Instagram', `instagram ${clase}`)}
    ${redondo(`mailto:?subject=${encodeURIComponent(CONFIG.nombre)}&amp;body=${texto}`, ico.correo, t.compartir.correo, `bg-tinta ${clase}`)}
  </span>
</div>`;
}

// Ventana con las formas de compartir o de escribir un correo. La rellena src/js/compartir.js.
export function opciones(t) {
  const o = t.opciones;
  const clase = 'boton w-full';
  const enlace = (via, icono, nombre) => `<a data-via="${via}" target="_blank" rel="noopener" class="${clase}">${icono}${nombre}</a>`;
  return `<dialog data-opciones aria-labelledby="opciones-titulo" data-titulo-compartir="${o.compartir}" data-titulo-correo="${o.correo}" data-copiar-enlace="${o.copiarEnlace}" data-copiar-correo="${o.copiarCorreo}" data-copiado="${o.copiado}" data-no-copiado="${o.noCopiado}" class="m-auto w-[min(400px,calc(100vw-32px))] rounded-2xl border-3 border-tinta bg-white p-6 text-tinta">
  <div class="flex flex-col gap-4">
    <h2 id="opciones-titulo" class="font-titulo text-sub"></h2>
    ${enlace('whatsapp', ico.whatsapp(), 'WhatsApp')}
    ${enlace('facebook', ico.facebook, 'Facebook')}
    ${enlace('gmail', ico.correo, 'Gmail')}
    ${enlace('outlook', ico.correo, 'Outlook')}
    <a data-via="programa" class="${clase}">${ico.correo}${o.programa}</a>
    <button type="button" data-copiar class="${clase}"></button>
    <p role="status" class="min-h-7 text-center" data-aviso></p>
    <button type="button" data-cerrar class="min-h-11 self-center font-bold underline underline-offset-4">${o.cerrar}</button>
  </div>
</dialog>`;
}

const C = { blanco: '#fff', amarillo: 'var(--color-amarillo-claro)', turquesa: 'var(--color-turquesa-claro)' };
export function seccion({ id, fondo = 'blanco', antes = 'blanco', despues = 'blanco', cuadricula = false, clase = 'py-[clamp(54px,5.6vw,72px)]' }, contenido) {
  const liso = fondo === antes && fondo === despues;
  return `<section id="${id}" class="relative scroll-mt-4 ${liso ? 'bg-white' : 'fundido'}"${liso ? '' : ` style="--antes:${C[antes]};--fondo:${C[fondo]};--despues:${C[despues]}"`}>${cuadricula ? '<div aria-hidden="true" class="cuadricula"></div>' : ''}
<div class="relative mx-auto max-w-[1200px] px-6 ${clase}">
${contenido}
</div></section>`;
}
