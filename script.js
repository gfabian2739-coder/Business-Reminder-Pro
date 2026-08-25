/*==================================================
BUSINESS REMINDER PRO
SCRIPT.JS
==================================================*/

/*==================================================
VARIABLES
==================================================*/

let usuario = JSON.parse(localStorage.getItem("usuario")) || null;

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

let reuniones = JSON.parse(localStorage.getItem("reuniones")) || [];

let recordatorios = JSON.parse(localStorage.getItem("recordatorios")) || [];

let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

let modoOscuro = JSON.parse(localStorage.getItem("modoOscuro")) || false;

/*==================================================
INICIO
==================================================*/

window.onload=function(){

if(modoOscuro){

document.body.classList.add("dark");

}

if(usuario!=null){

document.getElementById("saludo").innerHTML=

"Bienvenido, "+usuario.nombre+" "+usuario.apellido;

}

actualizarDashboard();

mostrarClientes();

mostrarReuniones();

mostrarRecordatorios();

mostrarVentas();

}

/*==================================================
OCULTAR TODAS LAS PANTALLAS
==================================================*/

function ocultarPantallas(){

document.querySelectorAll(".pantalla").forEach(function(p){

p.classList.remove("activa");

});

}

/*==================================================
ABRIR PANTALLAS
==================================================*/

function abrirBienvenida(){

ocultarPantallas();

document.getElementById("bienvenida").classList.add("activa");

}

function abrirRegistro(){

ocultarPantallas();

document.getElementById("registro").classList.add("activa");

}

function abrirLogin(){

ocultarPantallas();

document.getElementById("login").classList.add("activa");

}

function abrirDashboard(){

ocultarPantallas();

document.getElementById("dashboard").classList.add("activa");

}

function abrirClientes(){

ocultarPantallas();

document.getElementById("clientes").classList.add("activa");

}

function abrirAgenda(){

ocultarPantallas();

document.getElementById("agenda").classList.add("activa");

}

function abrirRecordatorios(){

ocultarPantallas();

document.getElementById("recordatorios").classList.add("activa");

}

function abrirVentas(){

ocultarPantallas();

document.getElementById("ventas").classList.add("activa");

}

function abrirPerfil(){

ocultarPantallas();

document.getElementById("perfil").classList.add("activa");

}

function abrirConfiguracion(){

ocultarPantallas();

document.getElementById("configuracion").classList.add("activa");

}

function abrirReportes(){

ocultarPantallas();

document.getElementById("reportes").classList.add("activa");

}

/*==================================================
CREAR CUENTA
==================================================*/

function crearCuenta(){

let nombre=document.getElementById("nombre").value;

let apellido=document.getElementById("apellido").value;

let empresa=document.getElementById("empresa").value;

let cargo=document.getElementById("cargo").value;

let telefono=document.getElementById("telefono").value;

let correo=document.getElementById("correo").value;

let password=document.getElementById("password").value;

let confirmar=document.getElementById("confirmar").value;

if(

nombre=="" ||

apellido=="" ||

empresa=="" ||

correo=="" ||

password==""

){

alert("Complete todos los campos.");

return;

}

if(password!=confirmar){

alert("Las contraseñas no coinciden.");

return;

}

usuario={

nombre,

apellido,

empresa,

cargo,

telefono,

correo,

password

};

localStorage.setItem("usuario",JSON.stringify(usuario));

alert("Cuenta creada correctamente.");

abrirLogin();

}

/*==================================================
INICIAR SESIÓN
==================================================*/

function login(){

let correo=document.getElementById("correoLogin").value;

let password=document.getElementById("passwordLogin").value;

if(usuario==null){

alert("Primero debes crear una cuenta.");

return;

}

if(

correo!=usuario.correo ||

password!=usuario.password

){

alert("Correo o contraseña incorrectos.");

return;

}

document.getElementById("saludo").innerHTML=

"Bienvenido, "+usuario.nombre+" "+usuario.apellido;

abrirDashboard();

}
/*==================================================
CLIENTES
==================================================*/

