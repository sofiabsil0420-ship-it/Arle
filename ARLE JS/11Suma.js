let suma = 0;
let multiplosDe5 = 0;

for (let i = 1; i <= 100; i++) {
    suma += i;

    if (i % 5 === 0) {
        multiplosDe5++;
    }
}

console.log("La suma de los números del 1 al 100 es: " + suma);
console.log("Cantidad de múltiplos de 5: " + multiplosDe5);