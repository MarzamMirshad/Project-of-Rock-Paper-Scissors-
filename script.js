let humanScore = 0;
let computerScore = 0;
let gameOver = false;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

function playRound(playerChoice) {
    if (gameOver) return; // stop the game after 5 points

    const computerChoice = getComputerChoice();
    let result = "";

    if (playerChoice === computerChoice) {
        result = `Tie! You both chose ${playerChoice}`;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        result = `You Win! ${playerChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        result = `You Lose! ${computerChoice} beats ${playerChoice}`;
    }

    // Update UI
    document.getElementById("round-result").textContent = result;
    document.getElementById("score").textContent =
        `You: ${humanScore} | Computer: ${computerScore}`;

    // Check for winner
    if (humanScore === 5 || computerScore === 5) {
        endGame();
    }
}

function endGame() {
    gameOver = true;
    const final = document.getElementById("final-result");

    if (humanScore > computerScore) {
        final.textContent = "🎉 You Won The Game!";
        final.style.color = "green";
    } else {
        final.textContent = "😢 Computer Won The Game!";
        final.style.color = "red";
    }

    // Disable buttons so user can't continue
    document.querySelectorAll("button").forEach(btn => btn.disabled = true);
}

// Add button listeners
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        const choice = btn.getAttribute("data-choice");
        playRound(choice);
    });
});
