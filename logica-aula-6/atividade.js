// Gerenciador de alunos
const alunos = [];

function adicionarAluno(id, nome, idade) {
    if (buscaLinear(alunos, id).indice !== -1) {
        return false;
    }

    alunos.push({ id, nome, idade });
    return true;
}

function removerAluno(id) {
    const resultado = buscaLinear(alunos, id);

    if (resultado.indice === -1) {
        return false;
    }

    alunos.splice(resultado.indice, 1);
    return true;
}

function listarAlunos() {
    console.table(alunos);
}

// Busca linear — melhor caso O(1), pior caso O(n).
// Funciona mesmo quando a lista está fora de ordem.
function buscaLinear(lista, id) {
    let operacoes = 0;

    for (let i = 0; i < lista.length; i++) {
        operacoes++;

        if (lista[i].id === id) {
            return { indice: i, operacoes };
        }
    }

    return { indice: -1, operacoes };
}

// Busca binária — melhor caso O(1), pior caso O(log n).
// A lista precisa estar ordenada pelo ID em ordem crescente.
function buscaBinaria(lista, id) {
    let inicio = 0;
    let fim = lista.length - 1;
    let operacoes = 0;

    while (inicio <= fim) {
        const meio = Math.floor((inicio + fim) / 2);
        const idDoMeio = lista[meio].id;
        operacoes++;

        if (idDoMeio === id) {
            return { indice: meio, operacoes };
        }

        if (idDoMeio < id) {
            inicio = meio + 1;
        } else {
            fim = meio - 1;
        }
    }

    return { indice: -1, operacoes };
}

// Bubble sort — melhor caso O(n), pior caso O(n²).
function bubbleSort(lista, comparar) {
    for (let fim = lista.length - 1; fim > 0; fim--) {
        let houveTroca = false;

        for (let i = 0; i < fim; i++) {
            if (comparar(lista[i], lista[i + 1]) > 0) {
                const temporario = lista[i];
                lista[i] = lista[i + 1];
                lista[i + 1] = temporario;
                houveTroca = true;
            }
        }

        if (!houveTroca) {
            break;
        }
    }

    return lista;
}

// Selection sort — O(n²) mesmo quando a lista já está ordenada.
function selectionSort(lista, comparar) {
    for (let i = 0; i < lista.length - 1; i++) {
        let menor = i;

        for (let j = i + 1; j < lista.length; j++) {
            if (comparar(lista[j], lista[menor]) < 0) {
                menor = j;
            }
        }

        if (menor !== i) {
            const temporario = lista[i];
            lista[i] = lista[menor];
            lista[menor] = temporario;
        }
    }

    return lista;
}

// Insertion sort — melhor caso O(n), pior caso O(n²).
function insertionSort(lista, comparar) {
    for (let i = 1; i < lista.length; i++) {
        const atual = lista[i];
        let j = i - 1;

        while (j >= 0 && comparar(lista[j], atual) > 0) {
            lista[j + 1] = lista[j];
            j--;
        }

        lista[j + 1] = atual;
    }

    return lista;
}

// Em caso de empate no primeiro critério, usa o segundo.
function compararPorNome(a, b) {
    return a.nome.localeCompare(b.nome, "pt-BR") || a.idade - b.idade;
}

function compararPorIdade(a, b) {
    return a.idade - b.idade || a.nome.localeCompare(b.nome, "pt-BR");
}

function compararPorId(a, b) {
    return a.id - b.id;
}

// Exemplos de cadastro, remoção, listagem, busca e ordenação.
adicionarAluno(3, "Caio", 20);
adicionarAluno(1, "Ana", 18);
adicionarAluno(4, "Duda", 19);
adicionarAluno(2, "Bia", 18);
removerAluno(4);
listarAlunos();

const resultadoLinear = buscaLinear(alunos, 3);
console.log("Aluno encontrado pela busca linear:", alunos[resultadoLinear.indice]);

console.log("Bubble sort por nome:");
console.table(bubbleSort(alunos.slice(), compararPorNome));

console.log("Selection sort por idade:");
console.table(selectionSort(alunos.slice(), compararPorIdade));

const alunosPorId = insertionSort(alunos.slice(), compararPorId);
console.log("Insertion sort por ID:");
console.table(alunosPorId);

const resultadoBinario = buscaBinaria(alunosPorId, 3);
console.log("Aluno encontrado pela busca binária:", alunosPorId[resultadoBinario.indice]);

// Comparação das buscas em uma lista de 100.000 elementos.
// Uma operação é um item examinado. As duas buscas recebem os mesmos IDs.
function medirBusca(buscar, lista, ids, repeticoes) {
    let operacoes = 0;
    const inicio = performance.now();

    for (let i = 0; i < repeticoes; i++) {
        for (const id of ids) {
            operacoes += buscar(lista, id).operacoes;
        }
    }

    return {
        buscas: ids.length * repeticoes,
        operacoes,
        tempoMs: performance.now() - inicio
    };
}

const listaGrande = [];

for (let id = 1; id <= 100_000; id++) {
    listaGrande.push({ id });
}

const idsParaBuscar = [1, 25_000, 50_000, 100_000, 100_001];
const repeticoes = 100;

const linear = medirBusca(buscaLinear, listaGrande, idsParaBuscar, repeticoes);
const binaria = medirBusca(buscaBinaria, listaGrande, idsParaBuscar, repeticoes);

console.table([
    { algoritmo: "Linear", ...linear },
    { algoritmo: "Binária", ...binaria }
]);