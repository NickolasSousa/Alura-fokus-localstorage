const html = document.querySelector('html');
const botaoFoco = document.querySelector('.app__card-button--foco');
const botaoCurto = document.querySelector('.app__card-button--curto');
const botaoLongo = document.querySelector('.app__card-button--longo');
const img = document.querySelector('.app__image');
const textoNormal = document.querySelector('.app__title');
const botoes = [botaoFoco, botaoCurto, botaoLongo];
const inputMusica = document.querySelector('#alternar-musica');
const musica = new Audio('./sons/luna-rise-part-one.mp3');
const botaoTempo = document.querySelector('#start-pause');
const iniciarOuPausarBt = document.querySelector('#start-pause span');
const startPauseIcon = document.querySelector('.app__card-primary-butto-icon');
const tempoNaTela = document.querySelector('#timer');

const audioIniciarTemp = new Audio('./sons/play.wav');
const audioPausarTemp = new Audio('./sons/pause.mp3');
const audioTempAcabou = new Audio('./sons/beep.mp3');

// let tempoDecorridoEmSegundos = 1500;
let tempoDecorridoEmSegundos = 30;
let intervaloId = null;

musica.loop = true;

inputMusica.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
});

botaoFoco.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 1500;
    alterarContexto('foco');
});

botaoCurto.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 300;
    alterarContexto('descanso-curto');
});

botaoLongo.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900;
    alterarContexto('descanso-longo');
});

function alterarContexto(contexto) {
    mostrarTempo();
    botoes.forEach((btn) => {
        btn.classList.remove('active');
    });
    html.setAttribute('data-contexto', contexto);
    img.setAttribute('src', `./imagens/${contexto}.png`);
    switch (
        contexto //importante
    ) {
        case 'foco':
            textoNormal.innerHTML = `
            Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            `;
            botaoFoco.classList.add('active');

            break;

        case 'descanso-curto':
            textoNormal.innerHTML = `
            Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong> 
            `;

            botaoCurto.classList.add('active');

            break;

        case 'descanso-longo':
            textoNormal.innerHTML = `
            Hora de voltar à superfície<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong> 
            `;

            botaoLongo.classList.add('active');

            break;

        default:
            break;
    }
}

const contagemRegressiva = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        audioTempAcabou.play();
        alert('tempo finalizado');
        const focoAtivo = html.getAttribute('data-contexto') == 'foco'
        if(focoAtivo) {
            const evento = new CustomEvent('FocoFinalizado')
            document.dispatchEvent(evento)
        }
        zerarTemp();
        return;
    }
    tempoDecorridoEmSegundos -= 1;
    mostrarTempo();
};

botaoTempo.addEventListener('click', iniciarOuPausarTemp);

function iniciarOuPausarTemp() {
    if (intervaloId) {
        audioPausarTemp.play();
        zerarTemp();
        return;
    }
    audioIniciarTemp.play();
    intervaloId = setInterval(contagemRegressiva, 1000); // setInterval(oq vai fzr, de quanto em quanto temp em ms)
    iniciarOuPausarBt.textContent = 'Pausar';
    startPauseIcon.setAttribute('src', './imagens/pause.png');
}

function zerarTemp() {
    clearInterval(intervaloId);
    iniciarOuPausarBt.textContent = 'Começar';
    startPauseIcon.setAttribute('src', './imagens/play_arrow.png');
    intervaloId = null;
}

function mostrarTempo() {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000);
    const tempoFormatado = tempo.toLocaleTimeString('pt-br', { minute: '2-digit', second: '2-digit' });
    tempoNaTela.innerHTML = `${tempoFormatado}`;
}

mostrarTempo();
