//2.1

const jedi = { nombre: "Luke Skywalker", edad: 19 };

// Tu código para cambiar la edad aquí...
jedi.edad = 25;

// Mostrar resultado en consola
console.log("Nombre:", jedi.nombre);
console.log("Edad actualizada:", jedi.edad);

//2.2

// Crear variables
let nombre = "Leia";
let apellido = "Organa";
let edad = 20;

// Concatenación para mostrar el mensaje
let mensaje = "Soy " + nombre + " " + apellido + ", tengo " + edad + " años y soy una princesa de Alderaan.";

console.log(mensaje);

//2.3

const sable1 = { nombre: "Shoto de Yoda", precio: 1500 };
const sable2 = { nombre: "Sable de Darth Vader", precio: 2000 };

// Tu código para calcular el precio total aquí...
let precioTotal = sable1.precio + sable2.precio;

// Mostrar resultado en consola
console.log("El precio total de los sables de luz es: " + precioTotal + " créditos galácticos.");

//2.4

let precioBaseGlobal = 10000;

// Cambia el precio base en esta linea modificando la variable
precioBaseGlobal = 25000;

const nave1 = { nombre: "Ala-X", precioBase: 50000, precioFinal: 60000 };
const nave2 = { nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000 };

// Tu código para actualizar el precio final de cada nave aquí...
nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;

// Mostrar resultados
console.log("Nave:", nave1.nombre, "- Precio Final:", nave1.precioFinal, "créditos");
console.log("Nave:", nave2.nombre, "- Precio Final:", nave2.precioFinal, "créditos");
