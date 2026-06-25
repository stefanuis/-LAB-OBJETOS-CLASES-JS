const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");

// Usuarios
const usuario1 = new Usuario(
    "Juan",
    "juan@gmail.com"
);

const usuario2 = new Usuario(
    "Ana",
    "ana@gmail.com",
    "administrador"
);

const usuario3 = new UsuarioVIP(
    "Carlos",
    "carlos@gmail.com",
    "Gold"
);

// Productos
const producto1 = new Producto(
    "Mouse",
    50000,
    "Tecnología"
);

const producto2 = new Producto(
    "Silla",
    150000,
    "Muebles"
);

const producto3 = new ProductoDigital(
    "Curso JavaScript",
    80000,
    "Mensual"
);

const producto4 = new ProductoDigital(
    "Curso React",
    120000,
    "De por vida"
);

// Desactivar usuario
usuario1.desactivar();

// Descuento
const precioDescuento = producto1.aplicarDescuento(20);

console.log("=== DESCUENTO ===");
console.log(`Precio con 20% de descuento: $${precioDescuento}`);

console.log("\n=== PRODUCTOS ===");
console.log(producto1.tarjeta());
console.log(producto2.tarjeta());
console.log(producto3.tarjeta());
console.log(producto4.tarjeta());

console.log("\n=== USUARIOS ===");
console.log(usuario1.resumen());
console.log(usuario2.resumen());
console.log(usuario3.resumen());