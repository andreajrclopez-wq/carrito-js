let carrito = JSON.parse(localStorage.getItem("carrito")) || []; 
const listaCarrito = document.getElementById("lista-carrito"); 
const totalElemento = document.getElementById("total"); 
function agregarAlCarrito(nombre, precio) { 
carrito.push({ nombre, precio }); 
guardarCarrito(); 
renderCarrito(); 
} 
function renderCarrito() { 
listaCarrito.innerHTML = ""; 
let total = 0; 
carrito.forEach((producto, index) => { 
total += producto.precio; 
const li = document.createElement("li"); 
li.textContent = producto.nombre + " - $" + producto.precio; 
const btnEliminar = document.createElement("button"); 
btnEliminar.textContent = "X"; 
btnEliminar.onclick = () => eliminarProducto(index); 
li.appendChild(btnEliminar); 
listaCarrito.appendChild(li); 
}); 
totalElemento.textContent = total; 
} 
function eliminarProducto(index) { 
carrito.splice(index, 1); 
guardarCarrito(); 
renderCarrito(); 
} 
function vaciarCarrito() { 
carrito = []; 
guardarCarrito(); 
renderCarrito(); 
} 
function guardarCarrito() { 
localStorage.setItem("carrito", JSON.stringify(carrito)); 
} 
renderCarrito();