let puntajes = [85, 97, 72, 90, 65, 100, 88];

// Crear copia con spread
let copiaPuntajes = [...puntajes];

// Ordenar de mayor a menor
copiaPuntajes.sort((a, b) => b - a);

// Obtener top 3
let top3 = copiaPuntajes.slice(0, 3);

// Calcular promedio
let promedio = top3.reduce((acum, num) => acum + num, 0) / top3.length;

// Imprimir resultados
console.log("Puntajes originales:", puntajes);
console.log("Puntajes ordenados:", copiaPuntajes);
console.log("Top 3:", top3);
console.log("Promedio Top 3:", promedio);