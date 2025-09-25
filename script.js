const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            {text: "Shark", correct: false},
            {text: "Blue Whale", correct: true},
            {text: "Elephant", correct: false},
            {text: "Giraffe", correct: false},
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            {text: "Earth", correct: false},
            {text: "Mars", correct: true},
            {text: "Jupiter", correct: false},
            {text: "Venus", correct: false},
        ]
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        answers: [
            {text: "Mahatma Gandhi", correct: true},
            {text: "Subhas Chandra Bose", correct: false},
            {text: "Jawaharlal Nehru", correct: false},
            {text: "B. R. Ambedkar", correct: false},
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answers: [
            {text: "Australia", correct: true},
            {text: "Europe", correct: false},
            {text: "Antarctica", correct: false},
            {text: "South America", correct: false},
        ]
    },
    {
        question: "What is the national fruit of India?",
        answers: [
            {text: "Apple", correct: false},
            {text: "Banana", correct: false},
            {text: "Mango", correct: true},
            {text: "Orange", correct: false},
        ]
    },
    {
        question: "How many players are there in a cricket team?",
        answers: [
            {text: "9", correct: false},
            {text: "10", correct: false},
            {text: "11", correct: true},
            {text: "12", correct: false},
        ]
    },
    {
        question: "Which gas do humans need to breathe?",
        answers: [
            {text: "Oxygen", correct: true},
            {text: "Carbon Dioxide", correct: false},
            {text: "Nitrogen", correct: false},
            {text: "Helium", correct: false},
        ]
    },
    {
        question: "Which is the fastest land animal?",
        answers: [
            {text: "Cheetah", correct: true},
            {text: "Lion", correct: false},
            {text: "Horse", correct: false},
            {text: "Tiger", correct: false},
        ]
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answers: [
            {text: "China", correct: false},
            {text: "Japan", correct: true},
            {text: "Thailand", correct: false},
            {text: "Korea", correct: false},
        ]
    },
    {
        question: "What is the capital city of India?",
        answers: [
            {text: "Mumbai", correct: false},
            {text: "New Delhi", correct: true},
            {text: "Kolkata", correct: false},
            {text: "Chennai", correct: false},
        ]
    }

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");


let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function  showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". "+currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function  resetState(){

    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function  showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }

}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();