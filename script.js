const campoSenha = document.querySelector("#campo-senha");

const botaoMais = document.querySelector("#aumentar");
const botaoMenos = document.querySelector("#diminuir");
const numeroCaracteres = document.querySelector("#numero-caracteres");

const maiusculas = document.querySelector("#maiusculas");
const minusculas = document.querySelector("#minusculas");
const numeros = document.querySelector("#numeros");
const simbolos = document.querySelector("#simbolos");

const barraForca = document.querySelector("#forca");

let tamanhoSenha = 12;

const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numerosLista = "0123456789";
const simbolosLista = "!@#$%&*()-_=+[]{}<>?/";

function atualizarNumero() {
    numeroCaracteres.textContent = tamanhoSenha;
}

function gerarSenha() {

    let caracteres = "";

    if (maiusculas.checked) caracteres += letrasMaiusculas;
    if (minusculas.checked) caracteres += letrasMinusculas;
    if (numeros.checked) caracteres += numerosLista;
    if (simbolos.checked) caracteres += simbolosLista;

    if (caracteres === "") {
        campoSenha.value = "";
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[indice];
    }

    campoSenha.value = senha;

    calcularForca();
}

function calcularForca() {

    let pontos = 0;

    if (tamanhoSenha >= 8) pontos++;
    if (tamanhoSenha >= 12) pontos++;

    if (maiusculas.checked) pontos++;
    if (minusculas.checked) pontos++;
    if (numeros.checked) pontos++;
    if (simbolos.checked) pontos++;

    if (pontos <= 2) {
        barraForca.style.width = "33%";
        barraForca.style.background = "#F44336";
    }
    else if (pontos <= 4) {
        barraForca.style.width = "66%";
        barraForca.style.background = "#FFC107";
    }
    else {
        barraForca.style.width = "100%";
        barraForca.style.background = "#00C851";
    }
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