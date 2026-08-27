let jogos = [];

let nome = document.getElementById("nome");
let genero = document.getElementById("genero");
let nota = document.getElementById("nota");

let cadastrar = document.getElementById("cadastrar");
let apagar = document.getElementById("apagar");
let listaJogos = document.getElementById("listaJogos");


function cadastrarJogo() {

    let nomeJogo = nome.value;
    let generoJogo = genero.value;
    let notaJogo = nota.value;

    if (nomeJogo === "" || generoJogo === "" || notaJogo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let jogo = {
        nome: nomeJogo,
        genero: generoJogo,
        nota: notaJogo
    };

    jogos.push(jogo);

    mostrarJogos();
}


function mostrarJogos() {

    let texto = "";

    for (let i = 0; i < jogos.length; i++) {

        texto += "<div class='jogo'>";
        texto += "<strong>" + jogos[i].nome + "</strong>";
        texto += "<p>Gênero: " + jogos[i].genero + "</p>";
        texto += "<p>Nota: " + jogos[i].nota + "</p>";
        texto += "</div>";
    }

    listaJogos.innerHTML = texto;
}
cadastrar.addEventListener("click", cadastrarJogo);