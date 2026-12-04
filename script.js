
// GERADOR DE SENHAS SEGURAS

const gerar = document.getElementById("gerar");

gerar.addEventListener("click", function () {

    const tamanho = Number(
        document.getElementById("tamanho").value
    );

    const maiusculas = document.getElementById("maiusculas").checked;
    const minusculas = document.getElementById("minusculas").checked;
    const numeros = document.getElementById("numeros").checked;
    const simbolos = document.getElementById("simbolos").checked;

    const mensagem = document.getElementById("mensagem");
    const senhaCampo = document.getElementById("senha");
    const forca = document.getElementById("forca");

    let caracteres = "";
    let grupos = [];

    if (maiusculas) {
        grupos.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if (minusculas) {
        grupos.push("abcdefghijklmnopqrstuvwxyz");
    }

    if (numeros) {
        grupos.push("0123456789");
    }

    if (simbolos) {
        grupos.push("!@#$%&*?");
    }

    if (tamanho < 8 || tamanho > 64) {
        mensagem.textContent =
            "Escolha um tamanho entre 8 e 64 caracteres.";
        senhaCampo.value = "";
        forca.textContent = "";
        return;
    }

    if (grupos.length === 0) {
        mensagem.textContent =
            "Selecione pelo menos um tipo de caractere.";
        senhaCampo.value = "";
        forca.textContent = "";
        return;
    }

    // Junta todos os caracteres disponíveis.

    grupos.forEach(function (grupo) {
        caracteres += grupo;
    });

    // Gera números aleatórios sem viés de módulo.

    function numeroAleatorio(maximo) {
        const limite = Math.floor(4294967296 / maximo) * maximo;
        const array = new Uint32Array(1);
        let valor;

        do {
            crypto.getRandomValues(array);
            valor = array[0];
        } while (valor >= limite);

        return valor % maximo;
    }

    // Garante pelo menos um caractere de cada grupo escolhido.

    let senhaArray = [];

    grupos.forEach(function (grupo) {
        senhaArray.push(
            grupo[numeroAleatorio(grupo.length)]
        );
    });

    // Completa o restante da senha.

    while (senhaArray.length < tamanho) {
        senhaArray.push(
            caracteres[numeroAleatorio(caracteres.length)]
        );
    }

    // Mistura a posição dos caracteres.

    for (let i = senhaArray.length - 1; i > 0; i--) {
        const j = numeroAleatorio(i + 1);

        [senhaArray[i], senhaArray[j]] =
            [senhaArray[j], senhaArray[i]];
    }

    const senha = senhaArray.join("");

    senhaCampo.value = senha;

    mensagem.textContent = "Senha gerada com sucesso!";

    // Cálculo matemático das possibilidades.

    const possibilidades = Math.pow(
        caracteres.length,
        tamanho
    );

    // Estimativa de entropia em bits.

    const entropia = Math.log2(possibilidades);

    let classificacao = "";

    if (entropia < 50) {
        classificacao = "Baixa";
    } else if (entropia < 70) {
        classificacao = "Moderada";
    } else {
        classificacao = "Alta";
    }

    forca.textContent =
        "Estimativa matemática: " +
        entropia.toFixed(2) +
        " bits de entropia. Classificação: " +
        classificacao + ".";

});


// BOTÃO PARA COPIAR A SENHA

document.getElementById("copiar").addEventListener(
    "click",
    async function () {

        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagem");

        if (senha === "") {
            mensagem.textContent =
                "Gere uma senha antes de copiar.";
            return;
        }

        try {
            await navigator.clipboard.writeText(senha);
            mensagem.textContent = "Senha copiada!";
        } catch (erro) {
            mensagem.textContent =
                "Não foi possível copiar. Tente selecionar a senha.";
        }
    }
);
