let agenda = new Map();

// Agregar contactos
agenda.set("Ana", "3001111111");
agenda.set("Pedro", "3002222222");
agenda.set("María", "3003333333");
agenda.set("Carlos", "3004444444");
agenda.set("Sofía", "3005555555");

// Obtener teléfonos
console.log("Teléfono de Ana:", agenda.get("Ana"));
console.log("Teléfono de Pedro:", agenda.get("Pedro"));

// Verificar si existe Pedro
console.log("¿Existe Pedro?", agenda.has("Pedro"));

// Eliminar un contacto
agenda.delete("Carlos");

// Recorrer la agenda
agenda.forEach((telefono, nombre) => {
    console.log(nombre + ": " + telefono);
});

// Tamaño final
console.log("Cantidad de contactos:", agenda.size);