let currentSlide = 0;
let carouselTimer = null;
let countdownInterval = null;
let envelopeOpened = false;

const weddingDate = new Date(
"2027-01-06T10:00:00+01:00"
).getTime();

function openEnvelope() {
if (envelopeOpened) return;

envelopeOpened = true;

const envelope = document.querySelector(".envelope");
const invitation = document.getElementById("invite");

envelope.classList.add("opened");
invitation.style.display = "block";

// Play music after the guest opens the invitation
const audio = document.getElementById("weddingMusic");

audio.play().catch(error => {
console.log("Music playback requires user interaction:", error);
});

// Start the photo slideshow
startCarousel();
}

function startCarousel() {
const slides = document.querySelectorAll("#carousel .slide");

currentSlide = 0;

document.getElementById("carousel").style.display = "block";

showSlide();

carouselTimer = setInterval(() => {
currentSlide++;

if (currentSlide >= slides.length) {
clearInterval(carouselTimer);
showWeddingDetails();
return;
}

showSlide();
}, 3500);
}

function showSlide() {
const slides = document.querySelectorAll("#carousel .slide");

slides.forEach((slide, index) => {
slide.style.display =
index === currentSlide ? "block" : "none";
});
}

function showWeddingDetails() {
document.getElementById("carousel").style.display = "none";

document.getElementById("weddingDetails").style.display = "block";

startCountdown();
}

function startCountdown() {
updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
const now = Date.now();
const difference = weddingDate - now;

if (difference <= 0) {
clearInterval(countdownInterval);

document.getElementById("countdown").innerHTML =
"<h2>Today is our forever! ❤️</h2>";

document.getElementById("countdown").style.display = "block";

document.getElementById("finalMessage").textContent =
"Today, we say I DO! ❤️";

return;
}

const days = Math.floor(
difference / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
(difference / (1000 * 60 * 60)) % 24
);

const minutes = Math.floor(
(difference / (1000 * 60)) % 60
);

const seconds = Math.floor(
(difference / 1000) % 60
);

document.getElementById("days").textContent =
String(days).padStart(2, "0");

document.getElementById("hours").textContent =
String(hours).padStart(2, "0");

document.getElementById("minutes").textContent =
String(minutes).padStart(2, "0");

document.getElementById("seconds").textContent =
String(seconds).padStart(2, "0");
}

// Swipe navigation for the photo slideshow

let touchStartX = 0;

const carousel = document.getElementById("carousel");

carousel.addEventListener("touchstart", function(event) {
touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

carousel.addEventListener("touchend", function(event) {
if (!envelopeOpened) return;

const touchEndX = event.changedTouches[0].screenX;
const difference = touchStartX - touchEndX;

if (Math.abs(difference) < 50) return;

const slides = document.querySelectorAll("#carousel .slide");

if (difference > 0 && currentSlide < slides.length - 1) {
currentSlide++;
} else if (difference < 0 && currentSlide > 0) {
currentSlide--;
} else {
return;
}

// Reset automatic slideshow timer after a swipe
clearInterval(carouselTimer);

showSlide();

carouselTimer = setInterval(() => {
currentSlide++;

if (currentSlide >= slides.length) {
clearInterval(carouselTimer);
showWeddingDetails();
return;
}

showSlide();
}, 3500);

}, { passive: true });

// RSVP button

function rsvp() {
alert(
"Thank you for celebrating with Michael and Mirabel! " +
"Please contact the couple to confirm your attendance."
);
}

