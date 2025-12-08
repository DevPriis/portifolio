/* === ANIMAÇÃO DOS TÍTULOS === */
const titles = document.querySelectorAll('.animate-title');

function animateTitles() {
    titles.forEach(t => {
        const rect = t.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            t.classList.add("show");
        }
    });
}
window.addEventListener("scroll", animateTitles);
animateTitles();

/* === CARROSSEL === */
const track = document.querySelector('.carousel-track');
const cards = document.querySelectorAll('.card');
let index = 0;

function moveCarousel() {
    const width = cards[0].offsetWidth + 20;
    track.style.transform = `translateX(${-index * width}px)`;
}

document.querySelector('.next').addEventListener("click", () => {
    index = (index + 1) % cards.length;
    moveCarousel();
});

document.querySelector('.prev').addEventListener("click", () => {
    index = (index - 1 + cards.length) % cards.length;
    moveCarousel();
});

/* Autoplay */
setInterval(() => {
    index = (index + 1) % cards.length;
    moveCarousel();
}, 3000);
