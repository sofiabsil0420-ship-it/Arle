let contraseñas = ["hola", "123", "abc12345", "ContraseñaFuerte2026"];

let i = 0;
let descartadas = 0;

while (contraseñas[i].length < 8) {
    descartadas++;
    i++;
}

console.log("Contraseña válida: " + contraseñas[i]);
console.log("Contraseñas descartadas: " + descartadas);