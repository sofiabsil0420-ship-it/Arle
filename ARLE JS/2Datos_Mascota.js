// Variables de la mascota
let nombre = "Morgan";
let especie = "Perro";
let edad = 3;
let vacunada = true;
let dueño = null;

// Mensaje usando template literal
let mensaje = `Mi mascota ${nombre} es un ${especie} de ${edad} años. Vacunada: ${vacunada ? "sí" : "no"}. Dueño: ${dueño ? dueño : "aún no registrado"}.`;

console.log(mensaje);