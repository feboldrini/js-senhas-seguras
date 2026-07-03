const campoSenha = document.getElementById("campo-senha");

const botaoMais = document.getElementById("aumentar");
const botaoMenos = document.getElementById("diminuir");
const numeroCaracteres = document.getElementById("numero-caracteres");

const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

const barraForca = document.getElementById("forca");

let tamanhoSenha = 12;

const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numerosLista = "0123456789";
const simbolosLista = "!@#$%&*()-_=+[]{}<>?/";

function gerarSenha() {
    let caracteres = "";

    if (maiusculas.checked) caracteres += letrasMaiusculas;
    if (minusculas.checked) caracteres += letrasMinusculas;
    if (numeros.checked) caracteres += numerosLista;
    if (simbolos.checked) caracteres += simbolosLista;

    if (caracteres.length === 0) {
        campoSenha.value = "";
        barraForca.style.width = "0%";
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {
        const randomIndex = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[randomIndex];
    }

    campoSenha.value = senha;

    atualizarForca();
}

function atualizarForca() {
    let score = 0;

    if (tamanhoSenha >= 8) score++;
    if (tamanhoSenha >= 12) score++;
    if (tamanhoSenha >= 16) score++;

    const tipos = [
        maiusculas.checked,
        minusculas.checked,
        numeros.checked,
        simbolos.checked
    ].filter(Boolean).length;

    score += tipos;

    if (score <= 2) {
        barraForca.style.width = "30%";
        barraForca.style.background = "#F44336";
    } else if (score <= 4) {
        barraForca.style.width = "65%";
        barraForca.style.background = "#FFC107";
    } else {
        barraForca.style.width = "100%";
        barraForca.style.background = "#00C851";
    }
}

function atualizarNumero() {
    numeroCaracteres.textContent = tamanhoSenha;
}

botaoMais.addEventListener("click", () => {
    if (tamanhoSenha < 30) {
        tamanhoSenha++;
        atualizarNumero();
        gerarSenha();
    }
});

botaoMenos.addEventListener("click", () => {
    if (tamanhoSenha > 4) {
        tamanhoSenha--;
        atualizarNumero();
        gerarSenha();
    }
});

maiusculas.addEventListener("change", gerarSenha);
minusculas.addEventListener("change", gerarSenha);
numeros.addEventListener("change", gerarSenha);
simbolos.addEventListener("change", gerarSenha);

atualizarNumero();
gerarSenha();