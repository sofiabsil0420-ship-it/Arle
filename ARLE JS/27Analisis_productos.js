let productos = [
    { nombre: "Cuaderno", precio: 5000, stock: 10 },
    { nombre: "Lápiz", precio: 1000, stock: 20 },
    { nombre: "Borrador", precio: 800, stock: 0 },
    { nombre: "Marcador", precio: 3000, stock: 5 }
];

// Productos con stock mayor a 0
let disponibles = productos.filter(producto => producto.stock > 0);

// Nombres en mayúsculas
let nombresMayusculas = disponibles.map(producto =>
    producto.nombre.toUpperCase()
);

// Valor total del inventario
let valorInventario = productos.reduce(
    (total, producto) => total + (producto.precio * producto.stock),
    0
);

console.log("Productos disponibles:", disponibles);
console.log("Nombres en mayúsculas:", nombresMayusculas);
console.log("Valor total del inventario:", valorInventario);