const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0; // para recorrer el array de frutas sin repetir

for (let i = 0; i < foodSchedule.length; i++) {
  if (!foodSchedule[i].isVegan) {
    // Reemplazamos el nombre por la fruta actual
    foodSchedule[i].name = fruits[fruitIndex];
    // Aumentamos el índice de frutas para la siguiente no vegana
    fruitIndex++;
    // Evitamos usar más frutas de las disponibles
    if (fruitIndex >= fruits.length) {
      fruitIndex = 0;
    }
  }
}

console.log(foodSchedule);
