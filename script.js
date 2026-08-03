
/* =================================
   HANI PASSWORD SCREEN
================================= */

document.body.classList.add("locked");

const correctPassword = "12052008";

const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("birthdayPassword");
const unlockBtn = document.getElementById("unlockBtn");
const passwordError = document.getElementById("passwordError");

function unlockWebsite() {
    if (passwordInput.value === correctPassword) {
        passwordError.textContent = "Welcome, Hani ❤️";
        passwordScreen.classList.add("hidden");
        document.body.classList.remove("locked");
    } else {
        passwordError.textContent = "Apna birthday bhul gai kya? 😏❤️";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlockWebsite();
    }
});


/* ================================
   4 AUGUST — FIRST MEET GALLERY
================================ */

const cards = document.querySelectorAll(".photo-card");
const dotsBox = document.getElementById("dots");
const caption = document.getElementById("caption");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const captions = [
    "The place where one beautiful memory began. ❤️",
    "A little moment from our first meet. 🎳",
    "Blue lights, bowling and a memory I'll keep. 💙",
    "That day was simple... but special. ✨",
    "A memory that still makes me smile. 😊",
    "Our first meet — saved forever. ❤️",
    "And I'd choose that day again. 💙"
];

let current = 0;

cards.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => showPhoto(i));
    dotsBox.appendChild(dot);
});

function showPhoto(index) {
    current = (index + cards.length) % cards.length;

    cards.forEach((card, i) => {
        card.classList.toggle("active", i === current);
    });

    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
    });

    caption.textContent = captions[current];
}

prevBtn.addEventListener("click", () => showPhoto(current - 1));
nextBtn.addEventListener("click", () => showPhoto(current + 1));

/* Swipe on phone */
let startX = 0;

document.getElementById("gallery").addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
}, { passive: true });

document.getElementById("gallery").addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const distance = endX - startX;

    if (Math.abs(distance) > 50) {
        if (distance < 0) showPhoto(current + 1);
        else showPhoto(current - 1);
    }
}, { passive: true });

/* ================================
   LOVE COUNTER
   First meet: 4 August 2025
================================ */

const firstMeetDate = new Date("2025-08-04T00:00:00").getTime();

function updateCounter() {
    const now = Date.now();
    const difference = Math.max(0, now - firstMeetDate);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);
