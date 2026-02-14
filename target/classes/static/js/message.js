function startLove() {

    const container = document.getElementById("hearts-container");

    for (let i = 0; i < 30; i++) {
        createHeart(container);
    }

    // Move to next page after animation
    setTimeout(() => {
        window.location.href = "/promise";
    }, 2500);
}

function createHeart(container) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (2 + Math.random() * 2) + "s";
    heart.style.fontSize = (18 + Math.random() * 12) + "px";

    container.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}
