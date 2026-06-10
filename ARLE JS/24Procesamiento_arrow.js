const numeros = [12, 45, 67, 23, 89, 11, 56, 34];

// Filtrar mayores a 30
const mayores = numeros.filter(n => n > 30);

// Multiplicar por 2
const multiplicados = mayores.map(n => n * 2);

// Sumar todos los resultados
const total = multiplicados.reduce((acum, n) => acum + n, 0);

console.log("Array original:", numeros);
console.log("Mayores a 30:", mayores);
console.log("Multiplicados por 2:", multiplicados);
console.log("Suma total:", total);