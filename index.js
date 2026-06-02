import * as producto from './producto.js'
import * as usuario from './usuario.js'


const cliente = new usuario.Usuario("Juan", "juanito@gmail.com");
const clienteAdmin = new usuario.Usuario("David", "david@gmail.com", "Admin");
const clienteVIP = new usuario.UsuarioVIP("Angie", "angie@gmail.com", "Platinum");

const productoFisico1 = new producto.Producto("Tablet", 2000000, "Tecnología");
const productoFisico2 = new producto.Producto("Mesa", 500000, "Hogar");
const productoDigital1 = new producto.ProductoDigital("Libro Digital", 50000, "De por vida")
const productoDigital2 = new producto.ProductoDigital("Licencia Windows", 200000, "Anual");



// Desactivando a un cliente 
console.log(cliente.desactivar());
console.log(cliente.resumen());

// Aplicando un descuento a un producto
console.log(productoFisico1.aplicarDescuento(20));
console.log(productoFisico1.tarjeta());



console.log(productoFisico2.tarjeta());
console.log(productoDigital1.tarjeta());
console.log(productoDigital2.tarjeta());

