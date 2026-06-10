let opciones = [1, 2, 3, 0];
let i = 0;
let opcion;

do {
    opcion = opciones[i];

    switch (opcion) {
        case 1:
            console.log("Opción 1: Sumar");
            break;

        case 2:
            console.log("Opción 2: Restar");
            break;

        case 3:
            console.log("Opción 3: Multiplicar");
            break;

        case 0:
            console.log("Saliendo del programa...");
            break;

        default:
            console.log("Opción inválida");
    }

    i++;

} while (opcion !== 0);