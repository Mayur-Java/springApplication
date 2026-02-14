const events = [
    {
        title: "29 February 2025 💗",
        message: "Gauri, when I came to see you that day, I didn’t know my heart would quietly choose you forever."
    },
    {
        title: "5 March 2025 🍽️",
        message: "That dinner with you, Gauri, taught me how beautifully two hearts can understand each other."
    },
    {
        title: "7 March 2025 ☕",
        message: "Coffee, conversations, and caring silence — that day I fell even deeper for you, Gauri."
    },
    {
        title: "6 April 2025 💍",
        message: "Our engagement wasn’t just a promise, it was destiny saying yes."
    },
    {
        title: "21 May 2025 📸",
        message: "Pre-wedding moments frozen in time — every smile with you is my favorite memory."
    },
    {
        title: "6 June 2025 👰🤵",
        message: "I married my best friend, my love, my forever — Gauri ❤️"
    }
];

const heartPositions = [
    { top: 95, left: 270 },
    { top: 120, left: 105 },
    { top: 260, left: 150 },
    { top: 350, left: 270 },
    { top: 260, left: 395 },
    { top: 120, left: 435 }
];

const hearts = document.querySelectorAll(".journey-heart");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupMessage = document.getElementById("popup-message");

let currentIndex = 0;

// Position hearts correctly
hearts.forEach((heart, i) => {
    heart.style.top = heartPositions[i].top + "px";
    heart.style.left = heartPositions[i].left + "px";
});

hearts.forEach((heart, index) => {
    heart.addEventListener("click", () => {
        if (index !== currentIndex) return;

        popupTitle.innerText = events[index].title;
        popupMessage.innerText = events[index].message;
        popup.classList.remove("hidden");
    });
});

const heartPath = document.getElementById("heartPath");

// Fixed heart-shaped curve
heartPath.setAttribute(
    "d",
    `
    M 300 120
    C 150 0, 0 200, 300 380
    C 600 200, 450 0, 300 120
    `
);



function closePopup() {
    popup.classList.add("hidden");

    currentIndex++;

    if (currentIndex < hearts.length) {
        hearts[currentIndex].classList.remove("hidden");
        hearts[currentIndex].classList.add("active");

      drawHeartPath(currentIndex + 1);
 // 🔥 Correct continuous drawing
const progress = (currentIndex + 1) / hearts.length;
        heartPath.style.strokeDashoffset = 1500 * (1 - progress);
    }
}


