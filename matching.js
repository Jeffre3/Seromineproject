$(document).ready(function() {
    const questions = [
        {
            question: "What is this animal?",
            image: "https://images.pexels.com/photos/220938/pexels-photo-220938.jpeg?auto=compress&cs=tinysrgb&w=600",
            choices: ["A. Dog", "B. Cat", "C. Bird"],
            correctAnswer: "A"
        },
        {
            question: "What is this animal?",
            image: "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&w=600",
            choices: ["A. Elephant", "B. Cat", "C. Bird"],
            correctAnswer: "B"
        },
        {
            question: "What is this animal?",
            image: "https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=600",
            choices: ["A. Giraffe", "B. Tiger", "C. Monkey"],
            correctAnswer: "A"
        },
        {
            question: "What is this animal?",
            image: "https://images.pexels.com/photos/302304/pexels-photo-302304.jpeg?auto=compress&cs=tinysrgb&w=600",
            choices: ["A. Horse", "B. Wolf", "C. Tiger"],
            correctAnswer: "C"
        },
        {
            question: "What is this animal?",
            image: "https://images.pexels.com/photos/14925845/pexels-photo-14925845.jpeg?auto=compress&cs=tinysrgb&w=600",
            choices: ["A. Ostrich", "B. Lion", "C. Panda"],
            correctAnswer: "C"
        },
    ];
    
    let currentQuestionIndex = 0;
    let correctCount = 0;
    
    const questionElement = $('#question');
    const imageContainer = $('#image-container');
    const choicesForm = $('#choices-form');
    const choicesGroup = $('#choices');
    const resultElement = $('#result');
    const correctCountElement = $('#correct-count');
    const tryAgainButton = $('#try-again-button');
    
    function loadQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        questionElement.text(currentQuestion.question);
        
        imageContainer.empty();
        const imgElement = $('<img>');
        imgElement.attr('src', currentQuestion.image);
        imgElement.addClass('image');
        imageContainer.append(imgElement);
        
        choicesGroup.empty();
        currentQuestion.choices.forEach((choice, index) => {
            const label = $('<label>');
            label.addClass('form-check-label');
            label.text(choice);
            
            const radio = $('<input>');
            radio.attr({
                type: 'radio',
                name: 'choice',
                value: String.fromCharCode(65 + index)
            });
            radio.addClass('form-check-input');
            
            const div = $('<div>');
            div.addClass('form-check');
            div.append(radio);
            div.append(label);
            
            choicesGroup.append(div);
        });
    }
    
    choicesForm.submit(function(event) {
        event.preventDefault();
        const chosenAnswer = $('input[name=choice]:checked').val();
        const currentQuestion = questions[currentQuestionIndex];
        if (chosenAnswer === currentQuestion.correctAnswer) {
            resultElement.text("Correct!");
            resultElement.css("color", "green");
            correctCount++;
        } else {
            resultElement.text("Incorrect! The correct answer is " + currentQuestion.choices[currentQuestion.correctAnswer.charCodeAt(0) - 65].substring(3) + ".");
            resultElement.css("color", "red");
        }
        setTimeout(() => {
            nextQuestion();
        }, 1000);
    });
    
    function nextQuestion() {
        currentQuestionIndex++;
        resultElement.text("");
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
            tryAgainButton.show();
        } else {
        
            questionElement.text("Game Over!");
            imageContainer.empty();
            choicesGroup.empty();
            correctCountElement.text(`Total Correct Answers: ${correctCount}`);
            resultElement.empty();
            tryAgainButton.show();
        }
    }
    
    tryAgainButton.click(function() {
        currentQuestionIndex = 0;
        correctCount = 0;
        correctCountElement.text("");
        tryAgainButton.hide();
        loadQuestion();
    });
    
    loadQuestion();
});
