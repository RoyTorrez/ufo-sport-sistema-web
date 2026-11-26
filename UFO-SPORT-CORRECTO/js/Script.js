// UFO-SPORT - SISTEMA DE VENTAS - JavaScript basico
let productos = [
  {id:1, nombre:"CHAMARRA BLUSHER NORMAL", precio:75, stock:48},
  {id:2, nombre:"CHAMARRA BLUSHER FRIZADO", precio:140, stock:24},
  {id:3, nombre:"CHAMARRA BLUSHER DAMA NORMAL", precio:70, stock:36},
  {id:4, nombre:"CHAMARRA BLUSHER DAMA FRIZADO ", precio:140, stock:36},
  {id:5, nombre:"CHAMARRA BLUSHER NIÑO", precio:55, stock:48},
  {id:6, nombre:"CHAMARRA BORREGO VARON", precio:160, stock:12},
  {id:7, nombre:"CHAMARRA BORREGO DAMA", precio:150, stock:14},
  {id:8, nombre:"CHAMARRA BORREGO NIÑOS", precio:105, stock:30},
];
let clientes = [
  {nombre:"Roger Huanca Torrez", telefono:"77710108", ciudad:"El Alto"},
  {nombre:"Juana Mamani Lima", telefono:"78755062", ciudad:"La Paz"},
  {nombre:"Tambor Torrez", telefono:"70033333", ciudad:"El Alto"},
];
let carrito = [];
let totalVentasCont = 0;

function ingresar(){
  let u = document.getElementById("usuario").value;
  let c = document.getElementById("clave").value;
  let error = document.getElementById("errorLogin");
  if(u=="" || c==""){
    error.textContent = "Falta llenar datos!!";
    return;
  }
  if((u=="GERENTE" && c=="6792205") || (u=="vendedor" && c=="123456")){
    document.getElementById("loginPantalla").style.display="none";
    document.getElementById("sistema").style.display="block";
    document.getElementById("nombreUsuario").textContent = u;
    cargarTodo();
  } else {
    error.textContent = "Usuario o contraseña incorrecto";
  }
}
function autocompletar(){
  document.getElementById("usuario").value="admin";
  document.getElementById("clave").value="123456";
}
function salir(){
  document.getElementById("sistema").style.display="none";
  document.getElementById("loginPantalla").style.display="block";
  document.getElementById("usuario").value="";
  document.getElementById("clave").value="";
}
function mostrar(id){
  document.querySelectorAll(".seccion").forEach(s=>s.style.display="none");
  document.getElementById(id).style.display="block";
}
function cargarTodo(){
  cargarProductos();
  cargarClientes();
  cargarSelect();
  actualizarResumen();
}
function actualizarResumen(){
  document.getElementById("totalProd").textContent = productos.length;
  document.getElementById("totalVentas").textContent = totalVentasCont;
  document.getElementById("totalClientes").textContent = clientes.length;
  document.getElementById("destacados").innerHTML = productos.slice(0,4).map(p=>"<li>"+p.nombre+" - "+p.precio+" Bs.</li>").join("");
}
function cargarProductos(){
  let tbody = document.getElementById("tablaProductos");
  tbody.innerHTML = "";
  productos.forEach((p,i)=>{
    tbody.innerHTML += "<tr><td>"+p.id+"</td><td>"+p.nombre+"</td><td>"+p.precio+"</td><td>"+p.stock+"</td><td><button onclick='eliminarProducto("+i+")'>Eliminar</button></td></tr>";
  });
}
function filtrarProductos(){
  let texto = document.getElementById("buscarProd").value.toLowerCase();
  let filas = document.querySelectorAll("#tablaProductos tr");
  filas.forEach(f=>{
    f.style.display = f.textContent.toLowerCase().includes(texto) ? "" : "none";
  });
}
function agregarProducto(){
  let n = document.getElementById("nuevoNombre").value;
  let pr = parseFloat(document.getElementById("nuevoPrecio").value);
  let st = parseInt(document.getElementById("nuevoStock").value);
  if(!n || !pr || isNaN(st)){ alert("Falta llenar datos!!"); return; }
  productos.push({id: productos.length+1, nombre:n, precio:pr, stock:st});
  cargarProductos(); cargarSelect(); actualizarResumen();
  document.getElementById("nuevoNombre").value=""; document.getElementById("nuevoPrecio").value=""; document.getElementById("nuevoStock").value="";
  alert("Producto agregado!!");
}
function eliminarProducto(i){ productos.splice(i,1); cargarProductos(); cargarSelect(); actualizarResumen(); }
function cargarSelect(){
  let s = document.getElementById("selectProducto");
  s.innerHTML = productos.map((p,i)=>"<option value='"+i+"'>"+p.nombre+" - "+p.precio+" Bs.</option>").join("");
}
function cargarClientes(){
  let tbody = document.getElementById("tablaClientes");
  tbody.innerHTML = clientes.map((c,i)=>"<tr><td>"+c.nombre+"</td><td>"+c.telefono+"</td><td>"+c.ciudad+"</td><td><button onclick='eliminarCliente("+i+")'>Eliminar</button></td></tr>").join("");
}
function agregarCliente(){
  let n = document.getElementById("nuevoClienteNombre").value;
  let t = document.getElementById("nuevoClienteTel").value;
  if(!n || !t){ alert("Falta llenar datos!!"); return; }
  clientes.push({nombre:n, telefono:t, ciudad:"El Alto"});
  cargarClientes(); actualizarResumen();
  document.getElementById("nuevoClienteNombre").value=""; document.getElementById("nuevoClienteTel").value="";
  alert("Cliente agregado!!");
}
function eliminarCliente(i){ clientes.splice(i,1); cargarClientes(); actualizarResumen(); }
function agregarAlCarrito(){
  let idx = parseInt(document.getElementById("selectProducto").value);
  let cant = parseInt(document.getElementById("cantidadVenta").value);
  let p = productos[idx];
  if(cant > p.stock){ alert("No hay suficiente stock!!"); return; }
  carrito.push({nombre:p.nombre, cantidad:cant, precio:p.precio, idx:idx});
  mostrarCarrito();
}
function mostrarCarrito(){
  let tbody = document.getElementById("tablaCarrito");
  let total = 0;
  tbody.innerHTML = carrito.map((item,i)=>{
    let sub = item.cantidad * item.precio; total += sub;
    return "<tr><td>"+item.nombre+"</td><td>"+item.cantidad+"</td><td>"+item.precio+"</td><td>"+sub+"</td><td><button onclick='quitarCarrito("+i+")'>X</button></td></tr>";
  }).join("");
  document.getElementById("totalVenta").textContent = total;
}
function quitarCarrito(i){ carrito.splice(i,1); mostrarCarrito(); }
function finalizarVenta(){
  if(carrito.length==0){ alert("Carrito vacio!! Agrega un producto"); return; }
  let cliente = document.getElementById("clienteVenta").value;
  let total = document.getElementById("totalVenta").textContent;
  carrito.forEach(item=>{ productos[item.idx].stock -= item.cantidad; });
  totalVentasCont++;
  document.getElementById("historial").innerHTML += "<li>Venta a "+cliente+" - Total: "+total+" Bs. !!</li>";
  carrito = []; mostrarCarrito(); cargarProductos(); actualizarResumen();
  alert("Venta realizada!! Total: "+total+" Bs.");
}
