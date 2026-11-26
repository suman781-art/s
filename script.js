function changeScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function openLetter() {
    changeScreen("screen2");
}

function showSurprise() {
    changeScreen("screen3");
}

function finalMessage() {
    changeScreen("screen4");
}
// FLOATING HEARTS AND STARS

const particleContainer = document.getElementById("particles");

const symbols = ["💗", "💕", "✨", "🌸", "💖", "⭐", "🫧"];

function createParticle() {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize =
        Math.random() * 20 + 12 + "px";

    const duration = Math.random() * 5 + 6;

    particle.style.animationDuration = duration + "s";

    particleContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

// Create particles continuously

setInterval(createParticle, 400);