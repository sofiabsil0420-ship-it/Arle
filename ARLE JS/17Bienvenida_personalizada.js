function imprimirReloj() {
    let ahora = new Date();
    console.log(ahora.toLocaleTimeString());
}

function imprimirFraseDelDia() {
    let frases = [
        "Nunca te rindas.",
        "Cada día es una nueva oportunidad.",
        "Confía en ti mismo.",
        "El éxito es la suma de pequeños esfuerzos repetidos día tras día."
    ];
    let indice = Math.floor(Math.random() * frases.length);
    console.log("Frase del día: " + frases[indice]);
}