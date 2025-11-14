
var words = [
    { word: 'butterfly', image: 'https://media.istockphoto.com/id/182509255/photo/blue-morpho-butterfly-large.webp?b=1&s=170667a&w=0&k=20&c=3xt9SkfKlmB_-Sw_wXMmF837WhEHJ3lcyTWqKd1PJ9c=' },
    { word: 'dinosaur', image: 'https://images.unsplash.com/photo-1579197073550-bf44b469a6fe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8MTN8fHxlbnwwfHx8fHw%3D' },
    { word: 'elephant', image: 'https://media.istockphoto.com/id/1483109986/photo/elephants-at-a-waterhole-in-botswana-khwai-private-reserve.webp?b=1&s=170667a&w=0&k=20&c=-Ej-hsT32hmL01d8_pDHxiPTAMd51-FBINERlCB2Rtg=' },
    { word: 'dog', image: 'https://media.istockphoto.com/id/507544429/photo/jack-russell-terrier-puppy-on-black.webp?b=1&s=170667a&w=0&k=20&c=Q5xFTR3cJm19T19W6jLh2Pxd3T81Vzd34iPW31HL9pA=' },
    { word: 'cat', image: 'https://media.istockphoto.com/id/1453871242/photo/a-full-body-studio-portrait-of-an-orange-cat.webp?b=1&s=170667a&w=0&k=20&c=-hslr1ZqZatvN6vGBh9Dv4faksIC3d1Aj5tkCD18KaE=' },
    
];

var currentQuestionIndex = 0; 
var correctGuessCount = 0; 


displayQuestion();


function checkGuess() {
    var guess = document.getElementById('guess-input').value.toLowerCase();
    var originalWord = words[currentQuestionIndex].word;
    
    if (guess === originalWord) {
        document.getElementById('message').innerText = "Congratulations! You guessed it right.";
        correctGuessCount++;
    } else {
        document.getElementById('message').innerText = "Incorrect guess. Try again!";
    }

    
    if (currentQuestionIndex < words.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showResult();
    }
}


function displayQuestion() {
    var wordObject = words[currentQuestionIndex];
    var originalWord = wordObject.word;
    var wordImage = wordObject.image;
    var shuffledWord = shuffleWord(originalWord);

    document.getElementById('scrambled-word').innerText = shuffledWord;
    document.getElementById('word-image').src = wordImage;
    document.getElementById('guess-input').value = ""; 
    document.getElementById('message').innerText = ""; 
}


function showResult() {
    document.getElementById('message').innerText = "You got " + correctGuessCount + " out of " + words.length + " correct.";
}


function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex >= words.length) {
        currentQuestionIndex = 0;
    }
    displayQuestion();
}


function tryAgain() {
    currentQuestionIndex = 0;
    correctGuessCount = 0;
    displayQuestion();
}

function shuffleWord(word) {
    var shuffled = '';
    word = word.split('');
    while (word.length > 0) {
        shuffled += word.splice(word.length * Math.random() << 0, 1);
    }
    return shuffled;
}
