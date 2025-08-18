const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind); // Buscamos la posición del elemento
  if (index !== -1) {
    return { exists: true, position: index }; // Si existe, devolvemos true y la posición
  } else {
    return { exists: false }; // Si no existe, devolvemos false
  }
}

// Probar la función
console.log(nameFinder(names, 'Tony'));   // { exists: true, position: 2 }
console.log(nameFinder(names, 'Wanda'));  // { exists: false }
