// ---------- Digital Clock ----------
function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');
  clock.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();

// ---------- Hamburger Menu Toggle ----------
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ---------- Typing Effect ----------
const typingText = document.querySelector(".typing-text");
const message = "Hey!! I am Rahul Pandey, a Full Stack Developer";
let index = 0;

function typeEffect() {
  if (index < message.length) {
    typingText.textContent += message.charAt(index);
    index++;
    setTimeout(typeEffect, 100); // typing speed
  }
}
typeEffect();
