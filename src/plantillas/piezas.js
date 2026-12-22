import { readFileSync } from 'node:fs';
import * as ico from '../js/iconos.js';
import { CONFIG } from '../config.js';

export const TEL = `tel:${CONFIG.telefono.enlace}`;
export const wa = (texto) => `https://wa.me/${CONFIG.whatsapp.enlace}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const ilus = (n) => readFileSync(new URL(`../ilustraciones/${n}.svg`, import.meta.url), 'utf8').trim();

const MEDIDAS = { saluda: [199, 614], corrige: [582, 652], avisa: [183, 691], camina: [260, 591], telefono: [262, 690], portatil: [539, 652], duda: [235, 204] };
export const profesora = (n, clase, pronto = false) =>
  `<img src="/img/profesora-${n}.webp" alt="" width="${MEDIDAS[n][0]}" height="${MEDIDAS[n][1]}" ${pronto ? 'fetchpriority="high"' : 'loading="lazy"'} class="block h-auto ${clase}">`;

export const h2 = (t) => `<h2 class="font-titulo text-titulo">${t}</h2>`;
export const h3 = (t) => `<h3 class="font-titulo text-sub">${t}</h3>`;
export const boton = (href, texto, icono = '', clase = '') => `<a href="${href}" class="boton ${clase}">${icono}${texto}</a>`;
const redondo = (href, icono, nombre, clase) => `<a href="${href}" aria-label="${nombre}" class="redondo ${clase}">${icono}</a>`;

export const redes = () =>
  redondo(CONFIG.instagram, ico.instagram, 'Instagram', 'instagram') + redondo(CONFIG.facebook, ico.facebook, 'Facebook', 'bg-facebook');

export function compartir(frase, mensaje, t, ancla = '', clase = '') {
  const url = t.listas.web + ancla;
  const texto = encodeURIComponent(`${mensaje} ${url}`);
  return `<div class="flex flex-wrap items-center gap-x-4.5 gap-y-3">
  <span class="inline-flex items-center gap-2.5 font-bold leading-snug">${ico.compartir}${frase}</span>
  <span class="flex gap-2.5">
    ${redondo(`https://wa.me/?text=${texto}`, ico.whatsapp('#fff', 26), t.compartir.whatsapp, `bg-whatsapp ${clase}`)}
    ${redondo(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, ico.facebook, t.compartir.facebook, `bg-facebook ${clase}`)}
    ${redondo(`mailto:?subject=${encodeURIComponent(CONFIG.nombre)}&amp;body=${texto}`, ico.correo, t.compartir.correo, `bg-tinta ${clase}`)}
  </span>
</div>`;
}

const C = { blanco: '#fff', amarillo: 'var(--color-amarillo-claro)', turquesa: 'var(--color-turquesa-claro)' };
export function seccion({ id, fondo = 'blanco', antes = 'blanco', despues = 'blanco', cuadricula = false, clase = 'py-[clamp(54px,5.6vw,72px)]' }, contenido) {
  const liso = fondo === antes && fondo === despues;
  return `<section id="${id}" class="relative scroll-mt-4 ${liso ? 'bg-white' : 'fundido'}"${liso ? '' : ` style="--antes:${C[antes]};--fondo:${C[fondo]};--despues:${C[despues]}"`}>${cuadricula ? '<div aria-hidden="true" class="cuadricula"></div>' : ''}
<div class="relative mx-auto max-w-[1200px] px-6 ${clase}">
${contenido}
</div></section>`;
}
