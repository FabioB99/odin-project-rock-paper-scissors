function getComputerChoice() {
    const getRandomInt = (max) => Math.floor(Math.random() * max);
    let number = getRandomInt(3);

    if (number === 0) {
        return "rock";
    } else if (number === 1) {
        return "paper";
    } else {
        return "scissors"
    }
}

function capitalizeFirstLetter(word) {
    return word.charAt(0).toUpperCase() + word.slice(1)
}

function createWinMessage(humanChoice, computerChoice) {
    let humanChoiceCapitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    let computerChoiceCapitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

    if (humanChoice === "rock" || humanChoice === "paper") {
        return `You win! ${humanChoiceCapitalized} beats ${computerChoiceCapitalized}!`;
    } else {
        return `You win! ${humanChoiceCapitalized} beat ${computerChoiceCapitalized}!`;
    }
}

function createLossMessage(humanChoice, computerChoice) {
    let humanChoiceCapitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    let computerChoiceCapitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

    if (computerChoice === "scissors") {
        return `You lose! ${computerChoiceCapitalized} beat ${humanChoiceCapitalized}!`;
    } else {
        return `You lose! ${computerChoiceCapitalized} beats ${humanChoiceCapitalized}!`;
    }
}

function displayTextOnScreen(text, isScoreMessage) {
    const results = document.querySelector(".results");
    const para = document.createElement("p");
    para.textContent = text;

    if (isScoreMessage == true) { para.classList.add("win-msg") };
    results.appendChild(para);

}

function displayGameOverMsg(text) {
    const results = document.querySelector(".results");
    const para = document.createElement("p");
    para.textContent = text;
    para.classList.add("game-over-msg");
    results.appendChild(para);
}

function updatePlayerScore(score) {
    const humanScore = document.querySelector(".human-score")
    humanScore.textContent = `0${score}`;
}

function updateComputerScore(score) {
    const computerScore = document.querySelector(".computer-score")
    computerScore.textContent = `0${score}`;
}


function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    let humanSelection = "";
    let computerSelection = "";
    const numberOfRounds = 5;


    function playRound(humanChoice, computerChoice) {
        displayTextOnScreen(`You chose ${capitalizeFirstLetter(humanChoice)} and the computer chose ${capitalizeFirstLetter(computerChoice)}.`, false);

        if (humanChoice === computerChoice) {
            displayTextOnScreen(`No one wins! Both chose ${capitalizeFirstLetter(humanChoice)}!`, true)

        } else if (
            humanChoice === "rock" && computerChoice === "scissors" ||
            humanChoice === "paper" && computerChoice === "rock" ||
            humanChoice === "scissors" && computerChoice === "paper") {
            displayTextOnScreen(createWinMessage(humanChoice, computerChoice), true)

            humanScore++;
            updatePlayerScore(humanScore);

        } else {
            displayTextOnScreen(createLossMessage(humanChoice, computerChoice), true);
            computerScore++;
            updateComputerScore(computerScore);
        }

        if (humanScore == 5 || computerScore == 5) {
            if (humanScore > computerScore) {
                displayGameOverMsg("Game Over! Congratulations, you won!");
            } else {
                displayGameOverMsg("Game Over! You lost!");
            }
            
        }
    }

    const buttons = document.querySelector(".buttons");

    buttons.addEventListener("click", (event) => {
        let target = event.target;
        let computerChoice = getComputerChoice();

        switch (target.id) {
            case "rock":
                playRound("rock", computerChoice);
                break;
            case "paper":
                playRound("paper", computerChoice);
                break;
            case "scissors":
                playRound("scissors", computerChoice);
                break;
        }
    })
}


playGame();
