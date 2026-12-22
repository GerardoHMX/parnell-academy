# Hoja de Google

La academia actualiza aquí los horarios, las fechas y los precios, sin tocar el código. El mismo programa recibe el formulario de la web.

## Conectar la hoja de Google

Se hace una sola vez, con la cuenta de Google de la academia.

1. Crea una hoja de cálculo nueva y abre **Extensiones > Apps Script**.
2. Borra lo que haya, pega el contenido de `Codigo.gs` y guarda.
3. Elige la función `prepararHoja` y pulsa **Ejecutar**. Acepta los permisos. Se crean las pestañas Horarios, Fechas y Precios.
4. Rellena los horarios y las fechas **antes de conectarla**: la web mostrará lo que haya en la hoja.
5. Pulsa **Implementar > Nueva implementación > Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**.
6. Copia la dirección, que termina en `/exec`, en `enlaceGoogle` de `src/config.js` y genera el sitio otra vez.

Desde entonces basta con editar la hoja. Las fechas pasadas se ocultan solas. Los días, la modalidad y el público se traducen al inglés; el nombre del curso se escribe en su columna en inglés.

El formulario llega a info@parnellacademy.com y no se guarda en la hoja. Si cambias el código de Google, usa **Gestionar implementaciones > Editar > Nueva versión** para conservar la misma dirección.
