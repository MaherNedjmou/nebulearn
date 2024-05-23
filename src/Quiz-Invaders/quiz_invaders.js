const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

class Player {
    constructor() {
        this.velocity = {
            x:0,
            y:0
        }

        this.rotation = 0
        
        const image = new Image()
        image.src = './spaceship.png'
        image.onload = () => {
            this.image= image
            this.width = image.width;
            this.height = image.height;
            this.position = {
                x: canvas.width/2 - this.width/2,
                y: canvas.height - this.height - 20
            }
        }
    }

    draw() {
        c.save()
        c.translate(
            player.position.x + player.width / 2, 
            player.position.y + player.height / 2
        )
        c.rotate(this.rotation)
        c.translate(
            -player.position.x + -player.width / 2, 
            -player.position.y + -player.height / 2
        )
        c.drawImage(this.image, this.position.x, this.position.y, this.width, this.height)
        c.restore()
    }

    update() {
        if (this.image) {
            this.draw()
            this.position.x += this.velocity.x
        }
    }
}

class Projectile {
    constructor({position, velocity}) {
        this.position = position
        this.velocity = velocity
        this.radius = 4
    }

    draw() {
        c.beginPath()
        c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
        c.fillStyle = '#fada16'
        c.fill()
        c.closePath()
    }

    update() {
        this.draw()
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
    }
}

class Particle {
    constructor({position, velocity, radius, color, fades}) {
        this.position = position
        this.velocity = velocity
        this.radius = radius
        this.color = color
        this.opacity = 1
        this.fades= fades
    }

    draw() {
        c.save()
        c.globalAlpha = this.opacity
        c.beginPath()
        c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
        c.fillStyle = this.color
        c.fill()
        c.closePath()
        c.restore()
    }

    update() {
        this.draw()
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
        if (this.fades) {
            this.opacity -= 0.01
        }
    }
}

const player = new Player()
const projectiles = []
const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    },
    space: {
        pressed: false
    }
}
const questions = [
    {
        qst: 'What\'s an algorithm?',
        ans1: 'Set of instructions',
        ans2: 'Set of data',
        ans3: 'A problem',
        correct: 1
    },
    {
        qst: 'Variables have : ...',
        ans1: 'Fixed values',
        ans2: 'Changeable values',
        ans3: 'Both 1 and 2',
        correct: 2
    },
    {
        qst: 'A String must be between : ...',
        ans1: 'Double quotes',
        ans2: 'Single quotes',
        ans3: 'Parantheses',
        correct: 1
    },
    {
        qst: 'What can Pi be',
        ans1: 'A Boolean',
        ans2: 'A constant ',
        ans3: 'A character',
        correct: 2
    },
    {
        qst: 'B has a value of 5',
        ans1: 'B = 5',
        ans2: '5 = B',
        ans3: 'B == 5',
        correct: 1
    },
    {
        qst: 'Input can come from ...',
        ans1: 'Screen',
        ans2: 'Speaker',
        ans3: 'Keyboard',
        correct: 3
    },
    {
        qst: 'Output can come out from...',
        ans1: 'File',
        ans2: 'Microphone',
        ans3: 'Keyboard',
        correct: 1
    },
    {
        qst: 'Conditional statements allow the algorithm to ...',
        ans1: 'Repeat a set of instructions',
        ans2: 'Give a value',
        ans3: 'Make a decision',
        correct: 3
    },
    {
        qst: 'Loops let the algorithm...',
        ans1: 'Repeat a set of instructions',
        ans2: 'Skip a set of instructions',
        ans3: 'Change a set of instructions',
        correct: 1
    },
    {
        qst: 'Which loop has a starting and ending values?',
        ans1: 'While loop',
        ans2: 'For loop',
        ans3: 'Do while loop',
        correct: 2
    },
    {
        qst: 'Data structures are like ...',
        ans1: 'Storage containers',
        ans2: 'Different data types',
        ans3: 'Set of algorithms',
        correct: 1
    },
    {
        qst: 'In Array you can ...',
        ans1: 'Access any item',
        ans2: 'Insert in the middle of it',
        ans3: 'Both 1 and 2',
        correct: 3
    },
    {
        qst: 'When dealing with Stack, you can ...',
        ans1: 'Add or remove from top',
        ans2: 'Add or remove from bottom',
        ans3: 'Add or remove anywhere',
        correct: 1
    },
    {
        qst: 'A Queue is like ...',
        ans1: 'A line of people',
        ans2: 'A box of cookies',
        ans3: 'A plate stack',
        correct: 1
    },
    {
        qst: 'Which one is NOT a data type',
        ans1: 'Boolean',
        ans2: 'Complex number',
        ans3: 'Float number',
        correct: 2
    },
]

