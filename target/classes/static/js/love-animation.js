document.addEventListener("DOMContentLoaded", () => {

    const container = document.createElement("div");
    container.id = "floating-hearts";
    document.body.appendChild(container);

    setInterval(() => {
        createFloatingHeart(container);
    }, 700); // slow & romantic

});

function createFloatingHeart(container) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 16) + "px";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}
