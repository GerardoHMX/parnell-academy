# Hoja de Google

La academia actualiza aquí los horarios, las fechas, los precios, los teléfonos, el correo y las redes sociales, sin tocar el código. El mismo programa recibe el formulario de la web.

## Conectar la hoja de Google

Se hace una sola vez, con la cuenta de Google de la academia.

1. Crea una hoja de cálculo nueva y abre **Extensiones > Apps Script**.
2. Borra lo que haya, pega el contenido de `Codigo.gs` y guarda.
3. Elige la función `prepararHoja` y pulsa **Ejecutar**. Acepta los permisos. Se crean las pestañas Horarios, Fechas, Precios y Contacto.
4. Rellena los horarios y las fechas **antes de conectarla**: la web mostrará lo que haya en la hoja.
5. Pulsa **Implementar > Nueva implementación > Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**.
6. Copia la dirección, que termina en `/exec`, en `enlaceGoogle` de `src/config.js` y genera el sitio otra vez.

Desde entonces basta con editar la hoja. Las fechas pasadas se ocultan solas. Los días, la modalidad y el público se traducen al inglés; el nombre del curso se escribe en su columna en inglés.

## Pestaña Contacto

Una fila por medio: Teléfono, WhatsApp, Correo, Instagram y Facebook. El nombre de la columna **Medio** no se cambia; el dato va en la columna **Dato**.

- Instagram o Facebook vacíos: su icono se oculta. El icono de Facebook para compartir sigue.
- Si un dato falta o está mal escrito, la web muestra el de `src/config.js`.
- Cambiar aquí el correo cambia el que se ve en la web, **no** a dónde llegan los formularios. Eso está en `CORREO`, al principio de `Codigo.gs`.

Si la hoja ya estaba conectada: pega el nuevo `Codigo.gs`, ejecuta `prepararHoja` (crea solo la pestaña que falta) y publica una nueva versión.

## Formulario

El formulario llega a info@parnellacademy.com y no se guarda en la hoja. Si cambias el código de Google, usa **Gestionar implementaciones > Editar > Nueva versión** para conservar la misma dirección.
