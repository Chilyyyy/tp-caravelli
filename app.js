// Productos y carrito de la tienda
let productos = [
  { id: 1, nombre: "Yerba 1 kg", categoria: "Almacén", precio: 2500, stock: 20 },
  { id: 2, nombre: "Gaseosa 2 L", categoria: "Bebidas", precio: 1800, stock: 15 },
  { id: 3, nombre: "Detergente", categoria: "Limpieza", precio: 1200, stock: 12 }
];
let carrito = [];
let siguienteId = 4;
let subtotalActual = 0;
let descuentoActual = 0;
let ivaActual = 0;
let totalActual = 0;
let porcentajeDescuento = 0;
let mensajeActual = "";
let cantidadIngresada = 0;
let productoActual = null;
let filaActual = null;


const IVA = 0.21;
const MONEDA = "$";
const formProducto = document.getElementById("formProducto");
const formCarrito = document.getElementById("formCarrito");
const selectorDescuento = document.getElementById("descuento");
const cuerpoProductos = document.getElementById("listaProductos");
const cuerpoCarrito = document.getElementById("listaCarrito");


function formatoPrecio(numero) {
  return MONEDA + Number(numero).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}


function mostrarMensaje(id, texto, error = false) {
  let elemento = document.getElementById(id);
  elemento.textContent = texto;
  elemento.className = error ? "mensaje error" : "mensaje";
}


function mostrarProductos() {
  cuerpoProductos.innerHTML = "";
  let opciones = '<option value="">Seleccioná un producto</option>';

  for (let i = 0; i < productos.length; i++) {
    let producto = productos[i];
    let fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${producto.nombre}</td>
      <td>${producto.categoria}</td>
      <td>${formatoPrecio(producto.precio)}</td>
      <td>${producto.stock}</td>
      <td><button class="boton-tabla" onclick="eliminarProducto(${producto.id})">Eliminar</button></td>
    `;
    cuerpoProductos.appendChild(fila);

    if (producto.stock > 0) {
      opciones += `<option value="${producto.id}">${producto.nombre} - ${formatoPrecio(producto.precio)} (Stock: ${producto.stock})</option>`;
    }
  }
  document.getElementById("productoSeleccionado").innerHTML = opciones;
}


function registrarProducto(evento) {
  evento.preventDefault();
  let nombre = document.getElementById("nombreProducto").value.trim();
  let categoria = document.getElementById("categoriaProducto").value;
  let precio = Number(document.getElementById("precioProducto").value);
  let stock = Number(document.getElementById("stockProducto").value);

  if (nombre === "" || categoria === "" || precio <= 0 || stock < 0 || !Number.isFinite(precio)) {
    mostrarMensaje("mensajeProducto", "Completá correctamente todos los campos.", true);
    return;
  } else if (productos.some(p => p.nombre.toLowerCase() === nombre.toLowerCase())) {
    mostrarMensaje("mensajeProducto", "Ese producto ya está registrado.", true);
    return;
  } else {
    let nuevoProducto = { id: siguienteId, nombre: nombre, categoria: categoria, precio: precio, stock: stock };
    productos.push(nuevoProducto);
    siguienteId++;
    formProducto.reset();
    mostrarProductos();
    mostrarMensaje("mensajeProducto", "Producto registrado correctamente.");
  }
}


function eliminarProducto(id) {
  let estaEnCarrito = carrito.some(item => item.id === id);
  if (estaEnCarrito) {
    mostrarMensaje("mensajeProducto", "No podés eliminar un producto que está en el carrito.", true);
    return;
  }
  productos = productos.filter(producto => producto.id !== id);
  mostrarProductos();
}


function agregarAlCarrito(evento) {
  evento.preventDefault();
  let id = Number(document.getElementById("productoSeleccionado").value);
  let cantidad = Number(document.getElementById("cantidadProducto").value);
  let producto = productos.find(p => p.id === id);

  if (!producto || cantidad < 1 || !Number.isInteger(cantidad)) {
    mostrarMensaje("mensajeCarrito", "Seleccioná un producto y una cantidad válida.", true);
    return;
  } else if (cantidad > producto.stock) {
    mostrarMensaje("mensajeCarrito", "No hay suficiente stock disponible.", true);
    return;
  } else {
    let existente = carrito.find(item => item.id === id);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad });
    }
    producto.stock -= cantidad;
    mostrarProductos();
    mostrarCarrito();
    document.getElementById("cantidadProducto").value = 1;
    mostrarMensaje("mensajeCarrito", "Producto agregado al carrito.");
  }
}


function mostrarCarrito() {
  cuerpoCarrito.innerHTML = "";
  carrito.forEach(function(item) {
    let fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${item.nombre}</td>
      <td>${formatoPrecio(item.precio)}</td>
      <td>${item.cantidad}</td>
      <td>${formatoPrecio(item.precio * item.cantidad)}</td>
      <td><button class="boton-tabla" onclick="quitarDelCarrito(${item.id})">Quitar</button></td>
    `;
    cuerpoCarrito.appendChild(fila);
  });
  calcularTotales();
}


function quitarDelCarrito(id) {
  let item = carrito.find(producto => producto.id === id);
  let producto = productos.find(p => p.id === id);
  if (item && producto) {
    producto.stock += item.cantidad;
    carrito = carrito.filter(p => p.id !== id);
  }
  mostrarProductos();
  mostrarCarrito();
}


