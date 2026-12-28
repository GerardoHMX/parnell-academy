import * as ico from '../js/iconos.js';
import { CONFIG } from '../config.js';
import { TEL, wa, h3, boton, compartir, opciones } from './piezas.js';

const NAV = ['cursos', 'deberes', 'examenes', 'horarios', 'precios', 'nosotros', 'contacto'];
const ICONOS = { cursos: 'libro', deberes: 'lapiz', horarios: 'reloj', precios: 'etiqueta', examenes: 'calendario', nosotros: 'personas', contacto: 'lugar' };

// `rutas` son las direcciones de esta misma página en cada idioma.
const idiomas = (t, rutas) => `<span role="group" aria-label="${t.menu.idioma}" class="inline-flex overflow-hidden rounded-xl border-3 border-tinta">
${[['es', 'ES', 'Español'], ['en', 'EN', 'English']].map(([i, corto, largo]) => `<a href="${rutas[i]}" lang="${i}" hreflang="${i}" aria-label="${largo}"${t.idioma === i ? ' aria-current="true"' : ''} class="flex min-h-10.5 min-w-12 items-center justify-center no-underline ${t.idioma === i ? 'bg-tinta text-white hover:text-white' : 'bg-white'}">${corto}</a>`).join('')}</span>`;

function cabecera(t, rutas) {
  const inicio = t.idioma === 'en' ? '/en/' : '/';
  const enlaces = NAV.map((n) => `<a href="${inicio}#${n}" class="py-2.5 no-underline">${t.menu[n]}</a>`).join('');
  const enlacesMenu = NAV.map((n, i) => `<a href="${inicio}#${n}" class="menu-enlace"><span class="menu-icono ${i % 2 ? 'bg-turquesa-medio' : 'bg-amarillo'}">${ico[ICONOS[n]]}</span><span class="flex-1">${t.menu[n]}</span>${ico.flecha}</a>`).join('');
  return `<header class="cabecera sticky top-0 z-20 bg-white"><div class="relative mx-auto flex max-w-[1200px] items-center justify-between gap-x-3.5 px-6 py-2.5">
  <a href="${inicio}" aria-label="${t.menu.inicio}" class="flex items-center gap-3"><img src="/img/simbolo.svg" alt="" width="54" height="58" class="h-11 w-auto md:h-14.5"><img src="/img/texto-horizontal.svg" alt="" width="250" height="19" class="h-auto w-[clamp(140px,46vw,250px)]"></a>
  <nav aria-label="${t.menu.principal}" class="hidden items-center gap-3.5 whitespace-nowrap xl:flex">${enlaces}</nav>
  <div class="hidden items-center gap-2.5 md:flex md:max-xl:ml-auto">${idiomas(t, rutas)}</div>
  <details data-menu class="group xl:hidden"><summary aria-label="${t.menu.abrir}" class="flex size-12 list-none items-center justify-center rounded-xl border-3 border-tinta bg-white group-open:bg-amarillo [&::-webkit-details-marker]:hidden"><span class="group-open:hidden">${ico.menu}</span><span class="hidden group-open:block">${ico.cerrar}</span></summary>
    <div data-fondo class="menu-fondo fixed inset-0 top-17 bg-tinta/55 md:top-19.5"></div>
    <div class="menu-panel absolute inset-x-3 top-full mt-3 max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-2xl border-3 border-tinta bg-white md:inset-x-6 md:max-h-[calc(100dvh-102px)]">
      <nav aria-label="${t.menu.principal}" class="grid px-4 py-1.5 md:grid-cols-2 md:gap-x-8 md:px-6 md:py-3">${enlacesMenu}</nav>
      <div class="flex flex-col gap-4 border-t-3 border-tinta bg-turquesa-claro px-4 pt-4 pb-5 md:px-6">
        <div class="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-3">${boton(`${inicio}#formulario`, t.botones.prueba, '', 'col-span-2 bg-amarillo md:col-span-1')}${boton(wa(), 'WhatsApp', ico.whatsapp())}${boton(TEL, t.botones.llamar, ico.telefono)}</div>
        <div class="md:hidden">${idiomas(t, rutas)}</div>
      </div>
    </div></details>
</div></header>`;
}

const pie = (t) => `<footer class="pie bg-magenta text-white">
  <div class="mx-auto grid max-w-[1200px] gap-10 px-6 pt-14 pb-10 md:grid-cols-2 lg:grid-cols-3">
    <div class="flex items-start gap-4.5"><img src="/img/simbolo-blanco.svg" alt="" width="89" height="96" loading="lazy" class="h-24 w-auto"><div class="flex w-56 flex-col gap-1"><span class="text-right font-bold leading-tight">La Cala de Mijas</span><img src="/img/texto-sin-localidad-blanco.svg" alt="Parnell Academy" width="224" height="60" loading="lazy" class="h-auto w-full"></div></div>
    <div class="flex flex-col gap-2.5">${h3(t.pie.direccion)}<address class="not-italic">${CONFIG.direccion.join('<br>')}</address></div>
    <div class="flex flex-col items-start">${h3(t.pie.contacto)}<a href="${wa()}" class="py-2">WhatsApp ${CONFIG.whatsapp.visible}</a><a href="${TEL}" class="py-2">${t.botones.telefono} ${CONFIG.telefono.visible}</a><a href="mailto:${CONFIG.correo}" class="py-2">${CONFIG.correo}</a></div>
  </div>
  <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-4.5 px-6 pb-10">
    <div class="flex flex-wrap gap-x-7 gap-y-1">${Object.values(t.legal).map(([n, r]) => `<a href="${r}" class="py-2">${n}</a>`).join('')}</div>
    ${compartir(t.pie.comparte, t.pie.mensaje, t, '', 'ring-2 ring-white', true, true)}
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
  const { enlaceGoogle, telefono, whatsapp, correo, instagram, facebook } = CONFIG;
  const json = (id, d) => `<script type="application/json" id="${id}">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;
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
${json('textos', t.listas)}` : ''}
${json('ajustes', { enlaceGoogle, contacto: { telefono, whatsapp, correo, instagram, facebook } })}
<script type="module" src="/js/principal.js?v=${version}"></script>
</head>
<body class="font-texto text-cuerpo text-tinta">
<a href="#contenido" class="absolute left-6 top-0 z-30 -translate-y-full bg-white p-3 focus:translate-y-0">${t.saltar}</a>
${cabecera(t, rutas)}
<main id="contenido">
${contenido}
</main>
${pie(t)}
${opciones(t)}
</body>
</html>
`;
}
