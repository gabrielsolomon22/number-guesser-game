let secretNumber;
let attemptsLeft;
let maxAttempts = 10; // You can change this for difficulty levels

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attempts = document.getElementById('attempts');
const restartBtn = document.getElementById('restartBtn');

function initGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = maxAttempts;
  message.textContent = '';
  attempts.textContent = `Attempts left: ${attemptsLeft}`;
  guessInput.value = '';
  guessInput.disabled = false;
  guessBtn.disabled = false;
  restartBtn.classList.add('hidden');
}

guessBtn.addEventListener('click', () => {
  const userGuess = Number(guessInput.value);

  // Error handling
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    message.textContent = 'Please enter a number between 1 and 100!';
    return;
  }

  attemptsLeft--;
  attempts.textContent =`Attempts left ${attemptsLeft}.`;

  if (userGuess === secretNumber) {
    message.textContent =`Correct! The number was ${secretNumber}.`;
    endGame(true);
  } else if (userGuess < secretNumber) {
    message.textContent ='Too low! Try again.';
  } else {
    message.textContent ='Too high! Try again.';
  }

  if (attemptsLeft <= 0 && userGuess !== secretNumber) {
    message.textContent =`You lost! The number was ${secretNumber}.`;
    endGame(false);
  }

  guessInput.value = '';
});

function endGame(won) {
  guessInput.disabled = true;
  guessBtn.disabled = true;
  restartBtn.classList.remove('hidden');
  restartBtn.textContent = won ? 'Play Again' : 'Try Again';
}

restartBtn.addEventListener('click', initGame);

// Start the first game
initGame();