// Typing Animation for Name
const text = "Adrian P. Pama";
let i = 0;
const speed = 150;
function typeWriter() {
    const nameSpan = document.querySelector(".hero-text h1 span");
    if (i < text.length) {
        nameSpan.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        // Show subtitle after typing finishes
        document.querySelector(".hero-subtitle").classList.add("visible");
    }
}
window.onload = typeWriter;

// Fade-in Sections on Scroll
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const trigger = window.innerHeight / 1.2;
        if(top < trigger) {
            section.classList.add('visible');
        }
    });
});
