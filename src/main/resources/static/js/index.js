function openMyHeart() {

    const container = document.getElementById("hearts-container");

    // Create falling hearts
    for (let i = 0; i < 35; i++) {
        createHeart(container);
    }

    // ❤️ Romantic delay before navigation
    setTimeout(() => {
        window.location.href = "/message";
    }, 2500);
}

function createHeart(container) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (2 + Math.random() * 2) + "s";
    heart.style.fontSize = (18 + Math.random() * 14) + "px";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}
