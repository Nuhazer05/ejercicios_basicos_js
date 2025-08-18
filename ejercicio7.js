function greaterNumber(numberOne, numberTwo) {
  if (numberOne > numberTwo) {
    console.log("El número mayor es:", numberOne);
  } else if (numberTwo > numberOne) {
    console.log("El número mayor es:", numberTwo);
  } else {
    console.log("Ambos números son iguales:", numberOne);
  }
}

// Ejemplos de uso
greaterNumber(10, 20); // Debe mostrar 20
greaterNumber(50, 25); // Debe mostrar 50
greaterNumber(30, 30); // Debe mostrar que son iguales
