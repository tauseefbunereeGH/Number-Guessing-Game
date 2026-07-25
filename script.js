let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

guessBtn.addEventListener("click", checkGuess);

restartBtn.addEventListener("click", restartGame);

function checkGuess() {

    const guess = Number(guessInput.value);

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 100";
        return;
    }

    attempts++;
    attemptsText.textContent = attempts;

    if (guess === secretNumber) {
        message.textContent = "🎉 Correct! You won!";
    }
    else if (guess < secretNumber) {
        message.textContent = "Too Low!";
    }
    else {
        message.textContent = "Too High!";
    }

    guessInput.value = "";
}

function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    attemptsText.textContent = 0;
    message.textContent = "";
    guessInput.value = "";
}