function guardarCliente(){

let nombre=document.getElementById("nombreCliente").value;

let empresa=document.getElementById("empresaCliente").value;

let telefono=document.getElementById("telefonoCliente").value;

let correo=document.getElementById("correoCliente").value;

if(nombre==""){

alert("Ingrese el nombre del cliente.");

return;

}

let cliente={

id:Date.now(),

nombre:nombre,

empresa:empresa,

telefono:telefono,

correo:correo

};

clientes.push(cliente);

localStorage.setItem("clientes",JSON.stringify(clientes));

document.getElementById("nombreCliente").value="";

document.getElementById("empresaCliente").value="";

document.getElementById("telefonoCliente").value="";

document.getElementById("correoCliente").value="";

mostrarClientes();

actualizarDashboard();

alert("Cliente guardado correctamente.");

}

/*==================================================
MOSTRAR CLIENTES
==================================================*/

function mostrarClientes(){

let lista=document.getElementById("listaClientes");

lista.innerHTML="";

clientes.forEach(function(cliente){

lista.innerHTML+=`

<div class="item">

<h3>${cliente.nombre}</h3>

<p><b>Empresa:</b> ${cliente.empresa}</p>

<p><b>Teléfono:</b> ${cliente.telefono}</p>

<p><b>Correo:</b> ${cliente.correo}</p>

<div class="acciones">

<button onclick="editarCliente(${cliente.id})">

Editar

</button>

<button onclick="eliminarCliente(${cliente.id})">

Eliminar

</button>

</div>

</div>

`;

});

}

/*==================================================
ELIMINAR CLIENTE
==================================================*/

function eliminarCliente(id){

if(!confirm("¿Desea eliminar este cliente?")){

return;

}

clientes=clientes.filter(function(cliente){

return cliente.id!=id;

});

localStorage.setItem("clientes",JSON.stringify(clientes));

mostrarClientes();

actualizarDashboard();

}

/*==================================================
EDITAR CLIENTE
==================================================*/

function editarCliente(id){

let cliente=clientes.find(function(c){

return c.id==id;

});

if(!cliente){

return;

}

let nuevoNombre=prompt("Nombre",cliente.nombre);

if(nuevoNombre===null){

return;

}

let nuevaEmpresa=prompt("Empresa",cliente.empresa);

if(nuevaEmpresa===null){

return;

}

let nuevoTelefono=prompt("Teléfono",cliente.telefono);

if(nuevoTelefono===null){

return;

}

let nuevoCorreo=prompt("Correo",cliente.correo);

if(nuevoCorreo===null){

return;

}

cliente.nombre=nuevoNombre;

cliente.empresa=nuevaEmpresa;

cliente.telefono=nuevoTelefono;

cliente.correo=nuevoCorreo;

localStorage.setItem("clientes",JSON.stringify(clientes));

mostrarClientes();

}

/*==================================================
ACTUALIZAR DASHBOARD
==================================================*/

function actualizarDashboard(){

let totalVentas=0;

ventas.forEach(function(v){

totalVentas+=Number(v.monto);

});

document.getElementById("totalClientes").innerHTML=clientes.length;

document.getElementById("totalReuniones").innerHTML=reuniones.length;

document.getElementById("totalRecordatorios").innerHTML=recordatorios.length;

document.getElementById("totalVentas").innerHTML="S/. "+totalVentas;

}
/*==================================================
REUNIONES
==================================================*/

function guardarReunion(){

let titulo=document.getElementById("tituloReunion").value;

let fecha=document.getElementById("fechaReunion").value;

let hora=document.getElementById("horaReunion").value;

let descripcion=document.getElementById("descripcionReunion").value;

if(titulo=="" || fecha=="" || hora==""){

alert("Complete todos los campos.");

return;

}

let reunion={

id:Date.now(),

titulo:titulo,

fecha:fecha,

hora:hora,

descripcion:descripcion

};

reuniones.push(reunion);

localStorage.setItem("reuniones",JSON.stringify(reuniones));

document.getElementById("tituloReunion").value="";

document.getElementById("fechaReunion").value="";

document.getElementById("horaReunion").value="";

document.getElementById("descripcionReunion").value="";

mostrarReuniones();

actualizarDashboard();

alert("Reunión guardada correctamente.");

}

/*==================================================
MOSTRAR REUNIONES
==================================================*/

