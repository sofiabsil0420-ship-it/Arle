let mayorEdad = true;
let cuentaActiva = true;
let administrador = false;

let puedeEntrar = (mayorEdad && cuentaActiva) || administrador;

console.log(puedeEntrar);