Tienda El Ahorro
Sistema web básico de ventas desarrollado para el comercio familiar Tienda El Ahorro, de Coronel Brandsen.

El proyecto permite registrar productos, armar un carrito de compras, calcular descuentos e IVA y guardar las ventas en un historial. Está realizado con HTML, CSS y JavaScript, sin PHP ni base de datos.
Funcionalidades
- Registro de productos: permite ingresar nombre, categoría, precio y stock.
- Listado de productos: muestra los productos disponibles y permite eliminarlos, siempre que no estén en el carrito.
- Carrito de compras: permite agregar productos y acumular cantidades.
- Control de stock: descuenta las unidades agregadas al carrito y las devuelve si se quita el producto.
- Cálculo de importes: calcula subtotal, descuento, IVA del 21% y total.
- Descuentos: permite seleccionar 0%, 5%, 10% o 15%.
- Finalización de compra: solicita el nombre del cliente y guarda la operación.
- Historial de compras: muestra número de venta, fecha, cliente y total. También permite consultar el detalle de cada compra.
- Almacenamiento local: el historial se conserva en el navegador mediante localStorage.
Archivos del proyecto
Archivo	Descripción
index.html	Contiene la estructura y las secciones de la página.
styles.css	Define los colores, tamaños, distribución y diseño adaptable.
app.js	Contiene la lógica del sistema: productos, carrito, cálculos y registro del historial.
README.md	Explica el proyecto y cómo ejecutarlo.


Cómo ejecutar el proyecto
1. Descargá y descomprimí la carpeta del proyecto.
2. Abrí la carpeta tienda_el_ahorro.
3. Hacé doble clic en el archivo index.html.
4. La página se abrirá en el navegador y podrás utilizar el sistema.
No es necesario instalar PHP, XAMPP ni una base de datos. Tampoco se necesita conexión a internet para utilizar las funciones principales.
Cómo realizar una venta
1. Registrá los productos que necesites o utilizá los productos de ejemplo.
2. Seleccioná un producto y escribí la cantidad.
3. Presioná Agregar al carrito.
4. Elegí el descuento, si corresponde.
5. Revisá el subtotal, el descuento, el IVA y el total.
6. Escribí el nombre del cliente.
7. Presioná Confirmar y guardar compra.
8. La operación aparecerá en Historial de compras.
9. Presioná Ver detalles para consultar los productos y los importes de una venta anterior.
El sistema no genera tickets visuales: las compras quedan registradas en el historial.
Cálculo de los importes
- Subtotal: suma del precio de cada producto multiplicado por su cantidad.
- Descuento: porcentaje elegido aplicado sobre el subtotal.
- IVA: 21% sobre el subtotal después de aplicar el descuento.
- Total: subtotal menos descuento más IVA.
Almacenamiento y limitaciones
- El historial se guarda en el almacenamiento local (localStorage) del navegador.
- Las compras permanecen guardadas si se cierra el navegador, siempre que no se borren los datos del sitio o del navegador.
- El historial queda guardado en ese navegador y en ese dispositivo; no se sincroniza con otras computadoras.
- Los productos y el stock inicial están cargados en el código JavaScript. Los productos agregados y los cambios de stock no se guardan de forma permanente al recargar la página.
- El botón Borrar historial elimina las compras guardadas después de pedir confirmación.
- Este proyecto es una versión básica de uso local. No cuenta con usuarios, servidor ni base de datos compartida.
Tecnologías utilizadas
- HTML5: estructura y formularios.
- CSS3: estilos y diseño responsive.
- JavaScript: validaciones, manipulación del DOM, operaciones, carrito y localStorage.
Proyecto: Tienda El Ahorro
Ubicación del comercio: Coronel Brandsen
Tipo de aplicación: Sistema web básico de ventas