function mostrarReuniones(){

let lista=document.getElementById("listaReuniones");

lista.innerHTML="";

reuniones.forEach(function(reunion){

lista.innerHTML+=`

<div class="item">

<h3>${reunion.titulo}</h3>

<p><b>Fecha:</b> ${reunion.fecha}</p>

<p><b>Hora:</b> ${reunion.hora}</p>

<p><b>Descripción:</b> ${reunion.descripcion}</p>

<div class="acciones">

<button onclick="editarReunion(${reunion.id})">

Editar

</button>

<button onclick="eliminarReunion(${reunion.id})">

Eliminar

</button>

</div>

</div>

`;

});

}

/*==================================================
EDITAR REUNIÓN
==================================================*/

function editarReunion(id){

let reunion=reuniones.find(function(r){

return r.id==id;

});

if(!reunion){

return;

}

let titulo=prompt("Título",reunion.titulo);

if(titulo===null){

return;

}

let fecha=prompt("Fecha",reunion.fecha);

if(fecha===null){

return;

}

let hora=prompt("Hora",reunion.hora);

if(hora===null){

return;

}

let descripcion=prompt("Descripción",reunion.descripcion);

if(descripcion===null){

return;

}

reunion.titulo=titulo;

reunion.fecha=fecha;

reunion.hora=hora;

reunion.descripcion=descripcion;

localStorage.setItem("reuniones",JSON.stringify(reuniones));

mostrarReuniones();

}

/*==================================================
ELIMINAR REUNIÓN
==================================================*/

function eliminarReunion(id){

if(!confirm("¿Eliminar esta reunión?")){

return;

}

reuniones=reuniones.filter(function(r){

return r.id!=id;

});

localStorage.setItem("reuniones",JSON.stringify(reuniones));

mostrarReuniones();

actualizarDashboard();

}

/*==================================================
BUSCAR PRÓXIMA REUNIÓN
==================================================*/

function obtenerProximaReunion(){

if(reuniones.length==0){

return null;

}

let ordenadas=[...reuniones].sort(function(a,b){

return new Date(a.fecha+" "+a.hora)-new Date(b.fecha+" "+b.hora);

});

return ordenadas[0];

}
/*==================================================
RECORDATORIOS
==================================================*/

function guardarRecordatorio(){

let titulo=document.getElementById("tituloRecordatorio").value;

let descripcion=document.getElementById("descripcionRecordatorio").value;

let fecha=document.getElementById("fechaRecordatorio").value;

let prioridad=document.getElementById("prioridadRecordatorio").value;

if(titulo=="" || fecha==""){

alert("Complete los campos obligatorios.");

return;

}

let recordatorio={

id:Date.now(),

titulo:titulo,

descripcion:descripcion,

fecha:fecha,

prioridad:prioridad,

completado:false

};

recordatorios.push(recordatorio);

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

document.getElementById("tituloRecordatorio").value="";

document.getElementById("descripcionRecordatorio").value="";

document.getElementById("fechaRecordatorio").value="";

document.getElementById("prioridadRecordatorio").value="Alta";

mostrarRecordatorios();

actualizarDashboard();

alert("Recordatorio guardado correctamente.");

}

/*==================================================
MOSTRAR RECORDATORIOS
==================================================*/

function mostrarRecordatorios(){

let lista=document.getElementById("listaRecordatorios");

lista.innerHTML="";

recordatorios.forEach(function(recordatorio){

let color="#22c55e";

if(recordatorio.prioridad=="Alta"){

color="#ef4444";

}else if(recordatorio.prioridad=="Media"){

color="#f59e0b";

}

lista.innerHTML+=`

<div class="item" style="border-left:6px solid ${color};">

<h3>${recordatorio.titulo}</h3>

<p><b>Descripción:</b> ${recordatorio.descripcion}</p>

<p><b>Fecha:</b> ${recordatorio.fecha}</p>

<p><b>Prioridad:</b> ${recordatorio.prioridad}</p>

<p><b>Estado:</b> ${recordatorio.completado ? "✅ Completado" : "⏳ Pendiente"}</p>

<div class="acciones">

<button onclick="completarRecordatorio(${recordatorio.id})">

Completar

</button>

<button onclick="editarRecordatorio(${recordatorio.id})">

Editar

</button>

<button onclick="eliminarRecordatorio(${recordatorio.id})">

Eliminar

</button>

</div>

</div>

`;

});

}

