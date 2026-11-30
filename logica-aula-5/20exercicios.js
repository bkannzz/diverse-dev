// 1. Situação do aluno
function classificarNota(nota) {
    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
        return "Nota inválida";
    }

    if (nota >= 7) {
        return "Aprovado";
    }

    if (nota >= 5) {
        return "Recuperação";
    }

    return "Reprovado";
}

// 2. Cálculo do frete
function valorDoFrete(estado, total) {
    let frete;

    switch (estado) {
        case "SP":
            frete = 10;
            break;
        case "RJ":
        case "MG":
            frete = 15;
            break;
        default:
            frete = 25;
    }

    if (total >= 200) {
        return 0;
    }

    if (total >= 100) {
        return frete / 2;
    }

    return frete;
}

// 3. Soma dos múltiplos
function somaDosMultiplos(limite) {
    let soma = 0;

    for (let numero = 1; numero < limite; numero++) {
        if (numero % 3 === 0 || numero % 5 === 0) {
            soma += numero;
        }
    }

    return soma;
}

// 4. Passos até chegar em 1
function passosAteUm(n) {
    let passos = 0;

    while (n !== 1) {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = n * 3 + 1;
        }

        passos++;
    }

    return passos;
}

// 5. Conversor de temperatura
function converterTemperatura(valor, escala) {
    if (escala === "C") {
        return valor * 9 / 5 + 32;
    }

    if (escala === "F") {
        return (valor - 32) * 5 / 9;
    }
}

// 6. Caça ao bug

function somarItem(totalAtual, preco) {
    return totalAtual + preco;
}

let total = 0;
total = somarItem(total, 10);
total = somarItem(total, 5);
console.log(total); // 15

// 7. Iniciais do nome
function iniciais(nomeCompleto) {
    const partes = nomeCompleto.trim().split(/\s+/);
    let resultado = "";

    for (const parte of partes) {
        resultado += parte.charAt(0);
    }

    return resultado.toUpperCase();
}

// 8. E-mail mascarado
function mascararEmail(email) {
    const posicaoArroba = email.indexOf("@");

    if (posicaoArroba <= 2) {
        return email;
    }

    const nome = email.slice(0, posicaoArroba);
    const dominio = email.slice(posicaoArroba);
    const primeiraLetra = nome[0];
    const ultimaLetra = nome[nome.length - 1];
    const asteriscos = "*".repeat(nome.length - 2);

    return primeiraLetra + asteriscos + ultimaLetra + dominio;
}

// 9. Teste de mesa da escada

for (let i = 1; i <= 3; i++) {
    let linha = "";

    for (let j = 1; j <= i; j++) {
        linha += "*";
    }

    console.log(linha);
}

// Escada invertida
for (let i = 3; i >= 1; i--) {
    let linha = "";

    for (let j = 1; j <= i; j++) {
        linha += "*";
    }

    console.log(linha);
}

// 10. Essa data existe?
function ehBissexto(ano) {
    return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
}

function diasNoMes(mes, ano) {
    if (mes === 2) {
        if (ehBissexto(ano)) {
            return 29;
        }

        return 28;
    }

    if (mes === 4 || mes === 6 || mes === 9 || mes === 11) {
        return 30;
    }

    return 31;
}

function dataValida(dia, mes, ano) {
    if (!Number.isInteger(dia) || !Number.isInteger(mes) || !Number.isInteger(ano)) {
        return false;
    }

    if (mes < 1 || mes > 12 || ano < 1) {
        return false;
    }

    return dia >= 1 && dia <= diasNoMes(mes, ano);
}

// 11. A fila anda
const fila = ["Ana", "Bia", "Caio"];

fila.push("Duda");
console.log(fila.slice()); // ["Ana", "Bia", "Caio", "Duda"]

fila.shift();
console.log(fila.slice()); // ["Bia", "Caio", "Duda"]

fila.unshift("Edu");
console.log(fila.slice()); // ["Edu", "Bia", "Caio", "Duda"]

fila.pop();
console.log(fila.slice()); // ["Edu", "Bia", "Caio"]

fila.splice(1, 1);
console.log(fila.slice()); // ["Edu", "Caio"]

// 12. Inserir no lugar certo
function inserirOrdenado(lista, numero) {
    let posicao = 0;

    while (posicao < lista.length && lista[posicao] < numero) {
        posicao++;
    }

    lista.splice(posicao, 0, numero);
}

const listaOrdenada = [1, 3, 5, 8];

inserirOrdenado(listaOrdenada, 4);
console.log(listaOrdenada.slice()); // [1, 3, 4, 5, 8]

inserirOrdenado(listaOrdenada, 9);
console.log(listaOrdenada.slice()); // [1, 3, 4, 5, 8, 9]

inserirOrdenado(listaOrdenada, 0);
console.log(listaOrdenada.slice()); // [0, 1, 3, 4, 5, 8, 9]

// 13. Os últimos da lista
function ultimos(lista, quantidade) {
    if (quantidade <= 0) {
        return [];
    }

    return lista.slice(-quantidade);
}

const numeros = [1, 2, 3, 4, 5];
console.log(ultimos(numeros, 2)); // [4, 5]
console.log(ultimos(numeros, 4)); // [2, 3, 4, 5]
console.log(numeros); // [1, 2, 3, 4, 5]

// 14. Girar a lista
function girar(lista, passos) {
    if (lista.length === 0) {
        return [];
    }

    const corte = passos % lista.length;
    return lista.slice(corte).concat(lista.slice(0, corte));
}

console.log(girar(numeros, 2)); // [3, 4, 5, 1, 2]
console.log(girar(numeros, 4)); // [5, 1, 2, 3, 4]

const copia = girar(numeros, 0);
copia.push(99);
console.log(numeros); // [1, 2, 3, 4, 5]

// 15. Todas as posições
function posicoesDe(lista, valor) {
    const posicoes = [];

    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === valor) {
            posicoes.push(i);
        }
    }

    return posicoes;
}

// 16. O primeiro repetido
function primeiroRepetido(lista) {
    const vistos = [];

    for (const valor of lista) {
        if (vistos.includes(valor)) {
            return valor;
        }

        vistos.push(valor);
    }

    return undefined;
}

// 17. Acima da média
function acimaDaMedia(notas) {
    if (notas.length === 0) {
        return 0;
    }

    let soma = 0;

    for (const nota of notas) {
        soma += nota;
    }

    const media = soma / notas.length;
    let quantidade = 0;

    for (const nota of notas) {
        if (nota > media) {
            quantidade++;
        }
    }

    return quantidade;
}

// 18. O segundo maior
function segundoMaior(lista) {
    let maior;
    let segundo;

    for (const numero of lista) {
        if (maior === undefined || numero > maior) {
            segundo = maior;
            maior = numero;
        } else if (numero < maior && (segundo === undefined || numero > segundo)) {
            segundo = numero;
        }
    }

    return segundo;
}

// 19. O boletim
const notas = [6, 8, 4, 10, 5];
const notasAPartirDeSeis = notas.filter((nota) => nota >= 6);
const notasComExtra = notas.map((nota) => Math.min(nota + 1, 10));
const somaDasNotas = notas.reduce((soma, nota) => soma + nota, 0);
const mediaDasNotas = somaDasNotas / notas.length;

console.log(notasAPartirDeSeis); // [6, 8, 10]
console.log(notasComExtra); // [7, 9, 5, 10, 6]
console.log(mediaDasNotas); // 6.6
console.log(notas); // [6, 8, 4, 10, 5]