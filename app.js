const moves = ["rock", "paper", "scissors"];
const hands = { rock: "✊", paper: "✋", scissors: "✌️" };
const beats = { rock: "scissors", paper: "rock", scissors: "paper" };

let userScore = 0;
let computerScore = 0;
let rounds = 0;

const choices = document.querySelectorAll(".choice");
const resultSection = document.querySelector("#result");
const resultMessage = document.querySelector("#result-message");
const yourMove = document.querySelector("#your-move");
const computerMove = document.querySelector("#computer-move");
const userScoreText = document.querySelector("#user-score");
const computerScoreText = document.querySelector("#computer-score");
const roundCount = document.querySelector("#round-count");

function moveText(move) {
  return `${hands[move]} ${move[0].toUpperCase() + move.slice(1)}`;
}

function playGame(userChoice) {
  const computerChoice = moves[Math.floor(Math.random() * moves.length)];
  rounds++;

  if (userChoice === computerChoice) {
    resultMessage.textContent = "It's a draw!";
  } else if (beats[userChoice] === computerChoice) {
    userScore++;
    resultMessage.textContent = "You win!";
  } else {
    computerScore++;
    resultMessage.textContent = "Computer wins!";
  }

  choices.forEach(choice => {
    choice.classList.toggle("selected", choice.id === userChoice);
  });

  yourMove.textContent = moveText(userChoice);
  computerMove.textContent = moveText(computerChoice);
  resultSection.hidden = false;

  userScoreText.textContent = String(userScore).padStart(2, "0");
  computerScoreText.textContent = String(computerScore).padStart(2, "0");
  roundCount.textContent =
    `${rounds} ${rounds === 1 ? "ROUND" : "ROUNDS"} PLAYED`;
}

choices.forEach(choice => {
  choice.addEventListener("click", () => playGame(choice.id));
});

document.querySelector("#reset").addEventListener("click", () => {
  userScore = 0;
  computerScore = 0;
  rounds = 0;

  choices.forEach(choice => choice.classList.remove("selected"));
  resultSection.hidden = true;
  userScoreText.textContent = "00";
  computerScoreText.textContent = "00";
  roundCount.textContent = "NO ROUNDS PLAYED YET";
});