let secretNumber;
let attempts;


function initGame() {
secretNumber = Math.floor(Math.random() * 100) + 1;
attempts = 0;
document.getElementById("attempts").textContent = attempts;
document.getElementById("message").textContent = "Start guessing!";
document.getElementById("userGuess").value = "";
}


function checkGuess() {
const guess = Number(document.getElementById("userGuess").value);


if (!guess) {
document.getElementById("message").textContent = "⛔ Please enter a number!";
return;
}


attempts++;
document.getElementById("attempts").textContent = attempts;


if (guess === secretNumber) {
document.getElementById("message").textContent = `🎉 Correct! The number was ${secretNumber}`;
} else if (guess < secretNumber) {
document.getElementById("message").textContent = "📉 Too low! Try again.";
} else {
document.getElementById("message").textContent = "📈 Too high! Try again.";
}
}


document.getElementById("checkBtn").addEventListener("click", checkGuess);
document.getElementById("resetBtn").addEventListener("click", initGame);


// Start the game
initGame();