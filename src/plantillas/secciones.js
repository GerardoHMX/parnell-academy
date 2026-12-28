import * as ico from '../js/iconos.js';
import * as listas from '../js/listas.js';
import { CONFIG } from '../config.js';
import { DATOS } from '../datos.js';
import { TEL, wa, mapa, dato, ilus, profesora, h2, h3, boton, redes, compartir, seccion } from './piezas.js';

const AVISO = 'data-ejemplo class="text-gris"';
const CABECERA = 'flex flex-wrap items-end justify-between gap-x-10 gap-y-2.5';

export const portada = (t) => `<section id="inicio" class="bg-white">
<div class="mx-auto grid max-w-[1200px] gap-11 px-6 pt-8 pb-10 lg:grid-cols-[minmax(0,1.09fr)_minmax(0,1fr)] lg:items-center lg:gap-7">
  <div class="flex flex-col gap-6.5">
    <h1 class="font-titulo text-portada">${t.portada.h1}</h1>
    <p class="max-w-[30em] text-gris">${t.portada.texto}</p>
    <div class="flex flex-wrap gap-x-2.5 gap-y-4.5">
      ${boton('#formulario', t.botones.prueba, '', 'bg-amarillo')}
      ${boton(wa(), 'WhatsApp', ico.whatsapp())}
      ${boton(TEL, CONFIG.telefono.visible, ico.telefono)}
    </div>
  </div>
  <div class="mx-auto w-[70%] max-w-[420px]">${ilus('logo-grande')}</div>
</div></section>`;

const ETAPAS = ['bg-amarillo', 'bg-turquesa-medio', 'bg-tinta text-white'];
export const etapas = (t) => {
  const [nombre, valor] = t.etapas.bachillerato;
  return seccion({ id: 'etapas', despues: 'amarillo', clase: 'pt-6 pb-[clamp(54px,5.6vw,72px)]' }, `<div class="flex flex-col gap-8">
  ${h2(t.etapas.h2)}
  <ul class="grid gap-5.5 lg:grid-cols-3">${t.etapas.lista.map(([titulo, texto, puntos, enlace, destino], i) => `<li class="flex flex-col gap-4.5 rounded-[18px] p-6.5 ${ETAPAS[i]}">
    ${h3(titulo)}
    <p class="leading-normal">${texto}</p>
    <ul class="flex flex-col gap-2.5">${puntos.map((p) => `<li class="flex gap-2.5 leading-normal"><span class="mt-0.5 flex-none">${ico.visto}</span>${p}</li>`).join('')}</ul>
    ${i === 1 && valor === null ? `<p class="leading-normal">${nombre}: ${dato(null, t)}</p>` : ''}
    <a href="${destino}" class="mt-auto inline-flex min-h-11 items-center self-start${i === 2 ? ' hover:text-amarillo' : ''}">${enlace}</a>
  </li>`).join('')}</ul>
</div>`);
};

export const examenes = (t) => seccion({ id: 'examenes', fondo: 'amarillo' }, `<div class="flex flex-col gap-8">
  <div class="${CABECERA}"><div class="flex flex-col gap-3.5">${h2(t.examenes.h2)}<p class="max-w-[34em]">${t.examenes.texto}</p></div><p ${AVISO}>${t.fechas.ejemplo}</p></div>
  <ul data-lista="titulos" class="border-b-2 border-tinta">${listas.titulos(DATOS.fechas, t.listas)}</ul>
  <div class="flex flex-wrap items-center gap-x-7 gap-y-4.5"><a href="#formulario" data-interes="${t.examenes.interes}" class="boton bg-amarillo">${t.examenes.boton}</a><a href="#fechas" class="inline-flex min-h-11 items-center">${t.examenes.todas}</a></div>
</div>`);

export const cursos = (t) => seccion({ id: 'cursos', antes: 'amarillo' }, `<div class="flex flex-col gap-11">
  ${h2(t.cursos.h2)}
  <ul class="grid gap-x-8 gap-y-7.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
    ${t.cursos.lista.map(([dibujo, nombre, para, texto]) => `<li class="grid grid-cols-[112px_minmax(0,1fr)] content-start items-start gap-4">
      ${ilus(`cuaderno-${dibujo}`)}
      <div class="flex flex-col gap-1.5">${h3(nombre)}<p class="leading-normal text-gris"><strong class="text-tinta">${para}.</strong> ${texto}</p></div>
    </li>`).join('')}
  </ul>
  ${compartir(t.cursos.comparte, t.cursos.mensaje, t, '#cursos')}
</div>`);

