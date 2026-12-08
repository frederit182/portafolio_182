# Portafolio Front-end y UX

Portafolio en español con tres proyectos de práctica. Las demos incluyen datos de ejemplo, funcionan sin cuentas y guardan los cambios localmente en cada navegador.

## Ejecutarlo en Windows

Instala Node.js 22.12 o compatible más reciente. Descomprime el proyecto, abre esa carpeta en tu editor y ejecuta estos comandos desde su terminal de PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección que indica Vite. Cuando termines una mejora, comprueba la versión de publicación.

```powershell
npm.cmd run build
npm.cmd run preview
```

La carpeta `dist` contiene la web lista para subir. En un alojamiento estático, publica el contenido completo de `dist`, incluidos `assets`, `ritmo`, `enfoque` y `mercado`. Para compartir el código, crea un repositorio propio, sube los archivos fuente y conserva `package-lock.json`. Mantén `node_modules` y `dist` fuera de Git. Si usas un servicio que construye el repositorio, usa `npm run build` como comando de compilación y `dist` como directorio de salida.

## Por dónde empezar

| Archivo | Qué vas a practicar | Primer cambio |
| --- | --- | --- |
| `index.html` y `portfolio.css` | HTML semántico, Grid y diseño adaptable | Cambia el titular, agrega tu nombre y enlaza tu correo, GitHub, LinkedIn y CV cuando estén listos. |
| `ritmo/ritmo.js` | DOM, eventos, arreglos, fechas y `localStorage` | Agrega un botón para volver a la fecha de hoy. |
| `enfoque/enfoque.jsx` | Componentes, props, `useState`, formularios y renderizado de listas | Agrega una búsqueda por título que se combine con el filtro por prioridad. |
| `mercado/mercado.js` | Composition API de Vue, `ref`, `computed` y eventos de componentes | Agrega un filtro por precio máximo y verifica que funcione junto con la categoría. Este código usa `h` para crear la interfaz. En la guía oficial puedes practicar la misma lógica usando plantillas. |

## Ruta hacia marzo de 2027

El calendario supone unas 6 a 8 horas por semana. En cada sesión, dedica el mayor bloque a escribir código y reserva los últimos 15 minutos para anotar qué cambió y cómo lo verificaste. Si te atrasas, conserva los ejercicios y las pruebas de accesibilidad antes de sumar funciones.

| Fechas | Qué estudiar y construir | Evidencia de avance |
| --- | --- | --- |
| 8–20 dic. | HTML semántico, CSS, Flexbox, Grid, diseño adaptable, enfoque visible y Git básico. Reconstruye la portada con tus propias palabras. | La portada funciona en móvil y puedes navegarla con Tab. |
| 21 dic.–10 ene. | JavaScript, arreglos y objetos, eventos, DOM y almacenamiento. Reconstruye el alta y el marcado de un hábito. | El avance cambia al marcar, las fechas son independientes y los datos sobreviven a una recarga. |
| 11–31 ene. | React, JSX, props, estado y formularios. Construye una columna y después las tres del tablero. | Puedes crear, editar, mover, filtrar y eliminar una tarea. Explica dónde vive el estado y cuándo se guarda. |
| 1–14 feb. | Vue, reactividad, formularios y valores calculados. Implementa búsqueda, filtros y carrito por separado. | Puedes combinar filtros y el total cambia correctamente al modificar cantidades. |
| 15–28 feb. | UX y entrevista. Haz una prueba corta por demo con otra persona, registra lo que le costó, aplica una mejora y vuelve a probar. Completa el perfil, añade tus enlaces y publica la versión para empleo. | Tres demos enlazadas, casos con observaciones reales, CV, código, contacto y una URL pública revisada en incógnito. |
| Desde el 1 mar. | Postulaciones. Ensaya una demo de dos minutos y explica una decisión de UX, cómo implementaste la función principal y qué mejorarías. | En cada postulación compartes tu portafolio y puedes explicar los cambios que implementaste. |

## Guion para documentar cada caso UX

1. Escribe qué tarea intenta completar la persona y dónde puede atascarse.
2. Haz un boceto de dos soluciones y elige una con un motivo concreto.
3. Pide a alguien que complete la tarea sin que le indiques dónde hacer clic. Anota lo que observaste.
4. Aplica una mejora, vuelve a probar y muestra el cambio. Atribuye tus aportes al describir el proyecto.

## Recursos

- [MDN en español · HTML, CSS, JavaScript y accesibilidad](https://developer.mozilla.org/es/docs/Learn_web_development/Core)
- [React en español · Inicio rápido](https://es.react.dev/learn)
- [Vue · Guía oficial](https://vuejs.org/guide/introduction.html)
- [Hostinger · Portafolios de referencia](https://www.hostinger.com/es/tutoriales/portafolio-de-programador/#h-10-olaolu-olawuyi)
