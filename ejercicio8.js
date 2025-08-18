const avengers = ['Hulk', 'Thor', 'Iron Man', 'Captain A.', 'Spiderman', 'Captain M.'];

function findLongestWord(stringList) {
  if (stringList.length === 0) return null; // Por si el array está vacío

  let longestWord = stringList[0]; // Inicializamos con el primer elemento

  for (let i = 1; i < stringList.length; i++) {
    if (stringList[i].length > longestWord.length) {
      longestWord = stringList[i];
    }
  }

  return longestWord;
}

// Probar la función
console.log("La palabra más larga es:", findLongestWord(avengers));
