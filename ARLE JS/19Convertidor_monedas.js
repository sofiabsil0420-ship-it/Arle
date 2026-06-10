function pesosADolares(pesos, tasa = 4100) {
    return (pesos / tasa).toFixed(2);
}

console.log("100000 pesos = $" + pesosADolares(100000) + " USD");
console.log("250000 pesos = $" + pesosADolares(250000) + " USD");
console.log("500000 pesos = $" + pesosADolares(500000, 4000) + " USD");