function calcularTotales() {
  subtotalActual = 0;
  carrito.forEach(function(item) {
    subtotalActual += item.precio * item.cantidad;
  });

  porcentajeDescuento = Number(selectorDescuento.value);
  descuentoActual = subtotalActual * porcentajeDescuento / 100;
  let baseConDescuento = subtotalActual - descuentoActual;
  ivaActual = baseConDescuento * IVA;
  totalActual = baseConDescuento + ivaActual;

  document.getElementById("subtotal").textContent = formatoPrecio(subtotalActual);
  document.getElementById("montoDescuento").textContent = formatoPrecio(descuentoActual);
  document.getElementById("iva").textContent = formatoPrecio(ivaActual);
  document.getElementById("total").textContent = formatoPrecio(totalActual);
}


function nombreDescuento(porcentaje) {
  switch (porcentaje) {
    case 5: return "Descuento del 5%";
    case 10: return "Descuento del 10%";
    case 15: return "Descuento del 15%";
    default: return "Sin descuento";
  }
}


let historialCompras = JSON.parse(localStorage.getItem("historialTiendaAhorro")) || [];
let siguienteVenta = historialCompras.length > 0
  ? Math.max(...historialCompras.map(compra => compra.numero)) + 1
  : 1;

function guardarHistorial() {
  localStorage.setItem("historialTiendaAhorro", JSON.stringify(historialCompras));
}


function validarVenta(evento) {
  evento.preventDefault();
  calcularTotales();
  let cliente = document.getElementById("nombreCliente").value.trim();

  if (cliente.length < 2) {
    mostrarMensaje("mensajeVenta", "Ingresá el nombre del cliente.", true);
    return false;
  }
  if (carrito.length === 0) {
    mostrarMensaje("mensajeVenta", "El carrito está vacío. Agregá al menos un producto.", true);
    return false;
  }

  let nuevaCompra = {
    numero: siguienteVenta,
    fecha: new Date().toLocaleString("es-AR"),
    cliente: cliente,
    productos: carrito.map(item => ({
      id: item.id,
      nombre: item.nombre,
      precio: item.precio,
      cantidad: item.cantidad
    })),
    subtotal: subtotalActual,
    descuentoPorcentaje: porcentajeDescuento,
    descuento: descuentoActual,
    iva: ivaActual,
    total: totalActual
  };

  historialCompras.push(nuevaCompra);
  guardarHistorial();
  siguienteVenta++;
  carrito = [];
  mostrarCarrito();
  mostrarProductos();
  document.getElementById("formVenta").reset();
  selectorDescuento.value = "0";
  calcularTotales();
  mostrarHistorial();
  document.getElementById("detalleCompra").innerHTML = "";
  mostrarMensaje("mensajeVenta", "¡Compra guardada correctamente en el historial!");
  return false;
}

function mostrarHistorial() {
  let cuerpo = document.getElementById("listaHistorial");
  let sinCompras = document.getElementById("sinCompras");
  cuerpo.innerHTML = "";
  sinCompras.style.display = historialCompras.length === 0 ? "block" : "none";

  historialCompras.forEach(function(compra) {
    let fila = document.createElement("tr");
    fila.innerHTML = `
      <td>#${compra.numero}</td>
      <td>${compra.fecha}</td>
      <td>${compra.cliente}</td>
      <td>${formatoPrecio(compra.total)}</td>
      <td><button type="button" class="boton-tabla" onclick="verDetalleCompra(${compra.numero})">Ver detalles</button></td>
    `;
    cuerpo.appendChild(fila);
  });
}


function verDetalleCompra(numero) {
  let compra = historialCompras.find(item => item.numero === numero);
  if (!compra) return;
  let filas = "";
  compra.productos.forEach(function(producto) {
    filas += `<tr><td>${producto.nombre}</td><td>${producto.cantidad}</td><td>${formatoPrecio(producto.precio)}</td><td>${formatoPrecio(producto.precio * producto.cantidad)}</td></tr>`;
  });

  document.getElementById("detalleCompra").innerHTML = `
    <h3>Detalle de compra #${compra.numero}</h3>
    <p><strong>Cliente:</strong> ${compra.cliente}</p>
    <p><strong>Fecha:</strong> ${compra.fecha}</p>
    <div class="tabla-contenedor">
      <table><thead><tr><th>Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th></tr></thead><tbody>${filas}</tbody></table>
    </div>
    <div class="detalle-totales">
      <p>Subtotal: <strong>${formatoPrecio(compra.subtotal)}</strong></p>
      <p>Descuento (${compra.descuentoPorcentaje}%): <strong>${formatoPrecio(compra.descuento)}</strong></p>
      <p>IVA (21%): <strong>${formatoPrecio(compra.iva)}</strong></p>
      <p class="detalle-total">Total: <strong>${formatoPrecio(compra.total)}</strong></p>
    </div>`;
}

function borrarHistorial() {
  if (historialCompras.length === 0) {
    mostrarMensaje("mensajeVenta", "No hay compras para borrar.");
    return;
  }
  if (confirm("¿Seguro que querés borrar todo el historial de compras?")) {
    historialCompras = [];
    siguienteVenta = 1;
    guardarHistorial();
    mostrarHistorial();
    document.getElementById("detalleCompra").innerHTML = "";
    mostrarMensaje("mensajeVenta", "El historial fue borrado.");
  }
}


formProducto.addEventListener("submit", registrarProducto);
formCarrito.addEventListener("submit", agregarAlCarrito);
selectorDescuento.addEventListener("change", function() {
  calcularTotales();
});


document.getElementById("limpiarHistorial").addEventListener("click", borrarHistorial);
mostrarProductos();
mostrarCarrito();
mostrarHistorial();