let currentQuestionIndex = 0;
let isQstActive = true 
let gameOver = true;
let score = 0

let savedHighScore;
fetch('http://127.0.0.1:8000/users/multi/highscore/Quiz_invaders/')
.then(response => {
    return response.json();
  })
  .then(data => {
    savedHighScore = data;
    // Use the highScore variable as needed
    console.log('High Score:', savedHighScore);
  })

const particles = []

const lazerSound = new Audio()
lazerSound.src = './lazer.wav'
const correctSound = new Audio()
correctSound.src = './correct.wav'
const wrongSound = new Audio()
wrongSound.src = './wrong.wav'

let isIntroActive = true


function shuffleArray(array) {
    array.sort(() => Math.random() - 0.5); 
}

function drawScore() {
    if (isQstActive) {
        c.fillStyle = 'white';
        c.font = '20px Arial';
        c.fillText('Score: ' + score, 20, 50);
    }    
}

for(let j = 0; j < 100; j++) {
    particles.push(new Particle({
        position: {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height
        },
        velocity: {
            x: 0,
            y: 1
        },
        radius: Math.random() * 2,
        color: "white"
    }))
}

function createParticles({object, color, fades}) {
    for(let j = 0; j < 15; j++) {
        particles.push(new Particle({
            position: {
                x: object.position.x,
                y: object.position.y
            },
            velocity: {
                x: (Math.random() - 0.5) * 2,
                y: (Math.random() - 0.5) * 2 
            },
            radius: Math.random() * 3,
            color: color,
            fades: true
        }))
    }
}

function playSound(isCorrect) {
    const sound = isCorrect ? correctSound : wrongSound
    sound.currentTime = 0
    sound.play()
}

function drawIntroScreen() {
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = 'black'; 
    c.fillRect(0, 0, canvas.width, canvas.height);

    const introImage = new Image()
    introImage.src = './scaledLogo.png'
    c.drawImage(introImage, canvas.width/2 - introImage.width/2 + 200, canvas.height - introImage.height -30 , introImage.width, introImage.height);

    const title= 'Quiz Invaders';
    const titleWidth = c.measureText(title).width;
    c.fillStyle = 'white';
    c.font = '30px Arial';
    c.fillText(title, canvas.width / 2 - titleWidth / 2 - 40, canvas.height / 3); 

    const subtitle = 'Use the arrow keys to move and spacebar to shoot';
    const subtitle2 = 'Have a score of 50 or more to win'

    const subtitleWidth = c.measureText(subtitle).width;
    const subtitle2Width = c.measureText(subtitle2).width;
    c.font = '16px Arial';
    c.fillText(subtitle, canvas.width/2 - subtitleWidth/2 + 100, canvas.height/3 + 80);
    c.fillText(subtitle2, canvas.width/2 - subtitle2Width/2 - 13, canvas.height/3 + 110);

    const buttonX = canvas.width / 2 - 50; 
    const buttonY = canvas.height / 3 * 2; 
    const buttonWidth = 100;
    const buttonHeight = 30;

    c.fillStyle = '#7a258d'; // Button background color
    c.fillRect(buttonX, buttonY, buttonWidth, buttonHeight);

    c.fillStyle = '#fada16'; // Button text color
    c.font = '18px Arial';

    c.fillText('Start Game', buttonX + buttonWidth / 2 - c.measureText('Start Game').width / 2, buttonY + buttonHeight / 2 + 5); 
}



