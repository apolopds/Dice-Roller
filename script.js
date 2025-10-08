// Dice Roller Game
let rollCount = 0;

const dice = document.getElementById("dice");
const result = document.getElementById("result");
const message = document.getElementById("message");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

// 🎲 Function to roll the dice
function rollDice() {
  // Generate a random number from 1 to 6
  const randomNum = Math.floor(Math.random() * 6) + 1;
  rollCount++;

  // Conditional: check if player rolled a 6
  if (randomNum === 6) {
    message.textContent = "You rolled a 6! You win ninja, Kaon KINUMO!";
    dice.style.transform = "rotate(360deg)";
  } else {
    message.textContent = "You rolled a " + randomNum + ". Try again!";
    dice.style.transform = "rotate(-360deg)";
  }

  // Show result on screen (DOM Manipulation)
  result.textContent = "You got: " + randomNum;
  dice.textContent = randomNum;

  // Loop example: Log 3 roll attempts
  for (let i = 1; i <= 3; i++) {
    console.log("Roll attempt #" + i);
  }
}

// 🔄 Function to reset game
function resetGame() {
  rollCount = 0;
  dice.textContent = "🎲";
  result.textContent = "Roll the dice!";
  message.textContent = "Try to roll a 6 to win!";
}

// 🎯 Event listeners
rollBtn.addEventListener("click", rollDice);
resetBtn.addEventListener("click", resetGame);