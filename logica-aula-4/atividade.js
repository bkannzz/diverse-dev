// 1. Primo
function ehPrimo(numero) {
  if (!Number.isSafeInteger(numero) || numero < 2) {
    return false;
  }

  // Testa os divisores só até a raiz quadrada.
  for (let divisor = 2; divisor * divisor <= numero; divisor++) {
    if (numero % divisor === 0) {
      return false;
    }
  }

  return true;
}

// 2. Fatorial
function fatorial(numero) {
  if (!Number.isSafeInteger(numero) || numero < 0) {
    throw new RangeError("Informe um número inteiro não negativo.");
  }

  let resultado = 1;

  for (let fator = 2; fator <= numero; fator++) {
    resultado *= fator;

    if (resultado === Infinity) {
      return resultado;
    }
  }

  return resultado;
}

// 3. Tabuada
function tabuada(numero) {
  for (let fator = 1; fator <= 10; fator++) {
    console.log(`${numero} x ${fator} = ${numero * fator}`);
  }
}

// 4. FizzBuzz
function classificarFizzBuzz(numero) {
  if (numero % 3 === 0 && numero % 5 === 0) {
    return "FizzBuzz";
  }

  if (numero % 3 === 0) {
    return "Fizz";
  }

  if (numero % 5 === 0) {
    return "Buzz";
  }

  return numero;
}

function fizzBuzz() {
  for (let numero = 1; numero <= 100; numero++) {
    console.log(classificarFizzBuzz(numero));
  }
}

// 5. Palíndromo
function ehPalindromo(palavra) {
  const letras = Array.from(palavra.toLowerCase().replace(/\s+/g, ""));

  for (let inicio = 0, fim = letras.length - 1; inicio < fim; inicio++, fim--) {
    if (letras[inicio] !== letras[fim]) {
      return false;
    }
  }

  return true;
}

// Teste de mesa de fatorial(5)
// O resultado começa em 1 e passa por 2, 6, 24 e 120.
// Em fatorial(0), o laço não roda e a função devolve 1.

console.log("Primo");
console.log(ehPrimo(97)); // true
console.log(ehPrimo(1));  // false

console.log("\nFatorial");
console.log(fatorial(5)); // 120
console.log(fatorial(0)); // 1

console.log("\nTabuada do 7");
tabuada(7);

console.log("\nFizzBuzz de 1 a 100");
fizzBuzz();

console.log("\nPalíndromo");
console.log(ehPalindromo("Arara"));                 // true
console.log(ehPalindromo("cafe"));                  // false
console.log(ehPalindromo("A base do teto desaba")); // true