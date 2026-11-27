let randomNumber = (parseInt(Math.random() * 100 + 1));
// console.log(randomNumber);

const userInput = document.querySelector('#guessField');
const submit = document.querySelector('#subt');

const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.remaining');
const lowOrHigh = document.querySelector('.lowOrHigh');
const startOver = document.querySelector('.resultParas');

const P = document.createElement('P');

let prevGuess = [];
let numGuess = 1;
let playGame = true;

if (playGame) {
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    })
}

function validateGuess(guess){
    if (isNaN(guess)) {
        alert('please enter a valid number');
    } else if (guess < 1){
        alert('please enter a valid number');
    } else if (guess > 100){
        alert('please enter a valid number');
    } else {
        prevGuess.push(guess);
        if (numGuess === 11) {
            displayGuess(guess);
            displayMessage(`Game Over, Random Number Was ${randomNumber}`);
            endGme();
        } else { 
            displayGuess(guess);
            checkGuess(guess);
        };
    };
};

function checkGuess(guess){
    if (guess === randomNumber) {
        displayMessage(`si correcto, you guessed it right`);
        endGme();
    } else if (guess < randomNumber) {
        displayMessage(`The Number is Too Low`);
    } else if (guess > randomNumber) {
        displayMessage(`The Number is Too High`);
    }
};

function displayGuess(guess){
    userInput.value = '';
    guessSlot.innerHTML += `${guess}| `;
    numGuess++;
    remaining.innerHTML = `${10 - numGuess}`;
};

function displayMessage(message){
    lowOrHigh.innerHTML = `<h3>${message}</h3>`;
};

function endGme(){
    userInput.value = '';
    userInput.setAttribute('disabled' , '');
    P.classList.add('button');
    P.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
    startOver.appendChild(P);
    playGame = false;
    newGame()
};

function newGame(){
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function(e){
        let randomNumber = (parseInt(Math.random() * 100 + 1));
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${10 - numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(P);
        playGame = true;
    })
};