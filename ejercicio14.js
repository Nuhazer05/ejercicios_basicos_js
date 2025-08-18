const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];

function repeatCounter(list) {
  const counter = {};

  for (let i = 0; i < list.length; i++) {
    const word = list[i];
    if (counter[word]) {
      counter[word] += 1; // Si ya existe, incrementamos
    } else {
      counter[word] = 1; // Si no existe, iniciamos en 1
    }
  }

  return counter;
}

// Probar la función
console.log(repeatCounter(words));
