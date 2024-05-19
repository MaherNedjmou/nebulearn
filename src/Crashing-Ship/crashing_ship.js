
const wordList = [
    {
        word: 'react',
        hint: 'A library for building user interfaces'
    },
    {
        word: 'jaaj',
        hint: 'YTP famous word'
    },
    {
        word: 'totoro',
        hint: 'Anime character'
    },
    {
        word: 'ashley',
        hint: 'Resident Evil 4 character'
    },
    {
        word: 'hiin',
        hint: 'The word of Richelieu'
    }
]

const spaceshipImage = document.querySelector('.ship-box img');
const keyboardDiv = document.querySelector('.keyboard');
const wordDisplay = document.querySelector('.word-display');
const guessesText = document.querySelector('.guesses-text b');
const gameModal = document.querySelector('.game-modal');
const playAgainBtn = document.querySelector('.play-again')
const scoreDisplay = document.querySelector('.score-display');
const finalScore = document.querySelector('.final-score');
const highScore = document.querySelector('.high-score');

let currentWord; 
let wrongGuessCount = 0;
correctLetters = [];
const maxGuesses = 4;

let score = 0;
let savedHighScore = sessionStorage.getItem("highScoreShip");

let timer= 200;
let timerInterval;

const resetGame =  () => {
    correctLetters = [];
    keyboardDiv.querySelectorAll("button").forEach( btn => btn.disabled = false)
    spaceshipImage.src = `./Assets/Main Ship - ${wrongGuessCount}.png`;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    wordDisplay.innerHTML = currentWord.split('').map(() => `<li class="letter"></li>`).join('');
    highScore.innerText = `Previous High Score: ${savedHighScore}`
    gameModal.classList.remove('show');
}


const gameOver = (isVectory) => {
    clearInterval(timerInterval)
    setTimeout(() => {
        gameModal.classList.add('show');
    }, 300)
    if (savedHighScore) {
        savedHighScore = parseInt(savedHighScore); 
    } else {
        savedHighScore = 0; 
    }
    if (score > savedHighScore) {
        sessionStorage.setItem("highScoreShip", score);
    }
}

const updateTimer = () => {
    timer--;
    const timerDisplay = document.querySelector('.timer'); 
    timerDisplay.innerText = `Time Remaining: ${timer}`;

    if (timer === 0) {
        clearInterval(timerInterval);
        gameOver(false); 
    }
};

const initGame = (button, clickedLetter) => {
    if(currentWord.includes(clickedLetter)){
        [...currentWord].forEach((letter, index) => {
            if(letter === clickedLetter){
                correctLetters.push(letter)
                wordDisplay.querySelectorAll('li')[index].innerText = letter;
                wordDisplay.querySelectorAll('li')[index].classList.add('guessed');
            }
        })
    }else{
        wrongGuessCount++
        if (wrongGuessCount < maxGuesses){  
            spaceshipImage.src = `./Assets/Main Ship - ${wrongGuessCount}.png`;
        }else{
            spaceshipImage.src = `./Assets/Main Ship - ${wrongGuessCount}.gif`;
        }
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    if(wrongGuessCount === maxGuesses){
        gameOver(false);
    } else if (correctLetters.length === currentWord.length){
        score+=10;
        setTimeout(() => {
            getRandomWord();
        },300)
    }
    scoreDisplay.innerText = `Score: ${score}`;
    finalScore.innerText = `Your Score: ${score}`;
}




const getRandomWord = () => {
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    document.querySelector('.hint-text b').innerText = hint;
    resetGame()
    wordDisplay.innerHTML = word.split('').map(() => `<li class="letter"></li>`).join('');
    clearInterval(timerInterval); // Clear any existing interval before starting a new one
    timerInterval = setInterval(updateTimer, 1000); // Start timer
}
getRandomWord()

playAgainBtn.addEventListener("click", () => {
    wrongGuessCount = 0;
    getRandomWord();
    timer = 200;
    score = 0;
})



for(let i = 97; i <= 122; i++){
    const button= document.createElement('button');
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener('click', (e) => {
        initGame(e.target, String.fromCharCode(i));
    })
}
