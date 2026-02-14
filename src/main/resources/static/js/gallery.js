let images = document.querySelectorAll(".gallery-img");
let currentIndex = 0;

let startX = 0;
let endX = 0;

// Show selected image
function showImage(index) {
    images.forEach(img => img.classList.remove("active"));
    images[index].classList.add("active");
}

// Touch support (mobile)
document.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

// Mouse support (desktop)
document.addEventListener("mousedown", e => {
    startX = e.clientX;
});

document.addEventListener("mouseup", e => {
    endX = e.clientX;
    handleSwipe();
});

// Swipe logic
function handleSwipe() {
    if (startX - endX > 50) {
        // Swipe left → next
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }
    else if (endX - startX > 50) {
        // Swipe right → previous
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }
}

// Initial image
showImage(currentIndex);
