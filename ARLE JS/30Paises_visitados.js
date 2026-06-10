let paisesVisitados = [
    "Colombia",
    "México",
    "España",
    "México",
    "Argentina",
    "Colombia",
    "Perú",
    "Argentina"
];

// Crear Set de países únicos
let paisesUnicos = new Set(paisesVisitados);

console.log("Países únicos:", [...paisesUnicos]);
console.log("Cantidad de países distintos:", paisesUnicos.size);

// Países planeados para 2027
let planeados2027 = new Set([
    "México",
    "Chile",
    "Perú",
    "Brasil",
    "España"
]);

// Países comunes
let comunes = [...paisesUnicos].filter(
    pais => planeados2027.has(pais)
);

console.log("Países en común:", comunes);