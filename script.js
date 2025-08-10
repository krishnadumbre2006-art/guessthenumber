const numberToGuess = Math.floor(Math.random() * 100) + 1;
let guesses = 0;

const input = document.getElementById('guessInput');
const message = document.getElementById('message');
const guessBtn = document.getElementById('guessBtn');

guessBtn.addEventListener('click', checkGuess);

function checkGuess() {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "Please enter a valid number between 1 and 100.";
    return;
  }

  guesses++;

  if (guess === numberToGuess) {
    message.textContent = `🎉 Correct! You guessed the number in ${guesses} tries.`;
    input.disabled = true;
    guessBtn.disabled = true;
  } else if (guess < numberToGuess) {
    message.textContent = "⬇️Too low! Try again.";
  } else {
    message.textContent = "⬆️ Too high! Try again.";
  }

  input.value = "";
  input.focus();
}
