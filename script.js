// OPEN THE INVITATION

function openInvitation() {
const envelope = document.getElementById("envelope");
const screen = document.getElementById("envelopeScreen");
const website = document.getElementById("website");
const audio = document.getElementById("weddingMusic");

if (audio) {
audio.currentTime = 0;
audio.play().catch(error => console.log("Music playback failed:", error));
}

envelope.classList.add("open");

setTimeout(() => {
screen.classList.add("hide");
website.classList.add("show");
document.body.style.overflow = "auto";
startCountdown();
}, 1100);
}

// COUNTDOWN TO THE WEDDING
// Nigeria time is UTC +1

function startCountdown() {
const weddingDate = new Date("2027-01-06T10:00:00+01:00").getTime();

function updateCountdown() {
const now = new Date().getTime();
const distance = weddingDate - now;

if (distance <= 0) {
document.getElementById("days").textContent = "00";
document.getElementById("hours").textContent = "00";
document.getElementById("minutes").textContent = "00";
document.getElementById("seconds").textContent = "00";

document.querySelector(".countdown-section h2").textContent =
"Today is our forever!";

clearInterval(countdownInterval);
return;
}

const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor(
(distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
);
const minutes = Math.floor(
(distance % (1000 * 60 * 60)) / (1000 * 60)
);
const seconds = Math.floor(
(distance % (1000 * 60)) / 1000
);

document.getElementById("days").textContent = days;
document.getElementById("hours").textContent = String(hours).padStart(2, "0");
document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
const countdownInterval = setInterval(updateCountdown, 1000);
}

// START AT THE TOP WHEN THE WEBSITE OPENS

document.body.style.overflow = "hidden";

