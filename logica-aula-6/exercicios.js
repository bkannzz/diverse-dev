function posicaoDe(lista, alvo) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === alvo) {
            return i;
        }
    }

    return -1;
}

const cafes = ["Mocha", "Espresso", "Cappuccino", "Latte"];

console.log(posicaoDe(cafes, "Cappuccino")); // 2
console.log(posicaoDe(cafes, "Chá")); // -1

// Usa o cardápio do exercício 2.
const cardapioOrdenado = cardapio.slice().sort((a, b) => {
    if (a.preco === b.preco) {
        return a.nome.localeCompare(b.nome, "pt-BR");
    }

    return a.preco - b.preco;
});

const nomes = cardapioOrdenado.map((produto) => produto.nome);

console.log(nomes); // ["Espresso", "Cappuccino", "Latte", "Mocha"]

// Cardápio em ordem
function buscarProduto(cardapio, codigo) {
    for (const produto of cardapio) {
        if (produto.codigo === codigo) {
            return produto;
        }
    }

    return undefined;
}

const cardapio = [
    { codigo: 30, nome: "Mocha", preco: 14 },
    { codigo: 12, nome: "Espresso", preco: 6 },
    { codigo: 45, nome: "Cappuccino", preco: 12 },
    { codigo: 27, nome: "Latte", preco: 12 }
];

console.log(buscarProduto(cardapio, 45)); // { codigo: 45, nome: "Cappuccino", preco: 12 }
console.log(buscarProduto(cardapio, 99)); // undefined

// Preços em ordem
const precos = [10, 9, 1, 100];

const crescente = precos.slice().sort((a, b) => a - b);
const decrescente = precos.slice().sort((a, b) => b - a);

console.log(crescente); // [1, 9, 10, 100]
console.log(decrescente); // [100, 10, 9, 1]
console.log(precos); // [10, 9, 1, 100]