export const metodo = (t) => seccion({ id: 'metodo', despues: 'turquesa', clase: 'pt-2 pb-[clamp(54px,5.6vw,72px)]' }, `<div class="grid gap-7 lg:grid-cols-2 lg:gap-16">
  <div class="flex flex-col gap-6">
    ${h2(t.metodo.h2)}
    <p class="max-w-[34em] text-gris">${t.metodo.texto}</p>
  </div>
  <ul class="self-start border-b-2 border-tinta">${t.metodo.puntos.map(([a, b]) => `<li class="border-t-2 border-tinta py-4 leading-normal"><strong>${a}</strong> ${b}</li>`).join('')}</ul>
</div>`);

const LAPICES = [['bg-amarillo', 90], ['bg-white', 70], ['bg-turquesa-medio', 80], ['bg-amarillo', 74], ['bg-white', 86], ['bg-turquesa-medio', 76], ['bg-amarillo', 100]];
const lapiz = (nombre, [color, ancho]) => `<li class="flex h-14.5 min-w-[min(290px,100%)]" style="width:${ancho}%">
  <span class="flex-[0_0_24px] rounded-l-xl border-4 border-r-0 border-tinta bg-rosa"></span>
  <span class="flex min-w-0 flex-1 items-center border-4 border-r-0 border-tinta px-3.5 font-titulo text-sub whitespace-nowrap ${color}">${nombre}</span>
  <svg aria-hidden="true" width="60" height="58" viewBox="0 0 60 58" class="flex-none"><path d="M0 2L56 29L0 56Z" fill="#ffe7c2" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M38 20L56 29L38 38Z" fill="#111"/></svg>
</li>`;

export const deberes = (t) => seccion({ id: 'deberes', fondo: 'turquesa' }, `<div class="grid gap-11 lg:grid-cols-2 lg:items-center lg:gap-16">
  <div class="flex flex-col items-start gap-6">
    ${h2(t.deberes.h2)}
    <p class="max-w-[34em]">${t.deberes.texto}</p>
    ${boton(wa(t.deberes.mensaje), t.botones.club, ico.whatsapp())}
    ${profesora('corrige', 'mt-3 w-full max-w-[330px]')}
  </div>
  <div class="flex flex-col gap-6.5">
    <ul class="flex flex-col gap-3.5">${t.deberes.asignaturas.map((a, i) => lapiz(a, LAPICES[i])).join('')}</ul>
    <p class="max-w-[34em]">${t.deberes.psico}</p>
  </div>
</div>`);

export const horarios = (t) => seccion({ id: 'horarios', antes: 'turquesa', cuadricula: true }, `<div class="flex flex-col gap-9">
  <div class="${CABECERA}">${h2(t.horarios.h2)}<p ${AVISO}>${t.horarios.ejemplo}</p></div>
  <ul data-lista="horarios" class="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-5.5">${listas.horarios(DATOS.horarios, t.listas)}</ul>
  <div class="flex flex-wrap items-center justify-between gap-x-16 gap-y-5.5"><p class="max-w-[34em] text-gris">${t.horarios.texto}</p>${compartir(t.horarios.comparte, t.horarios.mensaje, t, '#horarios', '', true)}</div>
</div>`);

export const precios = (t) => seccion({ id: 'precios', despues: 'amarillo', clase: 'pt-12 pb-[clamp(54px,5.6vw,72px)]' }, `<div class="grid gap-11 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
  <div class="flex flex-col gap-5.5">
    ${h2(t.precios.h2)}
    <p data-lista="ahorro" class="max-w-[34em] text-gris">${listas.ahorro(DATOS.precios, t.listas)}</p>
  </div>
  <div class="flex flex-col gap-8">
    <table class="w-full border-collapse border-b-2 border-tinta">
      <thead><tr><th scope="col" class="py-2.5 text-left">${t.precios.grupo}</th><th scope="col" class="py-2.5 pl-4 text-right whitespace-nowrap">${t.precios.mes}</th><th scope="col" class="py-2.5 pl-4 text-right whitespace-nowrap">${t.precios.trimestre}</th></tr></thead>
      <tbody data-lista="grupo">${listas.preciosGrupo(DATOS.precios, t.listas)}</tbody>
    </table>
    <ul data-lista="sueltos" class="border-b-2 border-tinta">${listas.preciosSueltos(DATOS.precios, t.listas)}</ul>
  </div>
</div>
<div class="mt-10 flex flex-col gap-3.5">
  ${h3(t.precios.condiciones)}
  <ul class="grid gap-3.5 lg:grid-cols-3">${t.precios.lista.map((x) => `<li class="rounded-[14px] bg-amarillo-claro px-5 py-4.5 leading-normal">${x}</li>`).join('')}</ul>
</div>`);

