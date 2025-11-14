const questions = [
    { word: "apple", puzzle: "APP_E", missingLetter: "L", image: 'https://media.istockphoto.com/id/1482818948/photo/fresh-red-apple-fruit-cut-in-half-isolated-on-white-background.webp?b=1&s=170667a&w=0&k=20&c=_FmEYl9RyFlzo1ZGWjInellzQGjbhFrrhP9RpylEmsA=' },
    { word: "banana", puzzle: "BAN_NA", missingLetter: "A", image: 'https://media.istockphoto.com/id/1456029077/photo/variety-of-bananas.webp?b=1&s=170667a&w=0&k=20&c=Ebjo-ELhj2mfqNDTpr2vLD6QfHaUguMw9KrubVhCTL0=' },
    { word: "orange", puzzle: "O_ANGE", missingLetter: "R", image: 'https://media.istockphoto.com/id/182463420/photo/tangerine-duo-with-leafs.webp?b=1&s=170667a&w=0&k=20&c=GYgS8pjjhFXA03B5unvo25smWbA1iY_jLgMv7crwixI=' },
    { word: "grape", puzzle: "GR_PES", missingLetter: "A", image: 'https://media.istockphoto.com/id/175428035/photo/white-and-black-grapes.webp?b=1&s=170667a&w=0&k=20&c=V8iiXOugDjWEMPoyGees4SYDxehBevGnr2TXHjeUABI=' },
    { word: "melon", puzzle: "M_LON", missingLetter: "E", image: 'https://media.istockphoto.com/id/1492106805/photo/a-delicious-ripe-yellow-fruit-enjoyed-by-koreans-oriental-melon.webp?b=1&s=170667a&w=0&k=20&c=diOWIYrwFJdrymIdb6rkB-Y9LOIjPVcj3oDn_kDMGPk=' }
];

let currentQuestionIndex = 0;
let correctCount = 0;
let incorrectCount = 0;


// Function to restart the game
const restartGame = () => {
    currentQuestionIndex = 0;
    correctCount = 0;
    incorrectCount = 0;
    initializeGame(); // Reinitialize the game with the first question
};

document.getElementById('try-again-btn').addEventListener('click', restartGame);

const initializeGame = () => {
    const currentQuestion = questions[currentQuestionIndex];
    document.getElementById('question').innerHTML = `Guess the missing letter in the word: <strong>${currentQuestion.puzzle}</strong>`;
    document.getElementById('question-image').src = currentQuestion.image;
    document.getElementById('guess-input').value = '';
    document.getElementById('result').innerText = '';
}

const checkGuess = () => {
    const guess = document.getElementById('guess-input').value.toLowerCase();
    const currentQuestion = questions[currentQuestionIndex];
    if (guess === currentQuestion.missingLetter.toLowerCase()) {
        document.getElementById('result').innerText = "Correct!";
        correctCount++;
    } else {
        document.getElementById('result').innerText = "Incorrect!";
        incorrectCount++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        initializeGame();
    } else {
        document.getElementById('submit-btn').disabled = true;
        showResult();
    }
}

const showResult = () => {
    const resultMessage = `Total Correct Answers: ${correctCount}\nTotal Incorrect Answers: ${incorrectCount}`;
    document.getElementById('result').innerText = resultMessage;
}

document.getElementById('submit-btn').addEventListener('click', checkGuess);

window.onload = initializeGame;


