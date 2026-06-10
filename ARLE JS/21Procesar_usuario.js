let nombre = " pEDRO peRez ";

// Quitar espacios al inicio y al final
nombre = nombre.trim();

// Separar las palabras
let palabras = nombre.split(" ");

// Capitalizar cada palabra
for (let i = 0; i < palabras.length; i++) {
    palabras[i] =
        palabras[i].charAt(0).toUpperCase() +
        palabras[i].slice(1).toLowerCase();
}

// Unir nuevamente las palabras
let nombreFormateado = palabras.join(" ");

console.log(nombreFormateado);