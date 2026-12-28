// Genera el sitio completo en dist/. Uso: npm run build
// Para una vista previa en otra dirección: URL_WEB=https://ejemplo.com/carpeta npm run build
// Los enlaces se adaptan a esa carpeta y las páginas se ocultan a los buscadores.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { CONFIG, REDIRECCIONES } from './src/config.js';
import { LEGAL } from './src/textos/legal.js';
import es from './src/textos/es.js';
import en from './src/textos/en.js';
import { pagina } from './src/plantillas/pagina.js';
import { profesora, boton } from './src/plantillas/piezas.js';
import * as s from './src/plantillas/secciones.js';

const SALIDA = 'dist';
const version = Date.now().toString(36);
const url = (process.env.URL_WEB || CONFIG.web).replace(/\/$/, '');
const previa = url !== CONFIG.web;
const carpeta = new URL(url).pathname.replace(/\/$/, '');
CONFIG.web = url;
const adapta = (ruta, texto) => (carpeta && ruta.match(/(\/|\.html)$/) ? texto.replace(/(href|src)="\/(?!\/)/g, `$1="${carpeta}/`) : texto);
// Todo enlace a otra web se abre en una pestaña nueva
const externos = (texto) => texto.replace(/<a (?=[^>]*href="https?:)(?![^>]*target=)/g, '<a target="_blank" rel="noopener" ');
const INICIO = { es: '/', en: '/en/' };
es.listas = { ...es.listas, idioma: 'es', web: `${CONFIG.web}/` };
en.listas = { ...en.listas, idioma: 'en', web: `${CONFIG.web}/en/` };

const guarda = (ruta, texto) => {
  const f = join(SALIDA, ruta.endsWith('/') ? `${ruta}index.html` : ruta);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, externos(adapta(ruta, texto)));
};

rmSync(SALIDA, { recursive: true, force: true });
mkdirSync(SALIDA);
for (const c of ['img', 'fuentes', 'js']) cpSync(`src/${c}`, join(SALIDA, c), { recursive: true });
execFileSync('node_modules/.bin/tailwindcss', ['-i', 'src/css/estilos.css', '-o', `${SALIDA}/estilos.css`, '--minify'], { stdio: ['ignore', 'ignore', 'inherit'] });
if (carpeta) writeFileSync(`${SALIDA}/estilos.css`, readFileSync(`${SALIDA}/estilos.css`, 'utf8').replace(/url\((["']?)\/fuentes/g, `url($1${carpeta}/fuentes`));

const ORDEN = [s.portada, s.etapas, s.examenes, s.cursos, s.metodo, s.deberes, s.horarios, s.precios, s.fechas, s.niveles, s.opiniones, s.formulario, s.nosotros, s.centro, s.preguntas, s.contacto, s.fijo];
// Páginas legales: el texto y, al lado, la profesora en una tarjeta que acompaña al bajar. En el móvil va bajo el título.
const DIBUJO = {
  aviso: ['corrige', 'bg-amarillo-claro', 'w-[210px] lg:w-[290px]'],
  privacidad: ['saluda', 'bg-turquesa-claro', 'w-[92px] lg:w-[150px]'],
  cookies: ['portatil', 'bg-amarillo-claro', 'w-[210px] lg:w-[290px]'],
};
const marco = (h1, cuerpo, [pose, fondo, ancho]) => `<article class="legal mx-auto grid max-w-[1200px] gap-x-16 px-6 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_1fr] lg:pt-14">
<h1 class="font-titulo text-titulo">${h1}</h1>
<div class="mt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0"><div class="flex justify-center rounded-2xl border-3 border-tinta px-6 pt-6 lg:sticky lg:top-28 lg:pt-9 ${fondo}">${profesora(pose, ancho, true)}</div></div>
<div class="max-w-[720px]">${cuerpo}</div></article>`;

for (const t of [es, en]) {
  guarda(INICIO[t.idioma], pagina(t, { rutas: INICIO, portada: true, indexar: !previa, version }, ORDEN.map((f) => f(t)).join('\n')));
  for (const [clave, l] of Object.entries(LEGAL)) {
    const [titulo, cuerpo] = l[t.idioma];
    guarda(l.rutas[t.idioma], pagina(t, { titulo: `${titulo} | ${CONFIG.nombre}`, descripcion: `${titulo}. ${CONFIG.nombre}, La Cala de Mijas.`, rutas: l.rutas, indexar: false, version }, marco(titulo, cuerpo, DIBUJO[clave])));
  }
}

// Direcciones que ya no existen: en lugar de un error, una invitación a conocer la web nueva.
const NO_ENCONTRADA = { es: '/404.html', en: '/en/404.html' };
for (const t of [es, en]) {
  const n = t.noEncontrada;
  guarda(NO_ENCONTRADA[t.idioma], pagina(t, { titulo: `${n.titulo} | ${CONFIG.nombre}`, rutas: NO_ENCONTRADA, indexar: false, version },
    `<div data-no-encontrada="${t.idioma}" class="mx-auto grid max-w-[1000px] items-center gap-x-16 gap-y-8 px-6 py-12 md:grid-cols-[minmax(0,1fr)_auto]">
<div class="flex flex-col items-start gap-6"><h1 class="font-titulo text-portada">${n.h1}</h1><p class="max-w-[30em]">${n.texto}</p>${boton(INICIO[t.idioma], n.volver, '', 'bg-amarillo')}</div>
<div class="flex justify-center rounded-2xl border-3 border-tinta bg-turquesa-claro px-12 pt-8">${profesora('saluda', 'w-[110px] md:w-[140px]', true)}</div></div>`));
}

guarda('robots.txt', previa ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${CONFIG.web}/sitemap.xml\n`);
guarda('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(INICIO).map((r) => `  <url><loc>${CONFIG.web}${r}</loc></url>`).join('\n')}\n</urlset>\n`);

// Redirecciones para los dos tipos de hosting más comunes: Apache/Plesk y Netlify/Cloudflare Pages
const antiguas = Object.entries(REDIRECCIONES);
guarda('.htaccess', `ErrorDocument 404 /404.html\nRewriteEngine On\n${antiguas.map(([a, b]) => `RewriteRule ^${a.slice(1, -1)}/?$ ${b} [R=301,L,NE]`).join('\n')}\n`);
guarda('en/.htaccess', 'ErrorDocument 404 /en/404.html\n');
guarda('_redirects', `${antiguas.map(([a, b]) => `${a} ${b} 301`).join('\n')}\n/en/* /en/404.html 404\n`);

const avisos = previa ? [`vista previa para ${url}, oculta a los buscadores.`] : [];
if (!CONFIG.enlaceGoogle) avisos.push('Hoja de Google sin conectar: se usan los datos de src/datos.js y el formulario abre el correo.');
if (!CONFIG.razonSocial || !CONFIG.nif) avisos.push('Faltan la razón social y el NIF en las páginas legales.');
const faltan = [
  es.etapas.bachillerato[1] === null && 'apoyo en bachillerato y selectividad',
  !es.opiniones.lista.length && 'opiniones',
  Object.values(CONFIG.fotos).some((f) => !f) && 'fotos del centro',
  es.formulario.prueba.some(([, v]) => v === null) && 'detalles de la prueba de nivel',
  es.preguntas.grupos.some(([, lista]) => lista.some(([, r]) => r === null)) && 'respuestas de preguntas frecuentes',
].filter(Boolean);
if (faltan.length) avisos.push(`Falta información de la academia: ${faltan.join(', ')}. Lista en docs/pendientes.md.`);
console.log(`Sitio generado en ${SALIDA}/`);
avisos.forEach((a) => console.log(`  Pendiente: ${a}`));
