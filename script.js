// Quiz data for different categories
const quizData = {
    general: {
        title: "General Knowledge Quiz",
        questions: [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                correct: 1
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                correct: 1
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1945", "1947", "1950"],
                correct: 1
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Maldives", "Vatican City", "San Marino"],
                correct: 2
            },
            {
                question: "Which programming language is known as the 'language of the web'?",
                options: ["Python", "Java", "JavaScript", "C++"],
                correct: 2
            },
            {
                question: "Who wrote 'Romeo and Juliet'?",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                correct: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correct: 2
            }
        ]
    },
    science: {
        title: "Science & Technology Quiz",
        questions: [
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which planet has the most moons?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correct: 1
            },
            {
                question: "What is the speed of light in a vacuum?",
                options: ["299,792,458 m/s", "300,000,000 m/s", "150,000,000 m/s", "1,080,000,000 km/h"],
                correct: 0
            },
            {
                question: "Which gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                correct: 2
            },
            {
                question: "What does CPU stand for?",
                options: ["Computer Processing Unit", "Central Processing Unit", "Central Program Utility", "Computer Program Unit"],
                correct: 1
            },
            {
                question: "Which scientist developed the theory of relativity?",
                options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"],
                correct: 1
            },
            {
                question: "What is the main component of the Sun?",
                options: ["Liquid lava", "Hydrogen", "Helium", "Oxygen"],
                correct: 1
            },
            {
                question: "Which of these is not a programming language?",
                options: ["Python", "Java", "HTML", "Cobra"],
                correct: 2
            }
        ]
    },
    history: {
        title: "World History Quiz",
        questions: [
            {
                question: "When did World War I begin?",
                options: ["1912", "1914", "1916", "1918"],
                correct: 1
            },
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
                correct: 1
            },
            {
                question: "Which empire was ruled by Julius Caesar?",
                options: ["Greek Empire", "Roman Empire", "Egyptian Empire", "Persian Empire"],
                correct: 1
            },
            {
                question: "In which year did the Berlin Wall fall?",
                options: ["1987", "1989", "1991", "1993"],
                correct: 1
            },
            {
                question: "Who discovered America?",
                options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "James Cook"],
                correct: 0
            },
            {
                question: "Which ancient civilization built the Machu Picchu?",
                options: ["Aztecs", "Mayans", "Incas", "Olmecs"],
                correct: 2
            },
            {
                question: "When was the United Nations founded?",
                options: ["1942", "1945", "1948", "1950"],
                correct: 1
            }
        ]
    }
};

// DOM Elements
const themeSwitch = document.getElementById('theme-switch');
const quizSelectionScreen = document.getElementById('quiz-selection');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const quizTitle = document.getElementById('quiz-title');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const reviewBtn = document.getElementById('review-btn');
const scorePercentage = document.getElementById('score-percentage');
const correctAnswers = document.getElementById('correct-answers');
const totalQuestions = document.getElementById('total-questions');
const performanceText = document.getElementById('performance-text');
const performanceDesc = document.getElementById('performance-desc');

// Quiz state
let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let currentQuestions = [];

// Initialize the application
function init() {
    // Set up event listeners for quiz selection
    document.querySelectorAll('.select-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const quizCard = e.target.closest('.quiz-card');
            const quizType = quizCard.dataset.quiz;
            selectQuiz(quizType);
        });
    });
    
    // Set up navigation buttons
    prevBtn.addEventListener('click', goToPreviousQuestion);
    nextBtn.addEventListener('click', goToNextQuestion);
    
    // Set up results screen buttons
    restartBtn.addEventListener('click', restartQuiz);
    reviewBtn.addEventListener('click', reviewAnswers);
    
    // Set up theme toggle
    themeSwitch.addEventListener('click', toggleTheme);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('quiz-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeButton(savedTheme);
    }
}

// Select a quiz
function selectQuiz(quizType) {
    currentQuiz = quizType;
    currentQuestions = quizData[quizType].questions;
    quizTitle.textContent = quizData[quizType].title;
    
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    
    // Show quiz screen
    showScreen(quizScreen);
    
    // Display first question
    displayQuestion();
}

// Display current question
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update question counter
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    
    // Update progress bar
    progress.style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
    
    // Display question text
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Display options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'Finish' : 'Next';
}

// Select an option
function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Update UI to show selected option
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    // Check if answer is correct
    if (optionIndex === currentQuestions[currentQuestionIndex].correct) {
        // Update score if this question wasn't answered before
        if (userAnswers[currentQuestionIndex] !== optionIndex) {
            score++;
        }
    } else {
        // If changing from correct to incorrect answer, decrease score
        if (userAnswers[currentQuestionIndex] === currentQuestions[currentQuestionIndex].correct) {
            score--;
        }
    }
}

// Navigate to previous question
function goToPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// Navigate to next question or finish quiz
function goToNextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        finishQuiz();
    }
}

// Finish the quiz and show results
function finishQuiz() {
    // Calculate final score
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === currentQuestions[index].correct) {
            score++;
        }
    });
    
    // Update results screen
    const percentage = Math.round((score / currentQuestions.length) * 100);
    scorePercentage.textContent = `${percentage}%`;
    correctAnswers.textContent = score;
    totalQuestions.textContent = currentQuestions.length;
    
    // Update performance feedback
    if (percentage >= 90) {
        performanceText.textContent = "Excellent!";
        performanceDesc.textContent = "You have exceptional knowledge in this area!";
    } else if (percentage >= 70) {
        performanceText.textContent = "Great Job!";
        performanceDesc.textContent = "You have good knowledge in this area!";
    } else if (percentage >= 50) {
        performanceText.textContent = "Good Effort!";
        performanceDesc.textContent = "You have basic knowledge but there's room for improvement.";
    } else {
        performanceText.textContent = "Keep Learning!";
        performanceDesc.textContent = "Don't worry, keep practicing and you'll improve!";
    }
    
    // Update score circle
    const scoreCircle = document.querySelector('.score-circle');
    scoreCircle.style.background = `conic-gradient(var(--accent-color) 0% ${percentage}%, rgba(0, 0, 0, 0.1) ${percentage}% 100%)`;
    
    // Show results screen
    showScreen(resultsScreen);
}

// Restart the quiz
function restartQuiz() {
    showScreen(quizSelectionScreen);
}

// Review answers (placeholder function)
function reviewAnswers() {
    alert("Review feature would show each question with your answer and the correct answer.");
    // In a full implementation, this would navigate through questions showing correct/incorrect answers
}

// Show a specific screen
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

// Toggle between dark and light themes
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('quiz-theme', 'light');
        updateThemeButton('light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('quiz-theme', 'dark');
        updateThemeButton('dark');
    }
}

// Update theme button text
function updateThemeButton(theme) {
    themeSwitch.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);