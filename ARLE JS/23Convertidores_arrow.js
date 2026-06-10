const celsiusAFahrenheit = c => c * 9 / 5 + 32;
const kilometrosAMillas = km => km * 0.621;
const kilogramosALibras = kg => kg * 2.205;

console.log("25°C = " + celsiusAFahrenheit(25).toFixed(2) + "°F");
console.log("10 km = " + kilometrosAMillas(10).toFixed(2) + " millas");
console.log("70 kg = " + kilogramosALibras(70).toFixed(2) + " libras");