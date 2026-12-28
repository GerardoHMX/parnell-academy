# Pendientes de la academia

Información que hay que pedir a Parnell Academy antes de publicar la web definitiva. En la web, lo que falta de las secciones y de las páginas legales aparece marcado como «PENDIENTE».

## 1. Imprescindible para publicar

### Datos legales
- [ ] Nombre completo o razón social del titular
- [ ] NIF
- [ ] Cuánto tiempo se guardan los datos de quien consulta y no se matricula (propuesta: 12 meses como máximo)

### Horarios y fechas reales
Los que se ven ahora son inventados. Se cambian en la hoja de Google.
- [ ] Horarios de cada grupo: días, hora de inicio y fin, curso, para quién y modalidad
- [ ] Fechas de inicio de los cursos con matrícula abierta
- [ ] Fechas de los exámenes oficiales

### Datos por confirmar
- [ ] Horario de atención: lunes a jueves de 9:00 a 13:00 y de 16:00 a 20:00; viernes de 9:00 a 13:00
- [ ] Horario de atención en julio y agosto
- [ ] Entrada accesible para personas con movilidad reducida. ¿Cómo se sube a la primera planta?
- [ ] Estacionamiento gratuito en la calle
- [ ] Grupos: 6 alumnos de forma habitual, 8 como máximo y 10 en Cambridge
- [ ] Equipo actual: Natasha Parnell, Richard Parnell y Abigail Kaye

### Mapa de Google (tarea nuestra, no hay que pedir nada)
- [ ] Mostrar el mapa solo cuando el visitante lo pida, porque puede instalar cookies

### Formulario (tarea nuestra)
- [ ] Actualizar el programa de la hoja de Google con el nuevo `google/Codigo.gs` **antes** de subir la web: el actual rechaza las consultas que solo llevan correo

## 2. Información para las secciones nuevas

### Opiniones
- [ ] De 3 a 4 opiniones reales de familias o alumnos: texto, nombre y curso
- [ ] Permiso de cada persona para publicar su opinión y su nombre
- [ ] Confirmar que la ficha de Google de la academia es la correcta

### Fotos
- [ ] Foto de la entrada
- [ ] Foto de un aula
- [ ] Foto del equipo
- [ ] Permiso de las personas que salgan. Si aparecen menores, el de sus padres o tutores; mejor sin menores

### Etapas
- [ ] ¿Dais apoyo en bachillerato y preparáis la selectividad?
- [ ] ¿Qué parte de los alumnos hay en primaria, ESO, bachillerato, universidad y adultos?
- [ ] Confirmar los textos nuevos de la portada y de las tres etapas

### Prueba de nivel
- [ ] ¿Es gratis? Si no, ¿cuánto cuesta?
- [ ] ¿Cuánto dura?
- [ ] ¿Se hace en el centro, online o de las dos formas?

### Preguntas frecuentes
- [ ] ¿Qué incluye la matrícula?
- [ ] ¿Se puede recuperar una clase perdida?
- [ ] ¿Desde qué edad se puede empezar?
- [ ] ¿Qué formas de pago hay?
- [ ] Club de deberes: ¿cuánto cuesta?
- [ ] Club de deberes: ¿cuántos días a la semana se puede venir?
- [ ] Club de deberes: ¿cuántos alumnos hay en cada grupo?
- [ ] Club de deberes: ¿se puede venir solo en época de exámenes?
- [ ] ¿Hay otras preguntas que les hagan a menudo?

## Dónde se escribe cada respuesta

| Información | Dónde |
|---|---|
| Datos legales | `src/config.js` |
| Horarios y fechas | Hoja de Google |
| Fotos | Archivo en `src/img` y nombre en `src/config.js` |
| Bachillerato, opiniones, prueba de nivel, preguntas y horario de atención | `src/textos/es.js` y `src/textos/en.js` |
| Conservación de datos | `src/textos/legal.js` |