/*==================================================
COMPLETAR RECORDATORIO
==================================================*/

function completarRecordatorio(id){

let recordatorio=recordatorios.find(function(r){

return r.id==id;

});

if(!recordatorio){

return;

}

recordatorio.completado=true;

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

mostrarRecordatorios();

}

/*==================================================
EDITAR RECORDATORIO
==================================================*/

function editarRecordatorio(id){

let recordatorio=recordatorios.find(function(r){

return r.id==id;

});

if(!recordatorio){

return;

}

let titulo=prompt("Título",recordatorio.titulo);

if(titulo===null){

return;

}

let descripcion=prompt("Descripción",recordatorio.descripcion);

if(descripcion===null){

return;

}

let fecha=prompt("Fecha",recordatorio.fecha);

if(fecha===null){

return;

}

let prioridad=prompt("Prioridad (Alta, Media o Baja)",recordatorio.prioridad);

if(prioridad===null){

return;

}

recordatorio.titulo=titulo;

recordatorio.descripcion=descripcion;

recordatorio.fecha=fecha;

recordatorio.prioridad=prioridad;

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

mostrarRecordatorios();

}

/*==================================================
ELIMINAR RECORDATORIO
==================================================*/

function eliminarRecordatorio(id){

if(!confirm("¿Eliminar este recordatorio?")){

return;

}

recordatorios=recordatorios.filter(function(r){

return r.id!=id;

});

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

mostrarRecordatorios();

actualizarDashboard();

}

/*==================================================
VERIFICAR RECORDATORIOS VENCIDOS
==================================================*/

function verificarRecordatorios(){

let hoy=new Date().toISOString().split("T")[0];

recordatorios.forEach(function(recordatorio){

if(recordatorio.fecha<=hoy && !recordatorio.completado){

console.log("Recordatorio pendiente:",recordatorio.titulo);

}

});

}

setInterval(verificarRecordatorios,60000);
/*==================================================
VENTAS
==================================================*/

function guardarVenta(){

let cliente=document.getElementById("clienteVenta").value;

let producto=document.getElementById("productoVenta").value;

let monto=document.getElementById("montoVenta").value;

let fecha=document.getElementById("fechaVenta").value;

if(cliente=="" || producto=="" || monto=="" || fecha==""){

alert("Complete todos los campos.");

return;

}

let venta={

id:Date.now(),

cliente:cliente,

producto:producto,

monto:Number(monto),

fecha:fecha

};

ventas.push(venta);

localStorage.setItem("ventas",JSON.stringify(ventas));

document.getElementById("clienteVenta").value="";

document.getElementById("productoVenta").value="";

document.getElementById("montoVenta").value="";

document.getElementById("fechaVenta").value="";

mostrarVentas();

actualizarDashboard();

alert("Venta registrada correctamente.");

}

/*==================================================
MOSTRAR VENTAS
==================================================*/

function mostrarVentas(){

let lista=document.getElementById("listaVentas");

lista.innerHTML="";

let total=0;

ventas.forEach(function(venta){

total+=Number(venta.monto);

lista.innerHTML+=`

<div class="item">

<h3>${venta.producto}</h3>

<p><b>Cliente:</b> ${venta.cliente}</p>

<p><b>Monto:</b> S/. ${venta.monto.toFixed(2)}</p>

<p><b>Fecha:</b> ${venta.fecha}</p>

<div class="acciones">

<button onclick="editarVenta(${venta.id})">

Editar

</button>

<button onclick="eliminarVenta(${venta.id})">

Eliminar

</button>

</div>

</div>

`;

});

lista.innerHTML+=`

<div class="item">

<h2>Total vendido</h2>

<h3 style="color:green;">

S/. ${total.toFixed(2)}

</h3>

</div>

`;

}

/*==================================================
EDITAR VENTA
==================================================*/

function editarVenta(id){

let venta=ventas.find(function(v){

return v.id==id;

});

if(!venta){

return;

}

let cliente=prompt("Cliente",venta.cliente);

if(cliente===null){

return;

}

let producto=prompt("Producto",venta.producto);

if(producto===null){

return;

}

let monto=prompt("Monto",venta.monto);

if(monto===null){

return;

}

let fecha=prompt("Fecha",venta.fecha);

if(fecha===null){

return;

}

venta.cliente=cliente;

venta.producto=producto;

venta.monto=Number(monto);

venta.fecha=fecha;

localStorage.setItem("ventas",JSON.stringify(ventas));

mostrarVentas();

actualizarDashboard();

}

