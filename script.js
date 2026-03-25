function getComputerChoice() {
    let number = getRandomInt(3);

    if (number === 0) {
        return "rock";
    } else if (number === 1) {
        return "paper";
    } else {
        return "scissors"
    }
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}


function displayWinMessage(humanChoice, computerChoice) {
    let humanChoiceCapitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    let computerChoiceCapitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

    if (humanChoice === "rock" || humanChoice === "paper") {
        console.log(`You win! ${humanChoiceCapitalized} beats ${computerChoiceCapitalized}!`);
    } else {
        console.log(`You win! ${humanChoiceCapitalized} beat ${computerChoiceCapitalized}!`);
    }
}

function displayLossMessage(humanChoice, computerChoice) {
    let humanChoiceCapitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    let computerChoiceCapitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

    if (computerChoice === "scissors") {
        console.log(`You lose! ${computerChoiceCapitalized} beat ${humanChoiceCapitalized}!`);
    } else {
        console.log(`You lose! ${computerChoiceCapitalized} beats ${humanChoiceCapitalized}!`);
    }
}


function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    let humanSelection = "";
    let computerSelection = "";
    const numberOfRounds = 5;


    function playRound(humanChoice, computerChoice) {
        console.log(`The computer chose ${computerChoice}`);

        if (humanChoice === computerChoice) {
            console.log(`No one wins! Both chose ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)}!`);

        } else if (
            humanChoice === "rock" && computerChoice === "scissors" ||
            humanChoice === "paper" && computerChoice === "rock" ||
            humanChoice === "scissors" && computerChoice === "paper") {
            displayWinMessage(humanChoice, computerChoice);
            humanScore++;
        } else {
            displayLossMessage(humanChoice, computerChoice);
            computerScore++;
        }
    }

    const buttons = document.querySelector("#buttons");

    buttons.addEventListener("click", (event) => {
        let target = event.target;
        let computerChoice = getComputerChoice();

        switch (target.id) {
            case "rock":
                console.log("rock");
                playRound("rock", computerChoice);
                break;
            case "paper":
                console.log("paper");
                playRound("paper", computerChoice);
                break;
            case "scissors":
                console.log("scissors");
                playRound("scissors", computerChoice);
                break;
        }
    })
}


playGame();
