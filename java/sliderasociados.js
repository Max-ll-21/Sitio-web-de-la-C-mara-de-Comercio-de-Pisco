
const trackAsociados = document.querySelector('.slider-asociados-track');
const slidesAsociados = document.querySelectorAll('.slide-asociado');
const btnPrevAsociados = document.querySelector('.prev-asociados');
const btnNextAsociados = document.querySelector('.next-asociados');

let indiceAsociados = 0;
let intervaloAsociados;

function actualizarAsociados() {
    trackAsociados.style.transform =
        `translateX(-${indiceAsociados * 100}%)`;
}

function siguienteAsociado() {
    indiceAsociados =
        (indiceAsociados + 1) % slidesAsociados.length;

    actualizarAsociados();
}

function anteriorAsociado() {
    indiceAsociados =
        (indiceAsociados - 1 + slidesAsociados.length)
        % slidesAsociados.length;

    actualizarAsociados();
}

function reiniciarIntervaloAsociados() {
    clearInterval(intervaloAsociados);
    intervaloAsociados = setInterval(siguienteAsociado, 4000);
}

if (
    trackAsociados &&
    slidesAsociados.length > 0 &&
    btnPrevAsociados &&
    btnNextAsociados
) {
    btnNextAsociados.addEventListener('click', () => {
        siguienteAsociado();
        reiniciarIntervaloAsociados();
    });

    btnPrevAsociados.addEventListener('click', () => {
        anteriorAsociado();
        reiniciarIntervaloAsociados();
    });

    reiniciarIntervaloAsociados();
}
