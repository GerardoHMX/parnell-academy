import * as ico from '../js/iconos.js';
import { CONFIG } from '../config.js';
import { TEL, wa, h3, redes, compartir } from './piezas.js';

const NAV = ['cursos', 'deberes', 'horarios', 'precios', 'fechas', 'nosotros', 'contacto'];

// `rutas` son las direcciones de esta misma página en cada idioma.
const idiomas = (t, rutas) => `<span role="group" aria-label="${t.menu.idioma}" class="inline-flex overflow-hidden rounded-xl border-3 border-tinta">
${[['es', 'ES', 'Español'], ['en', 'EN', 'English']].map(([i, corto, largo]) => `<a href="${rutas[i]}" lang="${i}" hreflang="${i}" aria-label="${largo}"${t.idioma === i ? ' aria-current="true"' : ''} class="flex min-h-10.5 min-w-12 items-center justify-center no-underline ${t.idioma === i ? 'bg-tinta text-white hover:text-white' : 'bg-white'}">${corto}</a>`).join('')}</span>`;

function cabecera(t, rutas) {
  const inicio = t.idioma === 'en' ? '/en/' : '/';
  const enlaces = NAV.map((n) => `<a href="${inicio}#${n}" class="py-2.5 no-underline">${t.menu[n]}</a>`).join('');
  return `<header class="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-3.5 gap-y-3 px-6 py-4.5">
  <a href="${inicio}" aria-label="${t.menu.inicio}" class="flex items-center gap-3"><img src="/img/simbolo.svg" alt="" width="54" height="58" class="h-14.5 w-auto"><img src="/img/texto-horizontal.svg" alt="" width="250" height="19" class="h-auto w-[clamp(170px,48vw,250px)]"></a>
  <nav aria-label="${t.menu.principal}" class="hidden items-center gap-3.5 whitespace-nowrap xl:flex">${enlaces}</nav>
  <div class="hidden items-center gap-2.5 md:flex">${redes()}${idiomas(t, rutas)}<details data-menu class="group xl:hidden"><summary class="flex min-h-12 list-none items-center gap-2 rounded-xl border-3 border-tinta px-3 font-bold [&::-webkit-details-marker]:hidden">${ico.menu}${t.menu.abrir}</summary>
    <nav aria-label="${t.menu.principal}" class="absolute inset-x-6 top-full z-20 grid grid-cols-2 gap-x-6 rounded-2xl border-3 border-tinta bg-white px-6 py-4">${enlaces}</nav></details></div>
  <details data-menu class="md:hidden"><summary aria-label="${t.menu.abrir}" class="flex size-12 list-none items-center justify-center rounded-xl border-3 border-tinta [&::-webkit-details-marker]:hidden">${ico.menu}</summary>
    <div class="absolute inset-x-6 top-full z-20 flex flex-col gap-4 rounded-2xl border-3 border-tinta bg-white p-5"><nav aria-label="${t.menu.principal}" class="flex flex-col">${enlaces}</nav><div class="flex items-center gap-2.5">${redes()}${idiomas(t, rutas)}</div></div></details>
</header>`;
}

const pie = (t) => `<footer class="pie bg-magenta text-white">
  <div class="mx-auto grid max-w-[1200px] gap-10 px-6 pt-14 pb-10 md:grid-cols-2 lg:grid-cols-3">
    <div class="flex items-start gap-4.5"><img src="/img/simbolo-blanco.svg" alt="" width="89" height="96" loading="lazy" class="h-24 w-auto"><div class="flex w-56 flex-col gap-1"><span class="text-right font-bold leading-tight">La Cala de Mijas</span><img src="/img/texto-sin-localidad-blanco.svg" alt="Parnell Academy" width="224" height="60" loading="lazy" class="h-auto w-full"></div></div>
    <div class="flex flex-col gap-2.5">${h3(t.pie.direccion)}<address class="not-italic">${CONFIG.direccion.join('<br>')}</address></div>
    <div class="flex flex-col items-start">${h3(t.pie.contacto)}<a href="${wa()}" class="py-2">WhatsApp ${CONFIG.whatsapp.visible}</a><a href="${TEL}" class="py-2">${t.botones.telefono} ${CONFIG.telefono.visible}</a><a href="mailto:${CONFIG.correo}" class="py-2">${CONFIG.correo}</a></div>
  </div>
  <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-4.5 px-6 pb-10">
    <div class="flex flex-wrap gap-x-7 gap-y-1">${Object.values(t.legal).map(([n, r]) => `<a href="${r}" class="py-2">${n}</a>`).join('')}</div>
    ${compartir(t.pie.comparte, t.pie.mensaje, t, '', 'ring-2 ring-white')}
  </div>
</footer>`;

const ficha = (t) => ({
  '@context': 'https://schema.org',
  '@type': 'LanguageSchool',
  name: CONFIG.nombre,
  description: t.descripcion,
  url: t.listas.web,
  image: `${CONFIG.web}/img/compartir.png`,
  telephone: CONFIG.telefono.enlace,
  email: CONFIG.correo,
  address: { '@type': 'PostalAddress', streetAddress: 'Plaza del Bulevar, Edif. Supersol, 1.ª planta, local 7', postalCode: '29649', addressLocality: 'Mijas Costa', addressRegion: 'Málaga', addressCountry: 'ES' },
  sameAs: [CONFIG.facebook, CONFIG.instagram],
});

export function pagina(t, { titulo = t.titulo, descripcion = t.descripcion, rutas, portada = false, indexar = true, version }, contenido) {
  const url = CONFIG.web + rutas[t.idioma];
  const datos = { ...t.listas, enlaceGoogle: CONFIG.enlaceGoogle, correo: CONFIG.correo };
  return `<!doctype html>
<html lang="${t.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
${indexar ? `<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${CONFIG.web}${rutas.es}">
<link rel="alternate" hreflang="en" href="${CONFIG.web}${rutas.en}">
<link rel="alternate" hreflang="x-default" href="${CONFIG.web}${rutas.es}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${CONFIG.nombre}">
<meta property="og:locale" content="${t.region}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descripcion}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${CONFIG.web}/img/compartir.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#bc004c">
<link rel="icon" href="/img/simbolo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/icono.png">
<link rel="preload" href="/fuentes/baloo-2-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fuentes/atkinson-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilos.css?v=${version}">
${portada ? `<script type="application/ld+json">${JSON.stringify(ficha(t))}</script>
<script type="application/json" id="textos">${JSON.stringify(datos).replace(/</g, '\\u003c')}</script>` : ''}
<script type="module" src="/js/principal.js?v=${version}"></script>
</head>
<body class="font-texto text-cuerpo text-tinta">
<a href="#contenido" class="absolute left-6 top-0 z-30 -translate-y-full bg-white p-3 focus:translate-y-0">${t.saltar}</a>
${cabecera(t, rutas)}
<main id="contenido">
${contenido}
</main>
${pie(t)}
</body>
</html>
`;
}
