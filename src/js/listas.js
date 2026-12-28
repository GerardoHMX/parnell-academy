// Horarios, fechas y precios. Lo usan la construcción del sitio y el navegador,
// así lo que llega de la hoja de Google se ve igual que lo que ya venía en la página.

export const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Palabras que la academia escribe en español en la hoja y se traducen solas.
const INGLES = {
  lunes: 'Monday', martes: 'Tuesday', miércoles: 'Wednesday', jueves: 'Thursday', viernes: 'Friday', sábado: 'Saturday', domingo: 'Sunday',
  y: 'and', a: 'to', presencial: 'in person', online: 'online', primaria: 'primary school', secundaria: 'secondary school',
  niños: 'children', jóvenes: 'teenagers', adultos: 'adults', hora: 'hour', mes: 'month', clase: 'class', persona: 'person',
};
const traduce = (texto, idioma) => {
  if (idioma !== 'en') return String(texto ?? '');
  const t = String(texto ?? '').replace(/\p{L}+/gu, (p) => INGLES[p.toLowerCase()] ?? p);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const segun = (es, en, idioma) => (idioma === 'en' && en ? en : es);

const euros = (n, idioma) => {
  const v = Number(String(n).replace(',', '.'));
  if (Number.isNaN(v)) return String(n);
  const t = v.toLocaleString(idioma === 'en' ? 'en-GB' : 'es-ES', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return idioma === 'en' ? `€${t}` : `${t} €`;
};
const hay = (v) => v !== undefined && v !== null && v !== '';

const vacio = (texto) => `<li class="py-4 leading-normal">${texto}</li>`;
const enlace = 'inline-flex min-h-11 items-center';

export function horarios(lista, t) {
  if (!lista?.length) return vacio(t.sinHorarios);
  return lista
    .map((h) => {
      const curso = segun(h.curso, h.cursoEn, t.idioma);
      const hora = `${h.inicio} ${t.a} ${h.fin}`;
      const dias = traduce(h.dias, t.idioma);
      const online = /online/i.test(h.modalidad);
      return `<li class="flex flex-col overflow-hidden rounded-2xl border-3 border-tinta bg-white">
  <span class="border-b-3 border-tinta px-4.5 py-2.5 font-bold leading-snug ${online ? 'bg-turquesa' : 'bg-amarillo'}">${esc(dias)}</span>
  <span class="flex flex-1 flex-col gap-1 px-4.5 pt-4 pb-3 leading-normal">
    <span class="font-titulo text-sub">${esc(hora)}</span>
    <strong>${esc(curso)}</strong>
    <span class="text-gris">${esc([traduce(h.publico, t.idioma), traduce(h.modalidad, t.idioma)].filter(Boolean).join('. '))}</span>
    <a href="#formulario" data-interes="${esc(`${curso}, ${dias}, ${hora}`)}" class="${enlace} mt-auto self-start pt-1.5">${t.pedirPlaza}</a>
  </span>
</li>`;
    })
    .join('');
}

const aFecha = (texto) => {
  const [a, m, d] = String(texto).split('-').map(Number);
  return new Date(a, m - 1, d);
};

const region = (t) => (t.idioma === 'en' ? 'en-GB' : 'es-ES');
const diaMes = (d, t) => `${d.getDate()} ${d.toLocaleDateString(region(t), { month: 'short' }).replace('.', '')}`;

// Fechas de un tipo que aún no han pasado, de la más cercana a la más lejana.
function proximas(lista, tipo, hoy) {
  const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return (lista ?? [])
    .filter((f) => String(f.tipo).toLowerCase().startsWith(tipo) && aFecha(f.fecha) >= inicio)
    .sort((a, b) => aFecha(a.fecha) - aFecha(b.fecha));
}

export function fechas(lista, tipo, t, hoy = new Date()) {
  const vigentes = proximas(lista, tipo, hoy);
  if (!vigentes.length) return `<li class="border-t-3 border-tinta py-4 leading-normal">${t.sinFechas}</li>`;
  return vigentes
    .map((f) => {
      const d = aFecha(f.fecha);
      const titulo = segun(f.titulo, f.tituloEn, t.idioma);
      const detalle = segun(f.detalle, f.detalleEn, t.idioma);
      const linea = tipo === 'matr' ? `${t.empieza.replace('{dia}', d.toLocaleDateString(region(t), { weekday: 'long' }))} ${detalle}` : detalle;
      return `<li class="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-x-4.5 gap-y-1.5 border-t-3 border-tinta py-4 lg:grid-cols-[84px_minmax(0,1fr)_auto] lg:items-center lg:gap-x-5">
  <time datetime="${esc(f.fecha)}" class="font-titulo text-sub whitespace-nowrap">${esc(diaMes(d, t))}</time>
  <span class="leading-normal"><strong>${esc(titulo)}</strong><br>${esc(linea)}</span>
  <span class="col-start-2 justify-self-start rounded-full border-2 border-tinta px-3.5 py-1 font-bold lg:col-start-auto ${/online/i.test(f.etiqueta) ? 'bg-turquesa' : 'bg-white'}">${esc(traduce(f.etiqueta, t.idioma))}</span>
</li>`;
    })
    .join('');
}

// Los títulos que se preparan, cada uno con su próximo examen.
export function titulos(lista, t, hoy = new Date()) {
  const examenes = proximas(lista, 'exam', hoy);
  return t.titulos
    .map(([nombre, idioma, clave]) => {
      const f = examenes.find((e) => new RegExp(`\\b(${clave})\\b`, 'i').test(`${e.etiqueta} ${e.titulo} ${e.detalle}`));
      return `<li class="grid gap-x-8 gap-y-1.5 border-t-2 border-tinta py-5 leading-normal md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
  <h3 class="font-titulo text-titulo">${nombre}</h3>
  <span><strong>${idioma}</strong>${f ? `<br>${esc(segun(f.titulo, f.tituloEn, t.idioma))}` : ''}</span>
  <span>${t.proximo}<br>${f ? `<time datetime="${esc(f.fecha)}" class="font-titulo text-sub">${esc(diaMes(aFecha(f.fecha), t))}</time>` : `<strong>${t.sinExamen}</strong>`}</span>
</li>`;
    })
    .join('');
}

export function preciosGrupo(lista, t) {
  return (lista ?? [])
    .filter((p) => hay(p.mes))
    .map(
      (p) => `<tr class="border-t-2 border-tinta">
  <th scope="row" class="py-4 text-left font-bold leading-normal">${esc(segun(p.concepto, p.conceptoEn, t.idioma))}<br><span class="font-normal text-gris">${esc(segun(p.detalle, p.detalleEn, t.idioma))}</span></th>
  <td class="py-4 pl-4 text-right font-titulo text-sub whitespace-nowrap">${esc(euros(p.mes, t.idioma))}</td>
  <td class="py-4 pl-4 text-right font-titulo text-sub whitespace-nowrap">${hay(p.trimestre) ? esc(euros(p.trimestre, t.idioma)) : ''}</td>
</tr>`,
    )
    .join('');
}

export function preciosSueltos(lista, t) {
  return (lista ?? [])
    .filter((p) => hay(p.precio))
    .map(
      (p) => `<li class="flex items-center justify-between gap-4 border-t-2 border-tinta py-3.5">
  <span class="leading-normal"><strong>${esc(segun(p.concepto, p.conceptoEn, t.idioma))}</strong><br><span class="text-gris">${esc(segun(p.detalle, p.detalleEn, t.idioma))}</span></span>
  <span class="font-titulo text-sub whitespace-nowrap">${esc(euros(p.precio, t.idioma))}${hay(p.unidad) ? `/${esc(t.idioma === 'en' ? (INGLES[p.unidad] ?? p.unidad) : p.unidad)}` : ''}</span>
</li>`,
    )
    .join('');
}

// Lo que se ahorra al pagar tres meses juntos. Sale de los propios precios.
export function ahorro(lista, t) {
  const n = (v) => Number(String(v).replace(',', '.'));
  const a = (lista ?? []).filter((p) => hay(p.mes) && hay(p.trimestre)).map((p) => n(p.mes) * 3 - n(p.trimestre));
  const minimo = Math.min(...a);
  if (!a.length || !(minimo > 0)) return '';
  const cantidad = euros(minimo, t.idioma).replace(' ', '\u00a0');
  return (a.every((x) => x === minimo) ? t.ahorro : t.ahorroDesde).replace('{euros}', cantidad);
}
