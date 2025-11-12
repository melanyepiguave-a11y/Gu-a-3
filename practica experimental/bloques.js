// 1. Serie de Fibonacci, n=8
let n = 8;
let a = 0;
let b = 1;
let fib = a + ", " + b + ", ";
for (let i = 2; i < n; i++) {
  let c = a + b;
  fib += c + (i < n-1 ? ", " : "");
  a = b;
  b = c;
}
console.log("1. Fibonacci:", fib);

// 2. Divisores de 12
let num = 12;
let divisores = "";
for (let i = 1; i <= num; i++) {
  if (num % i === 0) {
    divisores += i + ", ";
  }
}
console.log("2. Divisores de 12:", divisores.slice(0, -2));

// 3. Suma de divisores de 12
num = 12;
let sumaDiv = 0;
for (let i = 1; i <= num; i++) {
  if (num % i === 0) {
    sumaDiv += i;
  }
}
console.log("3. Suma divisores de 12:", sumaDiv);

// 4. Verificar si 6 es número perfecto
num = 6;
sumaDiv = 0;
for (let i = 1; i < num; i++) {
  if (num % i === 0) {
    sumaDiv += i;
  }
}
if (sumaDiv === num) {
  console.log("4. 6 es número perfecto");
} else {
  console.log("4. 6 no es número perfecto");
}

// 5. Verificar si 11 es primo
num = 11;
let esPrimo = true;
for (let i = 2; i < num; i++) {
  if (num % i === 0) {
    esPrimo = false;
  }
}
if (esPrimo) {
  console.log("5. 11 es primo");
} else {
  console.log("5. 11 no es primo");
}

// 6. Invertir número 1234
num = 1234;
let invertido = 0;
while (num > 0) {
  invertido = invertido * 10 + num % 10;
  num = Math.floor(num / 10);
}
console.log("6. Número invertido:", invertido);

// 7. Contar dígitos de 9876
num = 9876;
let contador = 0;
while (num > 0) {
  num = Math.floor(num / 10);
  contador++;
}
console.log("7. Dígitos:", contador);

// 8. Factorial de 5
num = 5;
let factorial = 1;
for (let i = 1; i <= num; i++) {
  factorial *= i;
}
console.log("8. Factorial de 5:", factorial);

// 9. Sumas sucesivas 
let numero = 3;
let veces = 4;
let suma = 0;
for (let i = 0; i < veces; i++) {
  suma += numero;
}
console.log("9. Suma sucesiva 3*4:", suma);

// 10. Restas sucesivas 
num = 15;
let valor = 4;
while (num >= valor) {
  num -= valor;
}
console.log("10. Resta sucesiva:", num);


// Bloque dos 11 - 20: Ejemplos con arreglos para los mismos ejercicios
let numeros = [5, 8, 10];

// 11. Fibonacci para cada número
for (let j = 0; j < numeros.length; j++) {
  n = numeros[j];
  a = 0;
  b = 1;
  fib = a + ", " + b + ", ";
  for (let i = 2; i < n; i++) {
    let c = a + b;
    fib += c + (i < n - 1 ? ", " : "");
    a = b;
    b = c;
  }
  console.log("11. Fibonacci para", n + ":", fib);
}

// 12. Divisores de cada número
let nums = [6, 10, 15];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  divisores = "";
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      divisores += i + ", ";
    }
  }
  console.log("12. Divisores de", num + ":", divisores.slice(0, -2));
}

// 13. Suma de divisores de varios numeros
nums = [6, 12, 28];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  suma = 0;
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      suma += i;
    }
  }
  console.log("13. Suma divisores de", num + ":", suma);
}

// 14. Verificar números perfectos en una lista
nums = [6, 10, 28, 30];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  suma = 0;
  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      suma += i;
    }
  }
  if (suma === num) {
    console.log("14.", num, "es número perfecto");
  }
}

// 15. Verificar primos en una lista
nums = [5, 6, 7, 8, 11];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  esPrimo = true;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      esPrimo = false;
    }
  }
  if (esPrimo) {
    console.log("15.", num, "es primo");
  }
}

// 16. Invertir cada número 
nums = [123, 456, 780];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  invertido = 0;
  while (num > 0) {
    invertido = invertido * 10 + num % 10;
    num = Math.floor(num / 10);
  }
  console.log("16. Invertido de número:", invertido);
}

// 17. Contar dígitos de varios numeros
nums = [45, 678, 12345];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  contador = 0;
  while (num > 0) {
    num = Math.floor(num / 10);
    contador++;
  }
  console.log("17. Dígitos:", contador);
}

// 18. Factorial para cada número
nums = [3, 4, 5];
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  factorial = 1;
  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }
  console.log("18. Factorial de", num + ":", factorial);
}

// 19. Suma sucesiva en una lista
nums = [2, 3, 4];
veces = 4;
for (let j = 0; j < nums.length; j++) {
  suma = 0;
  for (let i = 0; i < veces; i++) {
    suma += nums[j];
  }
  console.log("19. Suma sucesiva de", nums[j] + "*4:", suma);
}

// 20. Resta sucesiva en una lista
nums = [15, 22, 30];
valor = 4;
for (let j = 0; j < nums.length; j++) {
  num = nums[j];
  while (num >= valor) {
    num -= valor;
  }
  console.log("20. Resta sucesiva de", nums[j] + ":", num);
}
