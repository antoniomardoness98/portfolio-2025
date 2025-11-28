// Inicializar AOS (Animaciones on Scroll)
AOS.init({
    duration: 1000,
    once: true,
});

// Menú Hamburguesa para Móvil
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animación simple para el icono
    hamburger.classList.toggle('toggle');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Efecto simple de escritura para el subtítulo (Opcional si quieres algo dinámico)
const text = "FullStack Developer | Expert";
let index = 0;
const speed = 100; // Velocidad en ms

//Si quieres usar JS para escribir texto automáticamente:
function typeWriter() {
    if (index < text.length) {
        document.querySelector('.typing-effect').innerHTML =
            text.substring(0, index + 1) + '<span class="cursor">|</span>';
        index++;
        setTimeout(typeWriter, speed);
    }
}
window.onload = typeWriter;