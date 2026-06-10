// Declaración de variables
let titulo = "Cien años de soledad";
let autor = "Gabriel García Márquez";
let añoPublicacion = 1967;
let paginas = 471;
let disponible = true;

// Imprimir cada variable con su tipo
console.log(titulo, "-", typeof titulo);
console.log(autor, "-", typeof autor);
console.log(añoPublicacion, "-", typeof añoPublicacion);
console.log(paginas, "-", typeof paginas);
console.log(disponible, "-", typeof disponible);

// Template literal con toda la información
let informacionLibro = `El libro "${titulo}" fue escrito por ${autor}, publicado en ${añoPublicacion}, tiene ${paginas} páginas y su disponibilidad es: ${disponible}.`;

console.log(informacionLibro);