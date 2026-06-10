let estudiantes = [
    { nombre: "Ana", nota: 4.5 },
    { nombre: "Pedro", nota: 2.8 },
    { nombre: "María", nota: 3.9 },
    { nombre: "Carlos", nota: 4.8 }
];

// Estudiante con la nota más alta
let mejorEstudiante = estudiantes.reduce((mejor, estudiante) =>
    estudiante.nota > mejor.nota ? estudiante : mejor
);

// Promedio del curso
let promedio = estudiantes.reduce(
    (suma, estudiante) => suma + estudiante.nota,
    0
) / estudiantes.length;

// Aprobados
let aprobados = estudiantes.filter(
    estudiante => estudiante.nota >= 3.0
);

// ¿Alguno reprobó?
let algunoReprobo = estudiantes.some(
    estudiante => estudiante.nota < 3.0
);

// ¿Todos aprobaron?
let todosAprobaron = estudiantes.every(
    estudiante => estudiante.nota >= 3.0
);

console.log("Mejor estudiante:", mejorEstudiante);
console.log("Promedio del curso:", promedio.toFixed(2));
console.log("Aprobados:", aprobados);
console.log("¿Alguno reprobó?", algunoReprobo);
console.log("¿Todos aprobaron?", todosAprobaron);