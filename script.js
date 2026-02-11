// Elements
const envelopeContainer = document.getElementById("envelope-container");
const letterContainer   = document.getElementById("letter-container");
const letterWindow      = document.querySelector(".letter-window");
const noBtn             = document.querySelector(".no-btn");
const yesBtn            = document.querySelector(".yes-btn");
const title             = document.getElementById("letter-title");
const catImg            = document.getElementById("letter-cat");
const buttonsContainer  = document.getElementById("letter-buttons");
const finalText         = document.getElementById("final-text");

// Ensure letter starts hidden (backup in case CSS is missed)
letterContainer.style.display = "none";

// Variables for yes button growing
let yesScale = 1.0;
let dodgeCount = 0;

// Open letter when clicking anywhere on envelope screen
envelopeContainer.addEventListener("click", () => {
    envelopeContainer.style.display = "none";
    letterContainer.style.display = "flex";

    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 50);
});

// No button runs away when hovered + makes Yes grow
noBtn.addEventListener("mouseover", () => {
    const maxDistance = 240;
    const minDistance = 90;

    const distance = Math.random() * (maxDistance - minDistance) + minDistance;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.4s ease-out";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.8)`;

    // Grow Yes button slightly each time No is dodged
    yesScale += 0.22;
    yesBtn.style.transition = "transform 0.5s ease";
    yesBtn.style.transform = `scale(${yesScale})`;

    dodgeCount++;
    if (dodgeCount > 10) {
        noBtn.style.transform = "translate(0, 0) scale(1)";
        dodgeCount = 0;
    }
});

// Yes button clicked → celebration
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee! 💖";

    // Change to dancing cat (make sure you have cat_dance.gif)
    catImg.src = "cat_dance.gif";

    letterWindow.classList.add("final");

    // Hide buttons
    buttonsContainer.style.display = "none";

    // Show date message
    finalText.style.display = "block";

    // Make cat a bit bigger for fun
    catImg.style.width = "260px";
});