function animate(){
    requestAnimationFrame(animate)
    if (isIntroActive) {
        drawIntroScreen()
    }else{
        c.fillStyle = 'black'
        c.fillRect(0, 0, canvas.width, canvas.height)
        player.update()

        particles.forEach((particle, index) => {
            if (particle.position.y - particle.radius >= canvas.height) {
                particle.position.x = Math.random() * canvas.width
                particle.position.y = -particle.radius
            }
            if (particle.opacity <= 0) {
                setTimeout(() => {
                    particles.splice(index, 1)
                }, 0)
            } else {
                particle.update()
            }
        })

        projectiles.forEach((projectile, index) => {
            if (projectile.position.y + projectile.radius <= 0) {
                setTimeout(() => {
                    projectiles.splice(index, 1)
                }, 0)
            }
            projectile.update()
        })

        if (keys.left.pressed && player.position.x > 0) {
            player.velocity.x = -7
            player.rotation = -0.15
        } else if (keys.right.pressed && player.position.x + player.width < canvas.width) {
            player.velocity.x = 7
            player.rotation = 0.15
        } else {
            player.velocity.x = 0
            player.rotation = 0
        }

        drawScore()

        if (isQstActive) {
            const currentQuestion = questions[currentQuestionIndex]
            const qst = currentQuestion.qst
            const qstWidth = c.measureText(qst).width
        
            const answer1 = currentQuestion.ans1
            const answer2 = currentQuestion.ans2
            const answer3 = currentQuestion.ans3
        
            const answerY = canvas.height / 4 
        
            const ans1Width= c.measureText(answer1).width
            const ans2Width= c.measureText(answer2).width
            const ans3Width= c.measureText(answer3).width
        
            const ans1X= canvas.width/2 - ans1Width/2
            const ans2X= canvas.width/4 - ans2Width/2
            const ans3X= canvas.width* 3/4 - ans3Width/2


            for (let i = projectiles.length - 1; i >= 0; i--) {
                const projectile = projectiles[i]
                projectile.update()

                // collision detection
                if (projectile.position.x + projectile.radius >= ans1X &&
                    projectile.position.x - projectile.radius <= ans1X + ans1Width &&
                    projectile.position.y + projectile.radius >= answerY &&
                    projectile.position.y - projectile.radius <= answerY + 20
                ) {
                    projectiles.splice(i, 1)
                    currentQuestionIndex++
                    if(currentQuestion.correct === 1){
                        createParticles({object: projectile, color: 'green'})
                        playSound(true)
                        score += 50
                    }else{
                        createParticles({object: projectile, color: 'red'})
                        playSound(false)
                    }
                    if(currentQuestionIndex == questions.length) {
                        isQstActive = false
                    }
                    break
                }else if (projectile.position.x + projectile.radius >= ans2X &&
                    projectile.position.x - projectile.radius <= ans2X + ans2Width &&
                    projectile.position.y + projectile.radius >= answerY &&
                    projectile.position.y - projectile.radius <= answerY + 20
                ) {
                    projectiles.splice(i, 1)
                    currentQuestionIndex++
                    questionAlpha = 0
                    if(currentQuestion.correct === 2){
                        createParticles({object: projectile, color: 'green'})
                        playSound(true)
                        score += 50
                    }else{
                        createParticles({object: projectile, color: 'red'})
                        playSound(false)
                    }
                    if(currentQuestionIndex == questions.length) {
                        isQstActive = false
                    }
                    break
                }else if (projectile.position.x + projectile.radius >= ans3X &&
                    projectile.position.x - projectile.radius <= ans3X + ans3Width &&
                    projectile.position.y + projectile.radius >= answerY &&
                    projectile.position.y - projectile.radius <= answerY + 20
                ) {
                    projectiles.splice(i, 1)
                    currentQuestionIndex++
                    questionAlpha = 0
                    if(currentQuestion.correct === 3){
                        createParticles({object: projectile, color: 'green'})
                        playSound(true)
                        score += 50
                    }else{
                        createParticles({object: projectile, color: 'red'})
                        playSound(false)
                    }
                    if(currentQuestionIndex == questions.length) {
                        isQstActive = false
                    }
                    break
                }
            }

            if (savedHighScore) {
                savedHighScore = parseInt(savedHighScore); // Convert retrieved string to a number
            } else {
                savedHighScore = 0; 
            }
            if (score > savedHighScore) {
                sessionStorage.setItem("highScore", score);
            }

            c.fillStyle = 'white';
            c.font = '20px Arial';
            c.fillText(qst, canvas.width/2 - qstWidth/2, canvas.height /8);

            c.fillStyle = 'white';
            c.font = '20px Arial';
            c.fillText(answer1, ans1X, answerY);
            c.fillText(answer2, ans2X, answerY);
            c.fillText(answer3, ans3X, answerY);

        } else if(gameOver){
            c.fillStyle = 'white';
            c.font = '30px Arial';
            const gameOverText = 'GAME OVER'
            const gameOverWidth = c.measureText(gameOverText).width
            c.fillText(gameOverText, canvas.width/2 - gameOverWidth/2 , canvas.height / 2 - 40);

            c.font = '18px Arial';
            const scoreText = 'Score: ' + score
            const scoreWidth = c.measureText(scoreText).width
            const highScoreText = 'Previous High Score: ' + savedHighScore
            const highScoreWidth = c.measureText(highScoreText).width
            c.fillText(scoreText, canvas.width/2 - scoreWidth/2 , canvas.height / 2);
            c.fillText(highScoreText, canvas.width/2 - highScoreWidth/2, canvas.height / 2 + 40);

            const buttonX = canvas.width / 2 - 50; 
            const buttonY = canvas.height / 2 + 80; 
            const buttonWidth = 100;
            const buttonHeight = 30;
            c.fillStyle = '#7a258d'; // Button background color
            c.fillRect(buttonX, buttonY, buttonWidth, buttonHeight);
            c.fillStyle = '#fada16'; // Button text color
            c.font = '18px Arial'; 
            c.fillText('Restart', buttonX + buttonWidth / 2 - c.measureText('Restart').width / 2, buttonY + buttonHeight / 2 + 5);
        }
    }
}

