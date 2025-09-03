const climber = document.getElementById("climber");
const info = document.getElementById("info");
const timerDisplay = document.getElementById("timer");
const gameHeight = 800; // ⬅️ Taller pole

let climbHeight = 0;
let gameOver = false;
let startTime = null;
let timerInterval = null;

// SPACE to climb
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !gameOver) {
    if (!startTime) startTimer();
    climb();
  }
});

// Climb higher
function climb() {
  climbHeight += 20;
  if (climbHeight >= gameHeight - 120) {
    climbHeight = gameHeight - 120;
    winGame();
  }
  updateClimber();
}

// Slide down slowly
setInterval(() => {
  if (!gameOver && climbHeight > 0) {
    climbHeight -= 5;
    if (climbHeight < 0) climbHeight = 0;
    updateClimber();
  }
}, 200);

function updateClimber() {
  climber.style.bottom = climbHeight + "px";
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    timerDisplay.textContent = `⏱️ Time: ${elapsed}s`;
  }, 100);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function winGame() {
  gameOver = true;
  stopTimer();
  const finalTime = ((Date.now() - startTime) / 1000).toFixed(1);
  info.textContent = `🎉 You reached the top in ${finalTime}s!`;
}

function resetGame() {
  climbHeight = 0;
  gameOver = false;
  climber.style.bottom = "0px";
  info.textContent = "Climb to the top before sliding down!";
  timerDisplay.textContent = "⏱️ Time: 0.0s";
  startTime = null;
  clearInterval(timerInterval);
}
