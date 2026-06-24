let humanScore = 0,
  comScore = 0;

function getHumanChoice() {
  return prompt("Enter your choice:");
}

function getComChoice() {
  let COMRandomNumber = Math.random() * 3;
  return COMRandomNumber < 1
    ? "rock"
    : COMRandomNumber < 2
      ? "paper"
      : "scissors";
}

function playRound() {
  let winner = decideWinner(getHumanChoice(), getComChoice());
  if (winner == "tie") {
    playRound();
  } else {
    return winner;
  }
}

function decideWinner(humanChoice, computerChoice) {
  humanChoiceLowerCase = humanChoice.toLowerCase();
  let winner;
  if (
    (humanChoice == "rock" && computerChoice == "scissors") ||
    (humanChoice == "scissors" && computerChoice == "paper") ||
    (humanChoice == "paper" && computerChoice == "rock")
  ) {
    winner = "human";
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else if (
    (computerChoice == "rock" && humanChoice == "scissors") ||
    (computerChoice == "scissors" && humanChoice == "paper") ||
    (computerChoice == "paper" && humanChoice == "rock")
  ) {
    winner = "computer";
    console.log(`Computer wins! ${computerChoice} beats ${humanChoice}`);
  } else {
    winner = "tie";
  }
  return winner;
}

for (let i = 0; i < 5; i++) {
  if (playRound() == "human") {
    humanScore++;
  } else {
    comScore++;
  }
  console.log(`Your score ${humanScore}`);
  console.log(`Computer score ${comScore}`);
  if (humanScore == 3) {
    break;
  } else if (comScore == 3) {
    break;
  }
}
