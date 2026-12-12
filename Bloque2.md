# Bloque 2. Exploración y diseño de casos de prueba

## Tarea 1. Preguntas al Product Owner

### 1. Identifica qué criterios de aceptación no están claros y escribe las preguntas que le harías al Product Owner para aclararlos.

**R//=**

#### Criterio 1. Ordenamiento y filtrado de productos
- Qué opciones de ordenamiento deben estar disponibles?

#### Criterio 2. Selección de cantidad y adición al carrito
- Qué debe suceder si se agrega un producto que ya existe
  en el carrito?

#### Criterio 3. Confirmación de la acción
- Cómo debe notificarse al cliente que el producto fue agregado
  correctamente al carrito?
- Qué mensaje debe mostrarse si la operación falla?

#### Criterio 4. Ícono del carrito
- El contador del carrito debe representar la cantidad total
  de unidades o la cantidad de productos diferentes?

#### Criterio 5. Precio y total de la compra
- Se debe mostrar el precio unitario y el subtotal de cada producto?
- El total debe incluir impuestos, descuentos o costos de envío?

#### Criterio 6. Eliminación de productos
- Se debe solicitar una confirmación antes de eliminar un producto?
- Qué debe mostrar el carrito cuando se elimina el último producto?

#### Criterio 7. Límite de cantidad
- Cuál es la cantidad máxima permitida por producto?
- El límite depende del inventario disponible o es un valor fijo?
- Cómo debe responder el sistema cuando el cliente intenta
  superar la cantidad máxima permitida?

## Tarea 2. Casos de prueba
### 1. Escribe de 6 a 8 casos de prueba que cubran cada criterio de aceptación, con escenarios positivos y negativos.
**R//=**

### Caso de prueba 1
- **ID:** CP-01.
- **Título:** Verificar el ordenamiento de los productos del
  catálogo por precio de menor a mayor.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Catálogo con productos de diferentes precios.
- **Pasos:**
  1. Ingresar a la página principal de Toolshop.
  2. Localizar el selector de ordenamiento del catálogo.
  3. Desplegar las opciones de ordenamiento.
  4. Seleccionar la opción de precio de menor a mayor.
  5. Esperar a que se actualice el listado de productos.
  6. Comparar el precio de cada producto con el precio
     del siguiente producto del listado.
  7. Repetir la verificación en las demás páginas del
     catálogo, si existe paginación.
- **Datos de prueba:**
  - Ordenamiento: precio de menor a mayor.
- **Resultado esperado:** Los productos se muestran en orden
  ascendente de precio. Ningún producto tiene un precio
  superior al del producto que aparece inmediatamente después.

---

### Caso de prueba 2
- **ID:** CP-02.
- **Título:** Verificar que el filtro por precio únicamente
  muestre productos dentro del rango de $10 a $50.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Catálogo con productos dentro y fuera del rango de precios.
  - Filtros del catálogo sin aplicar.
- **Pasos:**
  1. Ingresar a la página principal de Toolshop.
  2. Localizar el filtro por rango de precios.
  3. Ajustar el límite inferior del filtro a $10.
  4. Ajustar el límite superior del filtro a $50.
  5. Esperar a que se actualice el listado de productos.
  6. Revisar el precio de cada producto mostrado.
  7. Repetir la verificación en las demás páginas de
     resultados, si existe paginación.
- **Datos de prueba:**
  - Precio mínimo: $10.
  - Precio máximo: $50.
- **Resultado esperado:** Se muestran únicamente los productos
  cuyos precios se encuentran dentro del rango seleccionado.
  No se muestran productos con precios inferiores a $10
  ni superiores a $50.

---

### Caso de prueba 3
- **ID:** CP-03.
- **Título:** Verificar la adición de dos unidades de un
  producto al carrito, la notificación de confirmación
  y la actualización del ícono del carrito.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito de compras vacío.
  - Producto A disponible con al menos dos unidades.
- **Pasos:**
  1. Ingresar a la página principal de Toolshop.
  2. Localizar el producto A en el catálogo.
  3. Hacer clic sobre el producto A para acceder a su detalle.
  4. Localizar el campo de cantidad del producto.
  5. Establecer la cantidad en 2.
  6. Hacer clic en el botón para agregar al carrito.
  7. Verificar la aparición de una notificación de confirmación.
  8. Verificar la actualización del contador del carrito.
  9. Hacer clic en el ícono del carrito.
  10. Verificar el nombre y la cantidad del producto agregado.
