// Desafio da parte 1: adivinhe o número
function sortearNumero(limite) {
    const secreto = Math.floor(Math.random() * (limite + 1));
    return secreto;
}

function dicaDoPalpite(secreto, palpite) {
    if (secreto > palpite) {
        return "O número secreto é maior.";
    }

    return "O número secreto é menor.";
}

function jogarAdivinhacao() {
    let limite;

    do {
        const resposta = prompt("Escolha um número inteiro a partir de 0 para ser o limite:");

        if (resposta === null) {
            return;
        }

        limite = Number(resposta);

        if (resposta.trim() === "" || !Number.isInteger(limite) || limite < 0) {
            alert("Digite um número inteiro a partir de 0.");
            limite = undefined;
        }
    } while (limite === undefined);

    const secreto = sortearNumero(limite);
    let tentativas = 0;
    let palpite;

    do {
        const resposta = prompt(`Digite um palpite de 0 até ${limite}:`);

        if (resposta === null) {
            return;
        }

        palpite = Number(resposta);

        if (resposta.trim() === "" || !Number.isInteger(palpite) || palpite < 0 || palpite > limite) {
            alert(`Digite um número inteiro de 0 até ${limite}.`);
            palpite = undefined;
            continue;
        }

        tentativas++;

        if (palpite !== secreto) {
            alert(dicaDoPalpite(secreto, palpite));
        }
    } while (palpite !== secreto);

    if (tentativas === 1) {
        alert("Acertou em 1 tentativa!");
    } else {
        alert(`Acertou em ${tentativas} tentativas!`);
    }
}