let pontuacaoResultado = [ 0, 0 ];
const escolhaUsuarioTag = document.getElementById("escolha-usuario");
const escolhaPcTag = document.getElementById("escolha-pc");
const escolhaUsuarioImg = document.getElementById("escolha-usuario-img");
const escolhaPcImg = document.getElementById("escolha-pc-img");
const pontuacaoTag = document.getElementById("pontuacao");
const ajudaTag = document.getElementById("ajuda");

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function escolher(valor) {
    const escolhas = [ 'pedra', 'papel', 'tesoura' ];
    const numeroAleatorio = getRandomInt(3);
    const escolhaPc = escolhas[numeroAleatorio];

    escolhaUsuarioTag.style.display = "none";
    escolhaPcTag.style.display = "none";

    escolhaUsuarioImg.src = `./img/${valor}.svg`;
    escolhaPcImg.src = `./img/${escolhaPc}.svg`;

    const quemGanha = {
        pedra: 'tesoura',
        papel: 'pedra',
        tesoura: 'papel'
    };

    escolhaUsuarioTag.style.display = "block";
    escolhaPcTag.style.display = "block";

    if (valor == escolhaPc) {
        escolhaUsuarioTag.textContent = "Você empatou";
        escolhaPcTag.textContent = "Empate";
    } else if (quemGanha[valor] == escolhaPc) {
        escolhaUsuarioTag.textContent = "Você ganhou!";
        escolhaPcTag.textContent = "Computador perdeu";
        pontuacaoResultado[0]++;
    } else {
        escolhaUsuarioTag.textContent = "Você perdeu";
        escolhaPcTag.textContent = "Computador ganhou";
        pontuacaoResultado[1]++;
    }

    pontuacaoTag.textContent = `${pontuacaoResultado[0]}/${pontuacaoResultado[1]}`;
}

function mostraElemento(ajuda) {
    const getAjudaTag = document.getElementById(ajuda);
    getAjudaTag.classList.toggle('hidden');
}