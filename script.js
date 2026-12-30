
const playerHand = document.getElementById("playerHand");
const computerHand = document.getElementById("computerHand");
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const playerMove = document.getElementById("playerMove");
const computerMove = document.getElementById("computerMove");
const countdown = document.getElementById("countdown");
const result = document.getElementById("result");
const resultMessage = document.getElementById("resultMessage");
const totalRoundsDisplay = document.getElementById("totalRounds");
const winRateDisplay = document.getElementById("winRate");
const streakDisplay = document.getElementById("streak");
const historyList = document.getElementById("historyList");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("resetBtn");

let playerScore = 0;
let computerScore = 0;
let totalRounds = 0;
let currentStreak = 0;
let isPlaying = false;

const hands = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function findWinner(player, computer) {
    if (player === computer) {
        return "tie";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}

function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function playGame(playerChoice) {
    if (isPlaying) {
        return;
    }

    isPlaying = true;

    choiceButtons.forEach(button => {
        button.disabled = true;
    });

    resetBtn.disabled = true;

    playerHand.textContent = "✊";
    computerHand.textContent = "✊";

    playerMove.textContent = "Ready...";
    computerMove.textContent = "Thinking...";

    result.textContent = "GET READY!";
    resultMessage.textContent = "The battle is about to begin!";

    playerHand.classList.remove("revealing");
    computerHand.classList.remove("revealing");

    playerHand.classList.add("shaking");
    computerHand.classList.add("shaking");

    for (let number = 3; number >= 1; number--) {
        countdown.textContent = number;
        await wait(650);
    }

    countdown.textContent = "FIGHT!";

    const computerChoice = getComputerChoice();

    playerHand.classList.remove("shaking");
    computerHand.classList.remove("shaking");

    playerHand.textContent = hands[playerChoice];
    computerHand.textContent = hands[computerChoice];

    playerMove.textContent = "You chose " + playerChoice;
    computerMove.textContent = "Robot chose " + computerChoice;

    playerHand.classList.add("revealing");
    computerHand.classList.add("revealing");

    const gameResult = findWinner(playerChoice, computerChoice);

    totalRounds++;

    if (gameResult === "win") {
        playerScore++;
        currentStreak++;

        result.textContent = "🎉 YOU WIN!";
        resultMessage.textContent = "Amazing! You defeated the robot!";
    } else if (gameResult === "lose") {
        computerScore++;
        currentStreak = 0;

        result.textContent = "🤖 ROBOT WINS!";
        resultMessage.textContent = "Oops! The robot defeated you. Try again!";
    } else {
        currentStreak = 0;

        result.textContent = "🤝 IT'S A TIE!";
        resultMessage.textContent = "Both selected the same move. Try again!";
    }

    updateScoreboard();
    addHistory(playerChoice, computerChoice, gameResult);

    isPlaying = false;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

    resetBtn.disabled = false;
}

function updateScoreboard() {
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    totalRoundsDisplay.textContent = totalRounds;

    const winRate = totalRounds === 0
        ? 0
        : Math.round((playerScore / totalRounds) * 100);

    winRateDisplay.textContent = winRate + "%";
    streakDisplay.textContent = currentStreak;
}

function addHistory(player, computer, gameResult) {
    if (totalRounds === 1) {
        historyList.innerHTML = "";
    }

    const historyItem = document.createElement("li");

    let status = "";

    if (gameResult === "win") {
        status = "🏆 You won";
    } else if (gameResult === "lose") {
        status = "🤖 Robot won";
    } else {
        status = "🤝 Tie";
    }

    historyItem.textContent =
        `Round ${totalRounds}: You: ${player} | Robot: ${computer} | ${status}`;

    historyList.prepend(historyItem);

    while (historyList.children.length > 5) {
        historyList.removeChild(historyList.lastElementChild);
    }
}

choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });
});

function resetGame() {
    if (isPlaying) {
        return;
    }

    playerScore = 0;
    computerScore = 0;
    totalRounds = 0;
    currentStreak = 0;

    playerHand.textContent = "✊";
    computerHand.textContent = "✊";

    playerHand.classList.remove("shaking", "revealing");
    computerHand.classList.remove("shaking", "revealing");

    playerMove.textContent = "Ready to fight!";
    computerMove.textContent = "Waiting...";

    countdown.textContent = "READY?";

    result.textContent = "MAKE YOUR MOVE!";
    resultMessage.textContent =
        "Choose your weapon and challenge the robot.";

    historyList.innerHTML =
        "<li>No battles yet. Start playing!</li>";

    updateScoreboard();
}

resetBtn.addEventListener("click", resetGame);
