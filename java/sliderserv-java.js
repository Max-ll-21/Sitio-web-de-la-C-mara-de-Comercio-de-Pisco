const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const dotsContainer = document.getElementById('sliderDots');

let indiceActual = 0;
let intervalo = null;



// Crea los puntos indicadores de forma automática según la cantidad de imágenes
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        irASlide(index);
        reiniciarTemporizador();
    });
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function actualizarSlider() {
    track.style.transform =
        `translateX(-${indiceActual * 100}%)`;

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            'active',
            index === indiceActual
        );
    });
}

function irASlide(index) {
    indiceActual = index;
    actualizarSlider();
}

function siguienteSlide() {
    indiceActual = (indiceActual + 1) % slides.length;
    actualizarSlider();
}

function anteriorSlide() {
    indiceActual = (indiceActual - 1 + slides.length) % slides.length;
    actualizarSlider();
}

btnNext.addEventListener('click', () => {
    siguienteSlide();
    reiniciarTemporizador();
});

btnPrev.addEventListener('click', () => {
    anteriorSlide();
    reiniciarTemporizador();
});

function iniciarTemporizador() {
    intervalo = setInterval(siguienteSlide, 4000);
}

function reiniciarTemporizador() {
    clearInterval(intervalo);
    iniciarTemporizador();
}

iniciarTemporizador();