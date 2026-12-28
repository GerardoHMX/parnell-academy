# Parnell Academy

Sitio web de **Parnell Academy**, academia familiar de idiomas y apoyo escolar en La Cala de Mijas (Málaga). Sustituye a la web anterior con un diseño nuevo, en español y en inglés.

**Ver el sitio:** https://gerardohmx.github.io/parnell-academy/ · [versión en inglés](https://gerardohmx.github.io/parnell-academy/en/)

**Hoja de google** para configurar
https://docs.google.com/spreadsheets/d/1gxAjY6_mKvVPlU-Lpa3niQri1Jmaa_7u_sXHo-d6Vxs/edit?usp=sharing

> Es una vista previa: los horarios y las fechas son de ejemplo, y faltan los datos legales. Por eso está oculta a los buscadores. La dirección definitiva será parnellacademy.com.

![Portada del sitio, con el logo grande y la profesora saludando](docs/img/portada.webp)

## En qué consiste

Una sola página que presenta la academia y lleva al visitante a escribir por WhatsApp, llamar o pedir una prueba de nivel.

- **Cursos** de inglés, español, francés, conversación e idiomas para niños, y ayuda con los deberes.
- **Horarios, fechas, precios y contactos** que la academia actualiza desde una hoja de Google, sin tocar el código. Las fechas pasadas se ocultan solas.
- **Formulario** único para pedir la prueba de nivel o hacer una consulta.
- **Niveles** de A1 a C2 explicados en una frase.
- **Botones para compartir** los cursos, los horarios y las fechas.
- **Mapa** de Google en la sección de contacto.
- **Páginas legales** en los dos idiomas.

## Cómo se ve

| Cursos | Precios |
|---|---|
| ![Cuadernos con cada curso](docs/img/cursos.webp) | ![Tabla de precios y condiciones](docs/img/precios.webp) |
| **Horarios** | **Fechas** |
| ![Tarjetas de agenda con los horarios](docs/img/horarios.webp) | ![Lista de matrículas y exámenes](docs/img/fechas.webp) |
| **Niveles** | **Apoyo escolar** |
| ![Lápices que crecen de A1 a C2](docs/img/niveles.webp) | ![Lápices con las asignaturas](docs/img/deberes.webp) |
| **Formulario** | **Nosotros** |
| ![Formulario de contacto](docs/img/formulario.webp) | ![Historia y equipo de la academia](docs/img/nosotros.webp) |

En el móvil:

![Portada, cursos, fechas y formulario en el móvil](docs/img/movil.webp)

## Tecnología

HTML, Tailwind CSS y JavaScript, sin base de datos. `construir.mjs` genera páginas HTML ya completas, así que el contenido se ve incluso sin JavaScript. Las tipografías se sirven desde el propio sitio.

## Uso

Requiere Node 20 o superior.

```bash
npm install      # solo la primera vez
npm start        # genera el sitio y lo sirve en http://localhost:4173
npm run build    # genera dist/, la carpeta que se sube al hosting
```

Cada cambio en `main` actualiza la vista previa con GitHub Actions.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Teléfonos, correo y redes | Pestaña Contacto de la hoja de Google; `src/config.js` es el respaldo |
| Dirección y datos legales | `src/config.js` |
| Textos en español e inglés | `src/textos/es.js` y `src/textos/en.js` |
| Páginas legales | `src/textos/legal.js` |
| Horarios, fechas y precios | Hoja de Google ([cómo conectarla](google/README.md)); `src/datos.js` es el respaldo |
| Colores y los cuatro tamaños de texto | `src/css/estilos.css` |
| Secciones de la página | `src/plantillas/secciones.js` |
| Redirecciones desde la web antigua | `src/config.js` |
| Logo | `marca/` |

## Antes de la publicación definitiva

- [ ] Conectar la hoja de Google, con horarios y fechas reales
- [ ] Añadir la razón social y el NIF en `src/config.js`
- [ ] Revisar las páginas legales
- [ ] Enviar un formulario de prueba y comprobar que llega
- [ ] Contratar el hosting y apuntar el dominio, con HTTPS
- [ ] Comprobar las redirecciones: `.htaccess` para Apache o Plesk, `_redirects` para Netlify o Cloudflare Pages

## Derechos

El logo, el personaje, las ilustraciones y los textos son de Parnell Academy y no se pueden reutilizar sin permiso. Las tipografías Baloo 2 y Atkinson Hyperlegible usan la [licencia abierta SIL](src/fuentes/LICENCIAS.txt).