/*==================================================
ELIMINAR VENTA
==================================================*/

function eliminarVenta(id){

if(!confirm("¿Eliminar esta venta?")){

return;

}

ventas=ventas.filter(function(v){

return v.id!=id;

});

localStorage.setItem("ventas",JSON.stringify(ventas));

mostrarVentas();

actualizarDashboard();

}

/*==================================================
TOTAL DE VENTAS
==================================================*/

function obtenerTotalVentas(){

let total=0;

ventas.forEach(function(v){

total+=Number(v.monto);

});

return total;

}

/*==================================================
VENTAS DEL MES
==================================================*/

function ventasDelMes(){

let hoy=new Date();

let mes=hoy.getMonth()+1;

let año=hoy.getFullYear();

return ventas.filter(function(v){

let fecha=new Date(v.fecha);

return fecha.getMonth()+1==mes &&

fecha.getFullYear()==año;

});

}

/*==================================================
ACTUALIZAR DASHBOARD
==================================================*/

function actualizarDashboard(){

document.getElementById("totalClientes").innerHTML=clientes.length;

document.getElementById("totalReuniones").innerHTML=reuniones.length;

document.getElementById("totalRecordatorios").innerHTML=recordatorios.length;

document.getElementById("totalVentas").innerHTML=

"S/. "+obtenerTotalVentas().toFixed(2);

}
/*==================================================
MODO OSCURO
==================================================*/

function cambiarModoOscuro(){

document.body.classList.toggle("dark");

modoOscuro=document.body.classList.contains("dark");

localStorage.setItem("modoOscuro",JSON.stringify(modoOscuro));

}

/*==================================================
GUARDAR PERFIL
==================================================*/

function guardarPerfil(){

if(usuario==null){

return;

}

usuario.nombre=document.getElementById("perfilNombre").value;

usuario.apellido=document.getElementById("perfilApellido").value;

usuario.empresa=document.getElementById("perfilEmpresa").value;

usuario.cargo=document.getElementById("perfilCargo").value;

usuario.telefono=document.getElementById("perfilTelefono").value;

usuario.correo=document.getElementById("perfilCorreo").value;

localStorage.setItem("usuario",JSON.stringify(usuario));

document.getElementById("saludo").innerHTML=

"Bienvenido, "+usuario.nombre+" "+usuario.apellido;

alert("Perfil actualizado correctamente.");

}

/*==================================================
CARGAR PERFIL
==================================================*/

function cargarPerfil(){

if(usuario==null){

return;

}

document.getElementById("perfilNombre").value=usuario.nombre;

document.getElementById("perfilApellido").value=usuario.apellido;

document.getElementById("perfilEmpresa").value=usuario.empresa;

document.getElementById("perfilCargo").value=usuario.cargo;

document.getElementById("perfilTelefono").value=usuario.telefono;

document.getElementById("perfilCorreo").value=usuario.correo;

}

/*==================================================
FOTO DE PERFIL
==================================================*/

document.getElementById("subirFoto").addEventListener("change",function(e){

let archivo=e.target.files[0];

if(!archivo){

return;

}

let lector=new FileReader();

lector.onload=function(evento){

document.getElementById("fotoPerfil").src=evento.target.result;

localStorage.setItem("fotoPerfil",evento.target.result);

}

lector.readAsDataURL(archivo);

});

function cargarFotoPerfil(){

let foto=localStorage.getItem("fotoPerfil");

if(foto){

document.getElementById("fotoPerfil").src=foto;

}

}

/*==================================================
EXPORTAR DATOS
==================================================*/

function exportarDatos(){

let datos={

usuario,

clientes,

reuniones,

recordatorios,

ventas

};

let contenido=JSON.stringify(datos,null,2);

let blob=new Blob([contenido],{type:"application/json"});

let enlace=document.createElement("a");

enlace.href=URL.createObjectURL(blob);

enlace.download="BusinessReminderPro.json";

enlace.click();

}

/*==================================================
IMPORTAR DATOS
==================================================*/

function importarDatos(){

alert("La importación de archivos se agregará en la siguiente versión.");

}

