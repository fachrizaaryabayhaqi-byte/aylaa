// Function to show image in modal
function showImage(src) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    modal.style.display = 'block';
    modalImg.src = src;
}

// Function to close modal
function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Optional: Add some animations or effects
document.addEventListener('DOMContentLoaded', function() {
    // Add heart rain effect or something romantic
    const body = document.body;
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animation = 'fall 5s linear infinite';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        body.appendChild(heart);
    }
});

// CSS animation for falling hearts (add to CSS if needed, but since it's JS, we can add it here)
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(100vh);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);