- **Datos de prueba:**
  - Producto: Producto A.
  - Cantidad: 2 unidades.
- **Resultado esperado:** El sistema muestra una notificación
  de confirmación, actualiza el contador del carrito según
  la regla de conteo definida y registra el producto A con
  una cantidad de 2 unidades.

---

### Caso de prueba 4
- **ID:** CP-04.
- **Título:** Verificar el cálculo del total del carrito
  con dos productos de diferentes precios y cantidades.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito con dos unidades del producto A y tres unidades
    del producto B.
  - No existen descuentos ni cargos adicionales aplicables.
- **Pasos:**
  1. Hacer clic en el ícono del carrito de compras.
  2. Localizar la fila correspondiente al producto A.
  3. Verificar que su precio unitario sea $10 y su cantidad
     sea 2.
  4. Localizar la fila correspondiente al producto B.
  5. Verificar que su precio unitario sea $15 y su cantidad
     sea 3.
  6. Calcular el importe del producto A: $10 × 2 = $20.
  7. Calcular el importe del producto B: $15 × 3 = $45.
  8. Sumar ambos importes: $20 + $45 = $65.
  9. Comparar el total calculado con el total mostrado
     en el carrito.
- **Datos de prueba:**
  - Producto A: precio unitario de $10, cantidad de 2.
  - Producto B: precio unitario de $15, cantidad de 3.
  - Total esperado: $65.
- **Resultado esperado:** El carrito muestra correctamente
  ambos productos, sus precios unitarios y sus cantidades.
  El total de la compra es de $65.

---

### Caso de prueba 5
- **ID:** CP-05.
- **Título:** Verificar la actualización del total del carrito
  al incrementar la cantidad de un producto de una a tres
  unidades.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito con una unidad del producto A.
  - Producto A disponible con al menos tres unidades.
  - No existen descuentos ni cargos adicionales aplicables.
- **Pasos:**
  1. Hacer clic en el ícono del carrito de compras.
  2. Localizar la fila correspondiente al producto A.
  3. Verificar que la cantidad inicial sea 1.
  4. Verificar que el total inicial sea $10.
  5. Localizar el campo de cantidad del producto A.
  6. Cambiar la cantidad de 1 a 3.
  7. Confirmar el cambio mediante el mecanismo de
     actualización disponible en el carrito.
  8. Verificar que la cantidad mostrada sea 3.
  9. Comparar el nuevo total con el valor esperado de $30.
  10. Verificar el contador del ícono del carrito.
- **Datos de prueba:**
  - Producto A: precio unitario de $10.
  - Cantidad inicial: 1.
  - Cantidad nueva: 3.
  - Total inicial: $10.
  - Total esperado: $30.
- **Resultado esperado:** La cantidad del producto A se
  actualiza a 3 unidades, el total del carrito cambia a $30
  y el contador refleja el cambio según la regla de
  conteo definida.

---

### Caso de prueba 6
- **ID:** CP-06.
- **Título:** Verificar la eliminación de uno de dos productos
  del carrito y el recálculo del total de la compra.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito con una unidad del producto A y una unidad
    del producto B.
  - No existen descuentos ni cargos adicionales aplicables.
- **Pasos:**
  1. Hacer clic en el ícono del carrito de compras.
  2. Verificar que los productos A y B estén presentes.
  3. Verificar que el total inicial sea $25.
  4. Localizar la fila correspondiente al producto A.
  5. Hacer clic en el control de eliminación del producto A.
  6. Confirmar la eliminación, si el sistema lo solicita.
  7. Verificar que el producto A ya no aparezca en el carrito.
  8. Verificar que el producto B conserve su cantidad y precio.
  9. Comparar el nuevo total con el valor esperado de $15.
  10. Verificar el contador del ícono del carrito.
- **Datos de prueba:**
  - Producto A: precio unitario de $10, cantidad de 1.
  - Producto B: precio unitario de $15, cantidad de 1.
  - Producto a eliminar: Producto A.
  - Total inicial: $25.
  - Total esperado: $15.
- **Resultado esperado:** El producto A se elimina del carrito,
  el producto B permanece sin modificaciones, el total se
  actualiza a $15 y el contador del carrito muestra una unidad.

