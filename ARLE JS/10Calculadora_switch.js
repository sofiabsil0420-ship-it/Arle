let num1 = 10;
let num2 = 5;
let operador = "+";
let resultado;

switch (operador) {
    case "+":
        resultado = num1 + num2;
        break;

    case "-":
        resultado = num1 - num2;
        break;

    case "*":
        resultado = num1 * num2;
        break;

    case "/":
        if (num2 === 0) {
            console.log("Error: no se puede dividir entre cero.");
        } else {
            resultado = num1 / num2;
        }
        break;

    default:
        console.log("Operador inválido");
}

if (resultado !== undefined) {
    console.log(`${num1} ${operador} ${num2} = ${resultado}`);
}