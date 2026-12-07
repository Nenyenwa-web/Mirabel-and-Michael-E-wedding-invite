// OPEN THE INVITATION
let invitationOpened = false;

function openInvitation() {
  if (invitationOpened) return;
  invitationOpened = true;

  const envelope = document.getElementById("envelope");
  const screen = document.getElementById("envelopeScreen");
  const website = document.getElementById("website");
  const audio = document.getElementById("weddingMusic");

  if (envelope) envelope.classList.add("open");

  // The MP3 should already be trimmed to begin at the desired part of the song.
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(error => {
      console.log("Music playback could not start:", error);
    });
  }

  window.setTimeout(() => {
    if (screen) screen.classList.add("hide");
    if (website) website.classList.add("show");
    document.body.style.overflow = "auto";
    startCountdown();
  }, 1100);
}

// COUNTDOWN TO THE WEDDING — Nigeria time (UTC +1)
let countdownInterval = null;

function startCountdown() {
  const weddingDate = new Date("2027-01-06T10:00:00+01:00").getTime();

  function updateCountdown() {
    const now = Date.now();
    const distance = weddingDate - now;

    if (distance <= 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";

      const heading = document.querySelector(".countdown-section h2");
      if (heading) heading.textContent = "Today is our forever!";

      if (countdownInterval !== null) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }

  if (countdownInterval !== null) clearInterval(countdownInterval);
  updateCountdown();

  if (Date.now() < weddingDate) {
    countdownInterval = setInterval(updateCountdown, 1000);
  }
}

// PHOTO CAROUSEL
function setupGalleryCarousel() {
  const gallery = document.getElementById("weddingGallery");
  const dotsContainer = document.getElementById("galleryDots");
  const previousButton = document.getElementById("galleryPrev");
  const nextButton = document.getElementById("galleryNext");
  const viewport = document.querySelector(".gallery-viewport");

  if (!gallery || !dotsContainer || !previousButton || !nextButton || !viewport) return;

  const pictures = Array.from(gallery.querySelectorAll("img"));
  const totalPictures = pictures.length;
  if (totalPictures === 0) return;

  let currentPicture = 0;
  let carouselTimer = null;

  dotsContainer.innerHTML = "";

  function showPicture(index) {
    currentPicture = (index + totalPictures) % totalPictures;
    gallery.style.transform = `translateX(-${currentPicture * 100}%)`;

    const dots = dotsContainer.querySelectorAll(".gallery-dot");
    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === currentPicture;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  pictures.forEach((picture, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-dot";
    dot.setAttribute("aria-label", `Show picture ${index + 1}`);
    dot.addEventListener("click", () => {
      showPicture(index);
      restartCarousel();
    });
    dotsContainer.appendChild(dot);
  });

  function nextPicture() {
    showPicture(currentPicture + 1);
  }

  function previousPicture() {
    showPicture(currentPicture - 1);
  }

  function stopCarousel() {
    if (carouselTimer !== null) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  function startCarousel() {
    stopCarousel();
    carouselTimer = setInterval(nextPicture, 4000);
  }

  function restartCarousel() {
    startCarousel();
  }

  nextButton.addEventListener("click", () => {
    nextPicture();
    restartCarousel();
  });

  previousButton.addEventListener("click", () => {
    previousPicture();
    restartCarousel();
  });

  // Pause while a visitor is interacting with the gallery.
  viewport.addEventListener("mouseenter", stopCarousel);
  viewport.addEventListener("mouseleave", startCarousel);
  viewport.addEventListener("focusin", stopCarousel);
  viewport.addEventListener("focusout", startCarousel);

  showPicture(0);
  startCarousel();
}

// The script is loaded at the end of the page, so the gallery exists here.
document.body.style.overflow = "hidden";
setupGalleryCarousel();

/* OUR LITTLE PUZZLE */
(() => {
const board = document.getElementById("puzzleBoard");
const message = document.getElementById("puzzleMessage");
const resetButton = document.getElementById("puzzleReset");

if (!board || !message || !resetButton) return;

let pieces = [];
let selectedIndex = null;
let moves = 0;
let puzzleSolved = false;

// Read the actual dimensions of the original photograph.
const puzzleImage = new Image();
puzzleImage.src = "images/puzzle.png";

function startPuzzle() {
if (!puzzleImage.naturalWidth || !puzzleImage.naturalHeight) {
message.textContent = "Sorry, the puzzle picture could not be loaded.";
return;
}

// Keep the puzzle in the photograph's original proportions.
board.style.aspectRatio =
`${puzzleImage.naturalWidth} / ${puzzleImage.naturalHeight}`;

shufflePieces();
}

function shufflePieces() {
board.classList.remove("solved");
puzzleSolved = false;

pieces = [0, 1, 2, 3, 4, 5, 6, 7, 8];

// Shuffle the nine pieces.
for (let i = pieces.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[pieces[i], pieces[j]] = [pieces[j], pieces[i]];
}

// Prevent the puzzle from starting already solved.
if (pieces.every((piece, index) => piece === index)) {
[pieces[0], pieces[1]] = [pieces[1], pieces[0]];
}

selectedIndex = null;
moves = 0;

message.textContent =
"Tap one piece, then another, to swap them and complete our picture.";

renderPuzzle();
}

function renderPuzzle() {
board.innerHTML = "";

pieces.forEach((piece, index) => {
const tile = document.createElement("button");

tile.type = "button";
tile.className = "puzzle-tile";
tile.setAttribute("aria-label", `Puzzle piece ${piece + 1}`);

const column = piece % 3;
const row = Math.floor(piece / 3);

tile.style.backgroundPosition =
`${column * 50}% ${row * 50}%`;

if (selectedIndex === index) {
tile.classList.add("selected");
}

tile.addEventListener("click", () => handleTileClick(index));

board.appendChild(tile);
});
}

function handleTileClick(index) {
if (puzzleSolved) return;

if (selectedIndex === null) {
selectedIndex = index;
message.textContent =
"Now choose the piece you want to swap with.";
renderPuzzle();
return;
}

if (selectedIndex === index) {
selectedIndex = null;
renderPuzzle();
return;
}

// Swap the selected pieces.
[pieces[selectedIndex], pieces[index]] =
[pieces[index], pieces[selectedIndex]];

selectedIndex = null;
moves++;

if (pieces.every((piece, position) => piece === position)) {
revealCompletedPicture();
return;
}

message.textContent = `Beautiful! Keep going. Moves: ${moves}`;
renderPuzzle();
}

function revealCompletedPicture() {
puzzleSolved = true;

// Remove the puzzle pieces and reveal the original photograph.
board.classList.add("solved");
board.innerHTML = "";

const completedImage = document.createElement("img");
completedImage.src = "images/puzzle.png";
completedImage.alt = "Mirabel and Michael";
completedImage.className = "puzzle-complete-image";

board.appendChild(completedImage);

message.textContent =
"You did it! ❤️ One picture, two hearts, one beautiful journey. We can't wait to celebrate with you!";
}

resetButton.addEventListener("click", shufflePieces);

if (puzzleImage.complete && puzzleImage.naturalWidth) {
startPuzzle();
} else {
puzzleImage.onload = startPuzzle;
puzzleImage.onerror = () => {
message.textContent =
"Sorry, we couldn't load our puzzle picture. Please try again later.";
};
}
})();