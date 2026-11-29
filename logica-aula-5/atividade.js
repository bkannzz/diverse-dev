// 1. Soma, média, maior e menor
const numeros = [7, 2, 9, 4];
let soma = 0;
let maior = numeros[0];
let menor = numeros[0];

for (const numero of numeros) {
  soma += numero;

  if (numero > maior) {
    maior = numero;
  }

  if (numero < menor) {
    menor = numero;
  }
}

const media = soma / numeros.length;

console.log("Soma", soma);   // 22
console.log("Média", media); // 5.5
console.log("Maior", maior); // 9
console.log("Menor", menor); // 2

// 2. Pares e ímpares com laço
const lista = [1, 2, 3, 4, 5, 6];
const pares = [];
const impares = [];

for (const numero of lista) {
  if (numero % 2 === 0) {
    pares.push(numero);
  } else {
    impares.push(numero);
  }
}

console.log("Pares com laço", pares);     // [2, 4, 6]
console.log("Ímpares com laço", impares); // [1, 3, 5]

// Pares e ímpares com filter
const paresComFilter = lista.filter(numero => numero % 2 === 0);
const imparesComFilter = lista.filter(numero => numero % 2 !== 0);

console.log("Pares com filter", paresComFilter);     // [2, 4, 6]
console.log("Ímpares com filter", imparesComFilter); // [1, 3, 5]

// 3. Desconto de 10% com map
const precos = [10, 20, 30];
const precosComDesconto = precos.map(preco => preco * 0.9);

console.log("Preços com desconto", precosComDesconto); // [9, 18, 27]

// 4. Total do carrinho com reduce
const carrinho = [6, 8, 10, 8];
const total = carrinho.reduce((soma, preco) => soma + preco, 0);

console.log("Total do carrinho", total); // 32

// 5. Remover duplicados
function removerDuplicados(lista) {
  const resultado = [];

  for (const item of lista) {
    if (!resultado.includes(item)) {
      resultado.push(item);
    }
  }

  return resultado;
}

const repetidos = [1, 2, 2, 3, 1];
console.log("Sem duplicados", removerDuplicados(repetidos)); // [1, 2, 3]