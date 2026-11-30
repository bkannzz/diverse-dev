// 20. Por dentro do map e do filter
function meuFilter(lista, teste) {
    const resultado = [];

    for (const item of lista) {
        if (teste(item)) {
            resultado.push(item);
        }
    }

    return resultado;
}

function meuMap(lista, transformar) {
    const resultado = [];

    for (const item of lista) {
        resultado.push(transformar(item));
    }

    return resultado;
}

const precos = { P: 6, M: 8, G: 10 };
const cafes = ["M", "G", "P", "G"];
const cafesGrandes = meuFilter(cafes, (tamanho) => tamanho === "G");
const valoresDosGrandes = meuMap(cafesGrandes, (tamanho) => precos[tamanho]);
const totalDosGrandes = valoresDosGrandes.reduce((soma, valor) => soma + valor, 0);

console.log(meuFilter([1, 2, 3, 4], (n) => n > 2)); // [3, 4]
console.log(meuMap([1, 2, 3], (n) => n * 2)); // [2, 4, 6]
console.log(totalDosGrandes); // 20

// Desafio da parte 2: o fechamento do caixa
const pedidos = ["M:2", "G:1", "P:3", "G:2", "X:1"];

const pedidosSeparados = pedidos.map((pedido) => pedido.split(":"));

const pedidosValidos = pedidosSeparados.filter(([tamanho]) => {
    return tamanho === "P" || tamanho === "M" || tamanho === "G";
});

const pedidosCalculados = pedidosValidos.map(([tamanho, quantidade]) => {
    const quantidadeDeCafes = Number(quantidade);

    return {
        quantidade: quantidadeDeCafes,
        valor: precos[tamanho] * quantidadeDeCafes
    };
});

const faturamento = pedidosCalculados.reduce((soma, pedido) => soma + pedido.valor, 0);
const cafesVendidos = pedidosCalculados.reduce((soma, pedido) => soma + pedido.quantidade, 0);
const maiorPedido = pedidosCalculados.reduce((maior, pedido) => Math.max(maior, pedido.valor), 0);

console.log("Faturamento:", faturamento); // 64
console.log("Cafés vendidos:", cafesVendidos); // 8
console.log("Maior pedido:", maiorPedido); // 20

// Abre o jogo ao executar o código no navegador.
jogarAdivinhacao();