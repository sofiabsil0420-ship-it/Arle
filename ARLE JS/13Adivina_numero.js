let numeroSecreto = 25;
let intentosUsuario = [10, 15, 20, 25];

let i = 0;
let intentos = 0;

while (intentosUsuario[i] !== numeroSecreto) {
    intentos++;
    i++;
}

intentos++; // Contar el intento correcto

console.log("¡Número acertado!");
console.log("Intentos realizados: " + intentos);