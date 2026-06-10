let invitados = [];

// Agregar invitados
invitados.push("Pedro");
invitados.push("Ana");
invitados.push("Carlos");
invitados.push("María");

// Agregar VIP al inicio
invitados.unshift("Sofía");

// Eliminar el invitado del índice 2
invitados.splice(2, 1);

// Verificar si Pedro está en la lista
console.log("¿Pedro está invitado?", invitados.includes("Pedro"));

// Ordenar alfabéticamente
invitados.sort();

console.log("Lista final de invitados:");
console.log(invitados);