animate()

addEventListener('keydown', ({key}) => {
    switch (key) {
        case 'ArrowLeft':
            keys.left.pressed = true
            break;
        case 'ArrowRight':
            keys.right.pressed = true
        break;
        case ' ':
            if(!isIntroActive){
                projectiles.push(new Projectile({
                    position: {
                        x: player.position.x + player.width / 2,
                        y: player.position.y
                    },
                    velocity: {
                        x: 0,
                        y: -10
                    }
                }))
                lazerSound.currentTime = 0
                lazerSound.play()                
            }
        break;
    }
})

addEventListener('keyup', ({key}) => {
    switch (key) {
        case 'ArrowLeft':
            keys.left.pressed = false
            break;
        case 'ArrowRight':
            keys.right.pressed = false
        break;
    }
})

canvas.addEventListener('click', (event) => {
    const buttonX = canvas.width / 2 - 50; 
    const buttonY = canvas.height / 3 * 2; 
    const buttonWidth = 100;
    const buttonHeight = 30;

    if (gameOver) {
        const buttonX = canvas.width / 2 - 50; 
        const buttonY = canvas.height / 2 + 80; 
        const buttonWidth = 100;
        const buttonHeight = 30;
        if (event.clientX >= buttonX && event.clientX <= buttonX + buttonWidth &&
            event.clientY >= buttonY && event.clientY <= buttonY + buttonHeight) {
            gameOver= true
            isIntroActive = false;
            isQstActive = true
            savedHighScore = sessionStorage.getItem('highScore')
            score = 0
            currentQuestionIndex = 0
            shuffleArray(questions);
        }
    }

    if (event.clientX >= buttonX && event.clientX <= buttonX + buttonWidth &&
        event.clientY >= buttonY && event.clientY <= buttonY + buttonHeight) {
        isIntroActive = false;
    }
});