---

### Caso de prueba 7
- **ID:** CP-07.
- **Título:** Verificar que el sistema impida agregar productos
  al carrito con cantidades iguales o inferiores a cero.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito de compras vacío.
  - Producto A disponible.
- **Pasos:**
  1. Ingresar a la página principal de Toolshop.
  2. Localizar el producto A en el catálogo.
  3. Hacer clic sobre el producto para acceder a su detalle.
  4. Localizar el campo de cantidad.
  5. Intentar establecer la cantidad en 0.
  6. Intentar agregar el producto al carrito.
  7. Verificar que la operación sea impedida.
  8. Hacer clic en el ícono del carrito y verificar que
     permanezca vacío.
  9. Regresar a la página de detalle del producto A.
  10. Repetir los pasos del 4 al 8 utilizando una cantidad
      de -1.
- **Datos de prueba:**
  - Producto: Producto A.
  - Cantidades inválidas: 0 y -1.
- **Resultado esperado:** El sistema impide agregar el producto
  con cualquiera de las cantidades inválidas. El carrito
  permanece vacío y no se registra ninguna unidad.

---

### Caso de prueba 8
- **ID:** CP-08.
- **Título:** Verificar que el sistema permita alcanzar el
  límite máximo de unidades de un producto, pero impida
  superarlo desde el carrito.
- **Precondiciones:**
  - Cliente autenticado en Toolshop.
  - Carrito de compras vacío.
  - Límite máximo de unidades por producto (L) definido
    por el Product Owner.
  - Producto A con inventario suficiente para evaluar el límite.
- **Pasos:**
  1. Ingresar a la página principal de Toolshop.
  2. Localizar el producto A en el catálogo.
  3. Hacer clic sobre el producto para acceder a su detalle.
  4. Localizar el campo de cantidad.
  5. Establecer la cantidad en el límite máximo permitido (L).
  6. Hacer clic en el botón para agregar al carrito.
  7. Verificar la confirmación de la operación.
  8. Hacer clic en el ícono del carrito.
  9. Verificar que la cantidad del producto A sea igual a L.
  10. Intentar modificar la cantidad del producto A a L + 1.
  11. Intentar confirmar el cambio de cantidad.
  12. Verificar que la cantidad registrada no supere L.
  13. Verificar que el total corresponda a la cantidad válida
      registrada en el carrito.
- **Datos de prueba:**
  - Producto: Producto A.
  - Cantidad válida: L.
  - Cantidad inválida: L + 1.
- **Resultado esperado:** El sistema permite agregar la cantidad
  máxima establecida, pero impide registrar una cantidad
  superior. El carrito conserva una cantidad válida y
  un total consistente con dicha cantidad.

## Tarea 3. Reporte de errores

### 1. Explora la aplicación y reporta los errores que encuentres.

**R//=**

### Error 1

- **Título:** Los íconos de la parte superior de las páginas
  y de la sección de búsqueda del catálogo no cargan correctamente.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Observar el ícono ubicado en la parte superior de la página.
  3. Localizar la sección de búsqueda de productos.
  4. Observar el ícono asociado al campo de búsqueda.
  5. Navegar hacia otras páginas de la aplicación.
  6. Verificar nuevamente el estado del ícono ubicado
     en la parte superior de cada página.
- **Resultado esperado:** Todos los íconos de la aplicación
  cargan y se visualizan correctamente, incluyendo el ícono
  de la parte superior de las páginas y el ícono de búsqueda
  del catálogo.
- **Resultado obtenido:** El ícono ubicado en la parte superior
  de las páginas no carga y muestra el placeholder predeterminado.
  Adicionalmente, el ícono de búsqueda de la página principal
  tampoco carga correctamente.
- **Captura de pantalla:**

  ![Error 1](evidencias/error-01.png)

---

### Error 2

- **Título:** Algunos productos del catálogo muestran un
  espacio en blanco en lugar de su imagen.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar el listado de productos de la página principal.
  3. Desplazarse verticalmente por el catálogo.
  4. Observar las imágenes de las tarjetas de los productos.
- **Resultado esperado:** Cada producto del catálogo muestra
  su imagen correspondiente.
- **Resultado obtenido:** Algunos productos no muestran
  ninguna imagen y presentan un espacio en blanco en el
  área destinada a esta.
