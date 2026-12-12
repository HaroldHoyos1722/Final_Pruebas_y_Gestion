# Bloque 1. Teoría aplicada

## Pregunta 1. Tipos de prueba

El equipo de desarrollo cambió la forma en que la tienda calcula
el total del carrito. El cambio sale a producción mañana.

### 1. ¿Qué tipos de prueba ejecutarías antes de la salida a producción?

**R//=** 
Ejecutaría los siguientes tipos de prueba:

- Pruebas unitarias.
- Pruebas de humo (Smoke Testing).
- Pruebas de integración.
- Pruebas funcionales.
- Pruebas de regresión.
- Pruebas de extremo a extremo (E2E).

### 2. ¿En qué orden los ejecutarías?

**R//=** 
Los ejecutaría en el siguiente orden:

1. Pruebas unitarias.
2. Pruebas de humo.
3. Pruebas de integración.
4. Pruebas funcionales.
5. Pruebas de regresión.
6. Pruebas de extremo a extremo.

### 3. Justifica cada decisión.

**R//=**

1. **Pruebas unitarias:** verificar que la lógica modificada
   calcula correctamente el total del carrito de forma aislada,
   considerando diferentes precios, cantidades y valores límite.
   Esto permite detectar errores desde el origen.

2. **Pruebas de humo:** comprobar que las funcionalidades
   principales de la aplicación están operativas antes de
   invertir tiempo en pruebas más detalladas.

3. **Pruebas de integración:** verificar que la nueva lógica
   interactúa correctamente con los componentes relacionados,
   como los productos, precios y cantidades.

4. **Pruebas funcionales:** comprobar que el total del carrito
   se calcula correctamente al agregar, eliminar o modificar
   las cantidades de los productos, considerando escenarios
   positivos y negativos.

5. **Pruebas de regresión:** garantizar que el cambio no haya
   afectado funcionalidades que anteriormente funcionaban
   correctamente, priorizando aquellas relacionadas con el
   carrito y el proceso de compra.

6. **Pruebas de extremo a extremo:** validar el flujo
   completo de compra, desde la selección de productos hasta
   la confirmación del pedido, verificando que el total sea
   consistente durante todo el proceso.

## Pregunta 2. Lectura de código con fixtures
### 1. Escribe en orden las letras que se imprimen al ejecutar solo el test "ver catálogo".

**R//=** 
C → E → D.

- C: se ejecuta el setup del fixture logger.
- E: se ejecuta el cuerpo del test "ver catálogo".
- D: se ejecuta el teardown del fixture logger.

### 2. ¿Se imprime la letra A en el test "ver catálogo"? Explica por qué.

**R//=** 
No. El fixture `user` no es automático y el test
"ver catálogo" no lo solicita como dependencia. Por lo tanto,
no se ejecuta su setup ni su teardown.

### 3. Ningún test pide el fixture logger. ¿Se ejecuta de todas formas? ¿Por qué?

**R//=** 
Sí. El fixture `logger` tiene la configuración
`{ auto: true }`, lo que permite que se ejecute automáticamente
en cada test, aunque no sea solicitado explícitamente.

### 4. Los tests se ejecutan en paralelo con 4 workers, y otros tests del proyecto cambian la contraseña del usuario. ¿Qué problema aparece con este fixture user? Marca en el código la línea responsable y propone cómo corregirlo.

**R//=** 
Si un test cambia la contraseña del usuario, otros tests
pueden intentar iniciar sesión con la contraseña anterior,
generando fallos intermitentes.

**Línea responsable:**
    await use({ email: 'qa@tienda.com', password: 'Clave123*' });

**Solución:**
Crear un usuario independiente con credenciales únicas para
cada test durante el setup del fixture, proporcionar sus
credenciales mediante `await use()` y eliminar el usuario
durante el teardown. De esta manera, los tests no comparten el estado de una misma
cuenta y pueden ejecutarse en paralelo sin interferir entre sí.