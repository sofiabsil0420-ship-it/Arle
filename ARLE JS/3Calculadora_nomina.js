let salario = 2000000;
let quincena = salario / 2;

let salud = quincena * 0.04;
let pension = quincena * 0.04;

let neto = quincena;

neto -= salud;
neto -= pension;
neto -= 100000;

console.log("Quincena:", quincena);
console.log("Salud:", salud);
console.log("Pensión:", pension);
console.log("Neto:", neto);