- **Captura de pantalla:**

  ![Error 2](evidencias/error-02.png)

---

### Error 3

- **Título:** El ordenamiento de productos eco-friendly
  primero muestra inicialmente los productos que no son
  eco-friendly.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar el selector de ordenamiento del catálogo.
  3. Desplegar las opciones de ordenamiento.
  4. Seleccionar la opción que prioriza los productos
     eco-friendly.
  5. Observar el orden de los productos del listado.
- **Resultado esperado:** Los productos eco-friendly se
  muestran antes que los productos que no pertenecen
  a esta clasificación.
- **Resultado obtenido:** El ordenamiento se aplica de
  manera inversa, mostrando primero los productos que
  no son eco-friendly.
- **Captura de pantalla:**

  ![Error 3](evidencias/error-03.png)

---

### Error 4

- **Título:** El filtro Price Range no actualiza el listado
  de productos al modificar el rango de precios.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar el filtro Price Range.
  3. Observar los productos y sus precios antes de aplicar
     el filtro.
  4. Desplazar el control del precio máximo hacia la izquierda
     hasta excluir productos del listado actual.
  5. Soltar el control deslizante.
  6. Revisar los productos y sus precios después de modificar
     el rango.
- **Resultado esperado:** El catálogo se actualiza y muestra
  únicamente los productos cuyos precios se encuentran
  dentro del rango seleccionado.
- **Resultado obtenido:** El listado de productos no se
  actualiza y continúa mostrando productos con precios
  fuera del rango seleccionado.
- **Captura de pantalla:**

  ![Error 4](evidencias/error-04.png)

---

### Error 5

- **Título:** El botón de búsqueda muestra el texto
  "Serch" en lugar de "Search".
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar la sección de búsqueda de productos.
  3. Observar el texto del botón de búsqueda.
- **Resultado esperado:** El botón muestra el texto
  "Search", correctamente escrito en inglés.
- **Resultado obtenido:** El botón muestra el texto
  "Serch", omitiendo la letra "a".
- **Captura de pantalla:**

  ![Error 5](evidencias/error-05.png)

---

### Error 6

- **Título:** El filtro de productos eco-friendly muestra
  productos que no pertenecen a esta clasificación.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar la casilla de filtrado de productos eco-friendly.
  3. Seleccionar la casilla.
  4. Esperar a que se actualice el listado de productos.
  5. Revisar la clasificación de los productos mostrados.
- **Resultado esperado:** El catálogo muestra exclusivamente
  productos clasificados como eco-friendly.
- **Resultado obtenido:** El catálogo muestra productos
  que no son eco-friendly, incumpliendo la condición
  del filtro seleccionado.
- **Captura de pantalla:**

  ![Error 6](evidencias/error-06.png)

---

### Error 7

- **Título:** El menú desplegable de categorías muestra una
  opción "UNDEFINED" que no presenta productos.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar el menú desplegable de categorías.
  3. Desplegar las opciones disponibles.
  4. Localizar la categoría "UNDEFINED".
  5. Seleccionar dicha categoría.
  6. Observar el contenido mostrado.
- **Resultado esperado:** El menú contiene únicamente
  categorías válidas, correctamente identificadas y
  asociadas a su correspondiente listado de productos.
- **Resultado obtenido:** El menú presenta una categoría
  denominada "UNDEFINED" que no muestra ningún producto
  al seleccionarla.
- **Captura de pantalla:**

  ![Error 7](evidencias/error-07.png)

---

### Error 8

- **Título:** La selección de la categoría "Chainsaws"
  redirige a una página de error 404.
- **Pasos para reproducir:**
  1. Ingresar a https://with-bugs.practicesoftwaretesting.com.
  2. Localizar el menú desplegable de categorías.
  3. Desplegar las opciones disponibles.
  4. Localizar la categoría "Chainsaws".
  5. Hacer clic sobre la categoría "Chainsaws".
  6. Observar la página a la que redirige la aplicación.
- **Resultado esperado:** La aplicación muestra la página
  correspondiente a la categoría "Chainsaws" con su listado
  de productos, sin generar errores de navegación.
- **Resultado obtenido:** La aplicación redirige a una
  página que muestra el mensaje "404 Error Page Not Found".
- **Captura de pantalla:**

  ![Error 8](evidencias/error-08.png)
