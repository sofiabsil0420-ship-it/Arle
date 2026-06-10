function contarVocales(texto) {
    texto = texto.toLowerCase();
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];

        if (
            letra === "a" ||
            letra === "e" ||
            letra === "i" ||
            letra === "o" ||
            letra === "u"
        ) {
            contador++;
        }
    }

    return contador;
}

console.log(contarVocales("Hola Mundo"));
console.log(contarVocales("JavaScript"));
console.log(contarVocales("Programacion Web"));