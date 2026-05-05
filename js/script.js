const luigi = document.querySelector('.luigi');
const pipe = document.querySelector('.pipe');

const theme = document.getElementById('theme');
const dead = document.getElementById('dead');

const vidasEl = document.getElementById('vidas');
const pontosEl = document.getElementById('pontos');
const pulosEl = document.getElementById('pulos');
const restartBtn = document.querySelector('.restart');

let vidas = 3;
let pontos = 0;
let pulos = 0;

theme.volume = 0.5;

document.addEventListener('keydown', () => {
    theme.currentTime = 0;
    theme.play();
}, { once: true });

const jump = () => {
    luigi.classList.add('jump');

    pulos++;
    pontos += 5;

    pulosEl.innerHTML = pulos;
    pontosEl.innerHTML = pontos;

    setTimeout(() => {
        luigi.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;

    const luigiPosition = +window.getComputedStyle(luigi)
        .bottom.replace('px', '');

    if (pipePosition <= 150 && pipePosition > 0 && luigiPosition < 100) {

        pipe.style.animation = 'none';
        pipe.style.left = pipePosition + 'px';

        luigi.style.animation = 'none';
        luigi.style.bottom = luigiPosition + 'px';

        luigi.src = "./img/Gameover-luigi.png";
        luigi.style.width = '150px';

        // som
        theme.pause();
        dead.currentTime = 0;
        dead.play();

        vidas--;
        vidasEl.innerHTML = vidas;

        if (vidas <= 0) {
            restartBtn.style.display = 'block';
            clearInterval(loop);
        }
    }

}, 10);

document.addEventListener('keydown', jump);

// reiniciar
restartBtn.addEventListener('click', () => {
    location.reload();
});