const bloqueFechas = (titulo, tipo, t) => `<div class="flex flex-col gap-3.5">${h3(titulo)}<ul data-lista="${tipo}" class="border-b-3 border-tinta">${listas.fechas(DATOS.fechas, tipo, t.listas)}</ul></div>`;
export const fechas = (t) => seccion({ id: 'fechas', fondo: 'amarillo' }, `<div class="grid gap-11 lg:grid-cols-[minmax(0,1fr)_190px] lg:items-center lg:gap-14">
  <div class="flex flex-col gap-9">
    <div class="${CABECERA}">${h2(t.fechas.h2)}<p ${AVISO}>${t.fechas.ejemplo}</p></div>
    ${bloqueFechas(t.fechas.matricula, 'matr', t)}
    ${bloqueFechas(t.fechas.examenes, 'exam', t)}
    <div class="flex flex-wrap items-center justify-between gap-x-10 gap-y-5.5">
      <a href="#formulario" data-interes="" class="boton bg-white whitespace-normal text-center">${t.fechas.reservar}</a>
      ${compartir(t.fechas.comparte, t.fechas.mensaje, t, '#fechas', '', true)}
    </div>
  </div>
  <div class="hidden lg:block">${profesora('avisa', 'w-full max-w-[190px]')}</div>
</div>`);

const REJILLA = 'grid-cols-[1.25fr_repeat(6,minmax(0,1fr))]';
export const niveles = (t) => seccion({ id: 'niveles', antes: 'amarillo', despues: 'amarillo', cuadricula: true }, `<div class="flex flex-col gap-10">
  <div class="flex flex-col gap-3.5">${h2(t.niveles.h2)}<p class="max-w-[34em]">${t.niveles.texto}</p></div>
  <div>
    <div aria-hidden="true" class="grid ${REJILLA} items-end gap-2 px-2">${profesora('camina', '-mb-1 w-full max-w-[128px]')}${[1, 2, 3, 4, 5, 6].map((n) => `<div class="max-w-[84px]">${ilus(`nivel-${n}`)}</div>`).join('')}</div>
    <div aria-hidden="true" class="regla"></div>
    <ol class="mt-5 grid gap-3 lg:grid-cols-[1.25fr_repeat(6,minmax(0,1fr))] lg:gap-2 lg:px-2">
      <li aria-hidden="true" class="hidden lg:block"></li>
      ${t.niveles.lista.map(([n, d]) => `<li class="flex items-baseline gap-3.5 lg:flex-col lg:gap-1"><strong class="font-titulo text-sub">${n}</strong><span class="leading-[1.4]">${d}</span></li>`).join('')}
    </ol>
  </div>
</div>`);

