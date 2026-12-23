// Compartir y escribir correos. En el móvil se usan el menú de compartir y la app de correo del teléfono;
// en el ordenador se abre una ventana con opciones que funcionan aunque no haya programa de correo.
const ventana = document.querySelector('[data-opciones]');
const movil = matchMedia('(pointer: coarse)');
const c = encodeURIComponent;
let copia = '';

function abre(tipo, enlaces, textoCopiar) {
  const d = ventana.dataset;
  copia = textoCopiar;
  ventana.querySelector('h2').textContent = tipo === 'correo' ? d.tituloCorreo : d.tituloCompartir;
  ventana.querySelector('[data-copiar]').textContent = tipo === 'correo' ? d.copiarCorreo : d.copiarEnlace;
  ventana.querySelector('[data-aviso]').textContent = '';
  ventana.querySelectorAll('[data-via]').forEach((a) => {
    const href = enlaces[a.dataset.via];
    a.style.display = href ? '' : 'none';
    if (href) a.href = href;
  });
  ventana.showModal();
}

const correos = (para, asunto, cuerpo) => ({
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${c(para)}&su=${c(asunto)}&body=${c(cuerpo)}`,
  outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${c(para)}&subject=${c(asunto)}&body=${c(cuerpo)}`,
  programa: `mailto:${para}?subject=${c(asunto)}&body=${c(cuerpo)}`,
});

function comparte(mensaje, url) {
  const texto = `${mensaje} ${url}`;
  abre('compartir', {
    whatsapp: `https://wa.me/?text=${c(texto)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${c(url)}`,
    ...correos('', 'Parnell Academy', texto),
  }, url);
}

document.addEventListener('click', async (e) => {
  const enlace = e.target.closest('[data-compartir]');
  if (enlace) {
    e.preventDefault();
    const { compartir: text, url } = enlace.dataset;
    if (!movil.matches || !navigator.share) return comparte(text, url);
    try {
      await navigator.share({ title: 'Parnell Academy', text, url });
    } catch (error) {
      if (error.name !== 'AbortError') comparte(text, url); // AbortError: el visitante lo ha cerrado
    }
    return;
  }

  const correo = e.target.closest('a[href^="mailto:"]');
  if (correo && !ventana.contains(correo) && !movil.matches) {
    e.preventDefault();
    const [para, consulta] = correo.getAttribute('href').slice(7).split('?');
    const datos = new URLSearchParams(consulta);
    const cuerpo = datos.get('body') ?? '';
    abre(para ? 'correo' : 'compartir', correos(para, datos.get('subject') ?? '', cuerpo), para || cuerpo.match(/https?:\S+$/)?.[0] || cuerpo);
  }
});

ventana.addEventListener('click', async (e) => {
  if (e.target === ventana || e.target.closest('[data-cerrar], [data-via]')) return ventana.close();
  if (!e.target.closest('[data-copiar]')) return;
  const aviso = ventana.querySelector('[data-aviso]');
  try {
    await navigator.clipboard.writeText(copia);
    aviso.textContent = ventana.dataset.copiado;
  } catch {
    aviso.textContent = `${ventana.dataset.noCopiado}: ${copia}`;
  }
});
