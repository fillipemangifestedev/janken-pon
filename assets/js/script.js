console.log('Js carregando');

// variables - button
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorBtn = document.getElementById('scissor');

// variables - game result
const gameResult = document.querySelector('.game-result');

// variables - player score
const playerResult = document.querySelector('.score-victory');

// variables - machine score
const machineResult = document.querySelector('.score-defeat');

// variables - Scoreboard
let victory = 0
let defeat = 0

// function
function gameStart(choosePlayer) {
    // machine move
    const option = ["rock", "paper", "scissor"];
    const raffle = Math.floor(Math.random() * option.length);
    const chooseMachine = option[raffle];

    // Rules
    if (choosePlayer === chooseMachine) {
        gameResult.textContent = "Empate!";

    } else if (
        (choosePlayer === "rock" && chooseMachine === "scissor") ||
        (choosePlayer === "paper" && chooseMachine === "rock") ||
        (choosePlayer === "scissor" && chooseMachine === "paper")

    ) {
        gameResult.textContent = "Você venceu!";
        victory++;
        playerResult.textContent = victory;

    } else {
        gameResult.textContent = "O computador venceu!";
        defeat++;
        machineResult.textContent = defeat;
    }
}

// events
rockBtn.addEventListener('click', () => gameStart("rock"));
paperBtn.addEventListener('click', () => gameStart("paper"));
scissorBtn.addEventListener('click', () => gameStart("scissor"));