export const formulario = (t) => {
  const f = t.formulario;
  return seccion({ id: 'formulario', fondo: 'turquesa', antes: 'amarillo', despues: 'amarillo' }, `<div class="grid gap-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
  <div class="flex flex-col gap-6">
    ${h2(f.h2)}
    <p class="max-w-[34em]">${f.texto}</p>
    <dl class="max-w-[34em] border-b-2 border-tinta">${f.prueba.map(([a, b]) => `<div class="flex items-center justify-between gap-4 border-t-2 border-tinta py-2.5"><dt class="font-bold">${a}</dt><dd class="text-right">${dato(b, t)}</dd></div>`).join('')}</dl>
    <div class="flex items-end gap-6">
      ${profesora('telefono', 'w-[44%] max-w-[200px]')}
      <div class="flex flex-col items-start gap-4.5 pb-3"><strong>${f.hablar}</strong>${boton(TEL, t.botones.llamar, ico.telefono)}${boton(wa(), 'WhatsApp', ico.whatsapp())}</div>
    </div>
  </div>
  <form data-formulario class="flex flex-col gap-4.5 self-start rounded-[18px] border-4 border-tinta bg-white px-6.5 py-7 shadow-[0_9px_0_var(--color-tinta)]">
    <fieldset><legend class="font-bold">${f.necesitas}</legend><div class="flex flex-wrap gap-x-5.5 pt-1">
      ${f.motivos.map((m, i) => `<label class="flex min-h-11 items-center gap-2.5"><input type="radio" name="motivo" value="${m}"${i ? '' : ' checked'} class="size-5.5 accent-magenta">${m}</label>`).join('')}
    </div></fieldset>
    <label class="flex flex-col gap-1.5 font-bold">${f.nombre}<input name="nombre" required maxlength="80" autocomplete="name" class="campo"></label>
    <p id="un-contacto" class="-mb-2 leading-normal">${f.contacto}</p>
    <div class="grid gap-4.5 md:grid-cols-2">
      <label class="flex flex-col gap-1.5 font-bold">${f.telefono}<input name="telefono" type="tel" maxlength="25" pattern="[0-9+\\(\\)\\s.\\-]{9,25}" autocomplete="tel" aria-describedby="un-contacto" data-falta="${f.falta}" class="campo"></label>
      <label class="flex flex-col gap-1.5 font-bold">${f.correo}<input name="correo" type="email" maxlength="120" autocomplete="email" aria-describedby="un-contacto" class="campo"></label>
    </div>
    <label class="flex flex-col gap-1.5 font-bold">${f.interes}<select name="interes" class="campo">${f.cursos.map((c) => `<option>${c}</option>`).join('')}</select></label>
    <label class="flex flex-col gap-1.5 font-bold">${f.mensaje}<textarea name="mensaje" rows="3" maxlength="1500" class="campo"></textarea></label>
    <label class="hidden" aria-hidden="true">Web<input name="web" tabindex="-1" autocomplete="off"></label>
    <div class="flex items-start gap-3"><input id="acepto" type="checkbox" name="acepto" required class="mt-0.5 size-5.5 flex-none accent-magenta"><label for="acepto" class="leading-normal">${f.acepto}</label></div>
    <button type="submit" class="boton bg-amarillo">${f.enviar}</button>
    <p data-estado role="status" class="font-bold leading-normal empty:hidden"></p>
  </form>
</div>`);
};

export const nosotros = (t) => seccion({ id: 'nosotros', fondo: 'amarillo', antes: 'turquesa' }, `<div class="flex flex-col gap-10">
  <div class="grid gap-11 lg:grid-cols-2 lg:items-center lg:gap-16">
    <div class="flex flex-col gap-6">${h2(t.nosotros.h2)}${t.nosotros.parrafos.map((x) => `<p class="max-w-[34em]">${x}</p>`).join('')}</div>
    ${profesora('portatil', 'mx-auto w-full max-w-[340px]')}
  </div>
  <div class="flex flex-col gap-3.5">
    ${h3(t.nosotros.equipo)}
    <ul class="grid gap-3.5 lg:grid-cols-3">${t.nosotros.personas.map(([n, c]) => `<li class="rounded-2xl border-3 border-tinta bg-white px-5 py-4.5"><strong class="mb-2.5 block border-b-3 border-dotted border-tinta pb-2 font-titulo text-sub">${n}</strong>${c}</li>`).join('')}</ul>
  </div>
</div>`);

const TARJETA = 'flex flex-col gap-3 rounded-2xl border-3 border-tinta bg-white px-5 py-4.5';
export const opiniones = (t) => {
  const o = t.opiniones;
  const tarjetas = o.lista.length
    ? o.lista.map(([texto, nombre, detalle]) => `<li><figure class="h-full ${TARJETA}"><blockquote class="flex-1 leading-normal">${texto}</blockquote><figcaption><strong>${nombre}</strong><br><span class="text-gris">${detalle}</span></figcaption></figure></li>`)
    : Array(3).fill(`<li class="${TARJETA} items-start border-dashed"><p class="leading-normal text-gris">${o.hueco}</p>${dato(null, t)}</li>`);
  return seccion({ id: 'opiniones', fondo: 'amarillo', despues: 'turquesa' }, `<div class="flex flex-col items-start gap-9">
  ${h2(o.h2)}
  <ul class="grid w-full gap-5.5 lg:grid-cols-3">${tarjetas.join('')}</ul>
  ${boton(mapa(), o.enlace, ico.lugar)}
</div>`);
};

