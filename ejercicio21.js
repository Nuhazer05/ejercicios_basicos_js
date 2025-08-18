const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

// Inicializamos los textos
let menores = "Usuarios menores de edad: ";
let mayores = "Usuarios mayores de edad: ";

// Recorremos el array de usuarios
for (const user of users) {
    if (user.years < 18) {
        menores += user.name + " ";
    } else {
        mayores += user.name + " ";
    }
}

// Mostramos los resultados
console.log(menores.trim());
console.log(mayores.trim());
