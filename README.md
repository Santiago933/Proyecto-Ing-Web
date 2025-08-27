Componente: Catálogo de Mascotas (catalogo.html + main.js)

Propósito:
- Consultar la API (/api/animales).
- Renderizar dinámicamente las tarjetas de mascotas.
- Filtrar resultados según nombre, especie, edad.

Interfaces:
- GET /api/animales → devuelve JSON con: id, nombre, tipo, edad, imagen, etc.

Comportamiento:
- Al cargar la página, se invoca `obtenerMascotasAPI()`.
- Las mascotas obtenidas se almacenan en un array global y se muestran con `mostrarMascotas()`.
- Los filtros (`input#search`, `select#species`, `select#age`) disparan la función `filtrar()` que actualiza el listado en tiempo real.

Restricciones:
- En caso de fallo de API, se muestra mensaje de error y el catálogo queda vacío.
- El filtrado ocurre en cliente, debe ser eficiente incluso con 100 items.

Criterios de aceptación:
- El usuario ve al menos cinco mascotas con imagen, nombre, edad y especie.
- Los filtros responden sin recargar la página.