export const centro = (t) => seccion({ id: 'centro', antes: 'amarillo', despues: 'turquesa' }, `<div class="flex flex-col gap-9">
  ${h2(t.centro.h2)}
  <ul class="grid gap-5.5 md:grid-cols-3">${t.centro.fotos.map(([clave, pie]) => `<li><figure class="flex flex-col gap-2.5">
    ${CONFIG.fotos[clave]
      ? `<img src="/img/${CONFIG.fotos[clave]}" alt="" loading="lazy" class="aspect-[4/3] w-full rounded-2xl border-3 border-tinta object-cover">`
      : `<div class="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border-3 border-dashed border-tinta bg-turquesa-claro">${ico.camara}${dato(null, t)}</div>`}
    <figcaption class="font-bold">${pie}</figcaption></figure></li>`).join('')}</ul>
</div>`);

export const preguntas = (t) => seccion({ id: 'preguntas', fondo: 'turquesa' }, `<div class="flex flex-col gap-7">
  ${h2(t.preguntas.h2)}
  <div class="grid items-start gap-9 lg:grid-cols-2 lg:gap-16">${t.preguntas.grupos.map(([titulo, lista]) => `<div class="flex flex-col gap-3.5">${h3(titulo)}
    <div class="border-b-2 border-tinta">${lista.map(([p, r]) => `<details class="pregunta border-t-2 border-tinta"><summary>${p}${ico.flecha}</summary><p class="max-w-[34em] pb-4.5">${dato(r, t)}</p></details>`).join('')}</div></div>`).join('')}</div>
</div>`);

// Botones que acompañan al bajar. principal.js los muestra entre la portada y el pie, salvo junto al formulario.
export const fijo = (t) => `<div data-fijo class="fijo fixed inset-x-0 bottom-0 z-10 flex gap-2.5 border-t-3 border-tinta bg-white px-4 pt-2.5 pb-4 md:inset-x-auto md:right-6 md:bottom-6 md:border-0 md:bg-transparent md:p-0">
  <a href="#formulario" class="boton flex-1 bg-amarillo">${t.botones.pruebaCorta}</a>
  <a href="${wa()}" aria-label="WhatsApp" class="boton">${ico.whatsapp()}</a>
</div>`;

export const contacto = (t) => {
  const lugar = encodeURIComponent(CONFIG.mapa);
  return seccion({ id: 'contacto', antes: 'turquesa', clase: 'pt-[clamp(54px,5.6vw,72px)] pb-10' }, `<div class="grid gap-11 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
  <div class="flex flex-col items-start gap-6">
    ${h2(t.contacto.h2)}
    <address class="not-italic">${CONFIG.direccion.join('<br>')}</address>
    ${boton(mapa(), t.botones.llegar, ico.lugar, 'bg-amarillo')}
    <p class="max-w-[34em]">${t.contacto.acceso}</p>
    <div class="flex flex-col gap-2"><strong>${t.contacto.horario}</strong><ul class="flex flex-col gap-1.5">${t.contacto.horas.map(([dias, horas]) => `<li class="leading-normal">${dias}: ${horas}</li>`).join('')}</ul></div>
    <div class="flex flex-col items-start">
      <a href="${TEL}" class="py-2">${t.botones.telefono} ${CONFIG.telefono.visible}</a>
      <a href="${wa()}" class="py-2">WhatsApp ${CONFIG.whatsapp.visible}</a>
      <a href="mailto:${CONFIG.correo}" class="py-2">${CONFIG.correo}</a>
    </div>
    <div class="flex flex-col gap-2"><strong>${t.contacto.siguenos}</strong><span class="flex gap-2.5">${redes()}</span></div>
  </div>
  <iframe src="https://www.google.com/maps?q=${lugar}&amp;hl=${t.idioma}&amp;z=17&amp;output=embed" title="${t.contacto.tituloMapa}" loading="lazy" allowfullscreen class="block h-full min-h-[440px] w-full rounded-[18px] border-3 border-tinta"></iframe>
</div>`);
};