/*==================================================
CERRAR SESIÓN
==================================================*/

function cerrarSesion(){

if(confirm("¿Desea cerrar sesión?")){

abrirBienvenida();

}

}

/*==================================================
ACTUALIZAR AL INICIAR
==================================================*/

window.onload=function(){

if(modoOscuro){

document.body.classList.add("dark");

}

if(usuario){

document.getElementById("saludo").innerHTML=

"Bienvenido, "+usuario.nombre+" "+usuario.apellido;

}

cargarPerfil();

cargarFotoPerfil();

mostrarClientes();

mostrarReuniones();

mostrarRecordatorios();

mostrarVentas();

actualizarDashboard();

}
/*==================================================
BUSCADOR GLOBAL
==================================================*/

function buscarGlobal(){

let texto=prompt("¿Qué desea buscar?");

if(texto==null || texto.trim()==""){

return;

}

texto=texto.toLowerCase();

let resultados=[];

/* Clientes */

clientes.forEach(function(c){

if(

c.nombre.toLowerCase().includes(texto) ||

c.empresa.toLowerCase().includes(texto) ||

c.correo.toLowerCase().includes(texto)

){

resultados.push("👤 Cliente: "+c.nombre);

}

});

/* Reuniones */

reuniones.forEach(function(r){

if(

r.titulo.toLowerCase().includes(texto) ||

r.descripcion.toLowerCase().includes(texto)

){

resultados.push("📅 Reunión: "+r.titulo);

}

});

/* Recordatorios */

recordatorios.forEach(function(r){

if(

r.titulo.toLowerCase().includes(texto) ||

r.descripcion.toLowerCase().includes(texto)

){

resultados.push("🔔 Recordatorio: "+r.titulo);

}

});

/* Ventas */

ventas.forEach(function(v){

if(

v.cliente.toLowerCase().includes(texto) ||

v.producto.toLowerCase().includes(texto)

){

resultados.push("💰 Venta: "+v.producto);

}

});

if(resultados.length==0){

alert("No se encontraron resultados.");

return;

}

alert(resultados.join("\n"));

}

/*==================================================
NOTIFICACIONES
==================================================*/

function solicitarPermisoNotificaciones(){

if("Notification" in window){

Notification.requestPermission();

}

}

function mostrarNotificacion(titulo,mensaje){

if(

"Notification" in window &&

Notification.permission==="granted"

){

new Notification(titulo,{

body:mensaje,

icon:"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"

});

}

}

/*==================================================
REVISAR RECORDATORIOS
==================================================*/

function revisarRecordatorios(){

let hoy=new Date();

recordatorios.forEach(function(r){

if(r.completado){

return;

}

let fecha=new Date(r.fecha);

let diferencia=fecha-hoy;

let dias=Math.ceil(diferencia/(1000*60*60*24));

if(dias==0){

mostrarNotificacion(

"Recordatorio",

"Hoy vence: "+r.titulo

);

}

});

}

setInterval(revisarRecordatorios,60000);

/*==================================================
INDICADORES
==================================================*/

function indicadorClientes(){

return clientes.length;

}

function indicadorVentas(){

return obtenerTotalVentas();

}

function indicadorReuniones(){

return reuniones.length;

}

function indicadorRecordatorios(){

return recordatorios.filter(function(r){

return !r.completado;

}).length;

}

/*==================================================
RESUMEN GENERAL
==================================================*/

function mostrarResumen(){

let mensaje="";

mensaje+="Clientes: "+indicadorClientes()+"\n";

mensaje+="Reuniones: "+indicadorReuniones()+"\n";

mensaje+="Recordatorios pendientes: "+indicadorRecordatorios()+"\n";

mensaje+="Ventas: S/. "+indicadorVentas().toFixed(2);

alert(mensaje);

}

/*==================================================
AUTOGUARDADO
==================================================*/

setInterval(function(){

localStorage.setItem("clientes",JSON.stringify(clientes));

localStorage.setItem("reuniones",JSON.stringify(reuniones));

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

localStorage.setItem("ventas",JSON.stringify(ventas));

},30000);

/*==================================================
INICIALIZACIÓN
==================================================*/

solicitarPermisoNotificaciones();

console.log("Business Reminder Pro iniciado correctamente.");