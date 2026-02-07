const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const colors = [
  "#FF6633",
  "#FFB399",
  "#FF33FF",
  "#FFFF99",
  "#00B3E6",
  "#E6B333",
  "#3366E6",
  "#999966",
  "#99FF99",
  "#B34D4D",
  "#80B300",
  "#809900",
  "#E6B3B3",
  "#66994D",
  "#FF6633",
  "#FFB399",
  "#FF33FF",
  "#FFFF99",
  "#00B3E6",
  "#E6B333",
  "#3366E6",
  "#999966",
  "#99FF99",
  "#B34D4D",
  "#80B300",
  "#809900",
]; // More colors for better variety

let targetLetter = "";
let score = 0;
let gameInterval;
let gameRunning = false;
let lettersOnScreen = []; // Stores objects with letterElement, dx, dy

// DOM Elements
const targetLetterDisplay = document.getElementById("target-letter");
const scoreDisplay = document.getElementById("score");
const matchingArea = document.getElementById("matching-area");
const startButton = document.getElementById("start-button");

// Game area dimensions
let matchingAreaWidth = matchingArea.offsetWidth;
let matchingAreaHeight = matchingArea.offsetHeight;

// Helper functions
function generateRandomLetter() {
  return alphabet[Math.floor(Math.random() * alphabet.length)];
}

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function createMovingLetter(letter) {
  const letterElement = document.createElement("div");
  letterElement.classList.add("moving-letter");
  letterElement.textContent = letter;
  letterElement.style.backgroundColor = getRandomColor();

  // Random initial position
  letterElement.style.left =
    Math.random() * (matchingAreaWidth - 60) + "px"; // 60 is letter width
  letterElement.style.top =
    Math.random() * (matchingAreaHeight - 60) + "px"; // 60 is letter height

  // Random direction and speed
  const speed = 1 + Math.random() * 2; // Speed between 1 and 3
  const angle = Math.random() * 2 * Math.PI; // Random angle in radians
  const dx = speed * Math.cos(angle);
  const dy = speed * Math.sin(angle);

  matchingArea.appendChild(letterElement);
  lettersOnScreen.push({ letterElement, dx, dy });

  letterElement.addEventListener("click", handleLetterClick);
  letterElement.addEventListener("touchend", handleLetterClick); // For touch devices
}

function handleLetterClick(event) {
  if (!gameRunning) return;

  const clickedLetter = event.target.textContent;

  if (clickedLetter === targetLetter) {
    score++;
    scoreDisplay.textContent = score;

    // Remove the clicked letter
    const index = lettersOnScreen.findIndex(
      (item) => item.letterElement === event.target
    );
    if (index > -1) {
      matchingArea.removeChild(event.target);
      lettersOnScreen.splice(index, 1);
    }

    // Generate new target letter
    targetLetter = generateRandomLetter();
    targetLetterDisplay.textContent = targetLetter;

    // Add a new random letter to replace the removed one
    createMovingLetter(generateRandomLetter());
  }
}

function moveLetters() {
  lettersOnScreen.forEach((item) => {
    const { letterElement, dx, dy } = item;
    let currentLeft = parseFloat(letterElement.style.left);
    let currentTop = parseFloat(letterElement.style.top);

    currentLeft += dx;
    currentTop += dy;

    // Boundary checks and wrap-around
    if (currentLeft + 60 < 0) currentLeft = matchingAreaWidth;
    else if (currentLeft > matchingAreaWidth) currentLeft = -60;

    if (currentTop + 60 < 0) currentTop = matchingAreaHeight;
    else if (currentTop > matchingAreaHeight) currentTop = -60;

    letterElement.style.left = currentLeft + "px";
    letterElement.style.top = currentTop + "px";
  });
}

function startGame() {
  score = 0;
  scoreDisplay.textContent = score;
  gameRunning = true;
  startButton.style.display = "none";
  matchingArea.innerHTML = ""; // Clear any previous letters
  lettersOnScreen = [];

  // Update dimensions in case window resized
  matchingAreaWidth = matchingArea.offsetWidth;
  matchingAreaHeight = matchingArea.offsetHeight;

  // Initialize all 26 letters in the matching area
  alphabet.forEach((letter) => createMovingLetter(letter));

  targetLetter = generateRandomLetter();
  targetLetterDisplay.textContent = targetLetter;

  // Start moving letters
  gameInterval = setInterval(moveLetters, 50); // Move every 50ms
}

// Event Listeners
startButton.addEventListener("click", startGame);

// Initial setup (optional, e.g., if you want the start button to be immediately visible)
// Or wait for user to click start
// For a game that needs to be touch-friendly, we should make sure the elements are appropriately sized and responsive.
