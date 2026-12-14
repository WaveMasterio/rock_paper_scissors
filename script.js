let humanScore = 0
let computerScore = 0

const resultDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");
const winnerDiv = document.querySelector("#winner");

function getComputerChoice(){
    choice = Math.floor(Math.random() * 3)
    if (choice === 0){
        return "rock"
    }
    else if (choice === 1){
        return "paper"
    }
    else{
        return "scissors"
    }
}

function playRound(humanChoice, computerChoice){

    if (humanScore === 5 || computerScore === 5) return;

    humanChoice = humanChoice.toLowerCase()
    computerChoice = computerChoice.toLowerCase()
    if (humanChoice === computerChoice){
        resultDiv.textContent = ("You draw!")
    }
    else if (humanChoice === "paper" && computerChoice === "rock"){
        resultDiv.textContent =("You win! Paper beats Rock.")
        humanScore ++
    }
    else if (humanChoice === "scissors" && computerChoice === "paper"){
        resultDiv.textContent = ("You win! Scissors beats Paper.")
        humanScore++
    }
    else if (humanChoice === "rock" && computerChoice === "scissors"){
        resultDiv.textContent = ("You win! Rock beats Scissors.")
        humanScore++
    }
    else{
        resultDiv.textContent = (`You lose! ${computerChoice} beats ${humanChoice}.`);
        computerScore++;
    }

    scoreDiv.textContent = `Computer : Human — ${computerScore} : ${humanScore}`;

    if (humanScore === 5) {
        winnerDiv.textContent = "You won the game!";
    } else if (computerScore === 5) {
        winnerDiv.textContent = "The computer won the game!";
    }
}

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

rockBtn.addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});

scissorsBtn.addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});
