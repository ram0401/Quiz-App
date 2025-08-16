// Quiz Application - Main JavaScript File

// Global variables
let currentUser = '';
let selectedDomain = '';
let selectedDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let correctAnswers = 0;

// Question Bank - 45 questions total (15 per domain, 5 per difficulty)
const questionBank = {
    gk: {
        easy: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: "C"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: "B"
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: "D"
            },
            {
                question: "How many continents are there on Earth?",
                options: ["5", "6", "7", "8"],
                correct: "C"
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Ag", "Au", "Fe", "Cu"],
                correct: "B"
            }
        ],
        medium: [
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: "C"
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correct: "C"
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: "B"
            },
            {
                question: "Which country is home to the kangaroo?",
                options: ["New Zealand", "South Africa", "Australia", "India"],
                correct: "C"
            },
            {
                question: "What is the main component of the sun?",
                options: ["Liquid Lava", "Molten Iron", "Hydrogen Gas", "Solid Rock"],
                correct: "C"
            }
        ],
        hard: [
            {
                question: "What is the speed of light in vacuum?",
                options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"],
                correct: "A"
            },
            {
                question: "Who wrote 'The Theory of Relativity'?",
                options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo Galilei"],
                correct: "B"
            },
            {
                question: "What is the atomic number of Carbon?",
                options: ["4", "5", "6", "7"],
                correct: "C"
            },
            {
                question: "Which year did the first moon landing occur?",
                options: ["1967", "1968", "1969", "1970"],
                correct: "C"
            },
            {
                question: "What is the largest known star in the universe?",
                options: ["UY Scuti", "VY Canis Majoris", "Betelgeuse", "Antares"],
                correct: "A"
            }
        ]
    },
    programming: {
        easy: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
                correct: "A"
            },
            {
                question: "Which programming language is known as the 'language of the web'?",
                options: ["Python", "Java", "JavaScript", "C++"],
                correct: "C"
            },
            {
                question: "What is a variable in programming?",
                options: ["A container for storing data", "A type of loop", "A function", "A comment"],
                correct: "A"
            },
            {
                question: "Which symbol is used for comments in JavaScript?",
                options: ["//", "/*", "#", "<!--"],
                correct: "A"
            },
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
                correct: "C"
            }
        ],
        medium: [
            {
                question: "What is the purpose of a function in programming?",
                options: ["To store data", "To repeat code", "To organize and reuse code", "To create variables"],
                correct: "C"
            },
            {
                question: "Which data structure operates on LIFO principle?",
                options: ["Queue", "Stack", "Array", "Tree"],
                correct: "B"
            },
            {
                question: "What is an API?",
                options: ["A programming language", "A set of rules for building software", "A database", "A web browser"],
                correct: "B"
            },
            {
                question: "Which loop is best when you know the number of iterations?",
                options: ["while loop", "for loop", "do-while loop", "if statement"],
                correct: "B"
            },
            {
                question: "What is Git used for?",
                options: ["Web development", "Version control", "Database management", "Graphic design"],
                correct: "B"
            }
        ],
        hard: [
            {
                question: "What is the time complexity of binary search?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
                correct: "B"
            },
            {
                question: "What is a closure in JavaScript?",
                options: ["A function that has access to variables in its outer scope", "A type of loop", "A data structure", "A method"],
                correct: "A"
            },
            {
                question: "What does SOLID stand for in software design?",
                options: ["Single, Open, Liskov, Interface, Dependency", "Simple, Object, Logic, Interface, Data", "Software, Object, Logic, Interface, Design", "Single, Open, Logic, Interface, Data"],
                correct: "A"
            },
            {
                question: "What is the difference between == and === in JavaScript?",
                options: ["No difference", "== checks value and type, === checks only value", "== checks only value, === checks value and type", "== is deprecated"],
                correct: "C"
            },
            {
                question: "What is recursion in programming?",
                options: ["A type of loop", "A function that calls itself", "A data structure", "An error handling technique"],
                correct: "B"
            }
        ]
    },
    mythology: {
        easy: [
            {
                question: "Who is the god of destruction in Hindu mythology?",
                options: ["Brahma", "Vishnu", "Shiva", "Ganesha"],
                correct: "C"
            },
            {
                question: "What is the name of the sacred river in Hinduism?",
                options: ["Yamuna", "Ganga", "Saraswati", "Godavari"],
                correct: "B"
            },
            {
                question: "Who is the monkey god in Hindu mythology?",
                options: ["Hanuman", "Garuda", "Nandi", "Vayu"],
                correct: "A"
            },
            {
                question: "What is the holy book of Hinduism?",
                options: ["Bible", "Quran", "Vedas", "Torah"],
                correct: "C"
            },
            {
                question: "Who is the goddess of wealth in Hinduism?",
                options: ["Saraswati", "Lakshmi", "Durga", "Kali"],
                correct: "B"
            }
        ],
        medium: [
            {
                question: "What is the name of the divine cow in Hindu mythology?",
                options: ["Nandi", "Kamadhenu", "Surabhi", "Gomata"],
                correct: "B"
            },
            {
                question: "Who is the charioteer of Arjuna in the Bhagavad Gita?",
                options: ["Krishna", "Balarama", "Vishnu", "Brahma"],
                correct: "A"
            },
            {
                question: "What is the name of the demon king defeated by Rama?",
                options: ["Ravana", "Kumbhakarna", "Meghnad", "Vibhishana"],
                correct: "A"
            },
            {
                question: "Who is the god of fire in Hindu mythology?",
                options: ["Vayu", "Agni", "Indra", "Varuna"],
                correct: "B"
            },
            {
                question: "What is the name of the cosmic serpent in Hindu mythology?",
                options: ["Vasuki", "Shesha", "Kaliya", "Takshaka"],
                correct: "B"
            }
        ],
        hard: [
            {
                question: "What is the name of the cosmic dance performed by Shiva?",
                options: ["Tandava", "Lasya", "Kathak", "Bharatanatyam"],
                correct: "A"
            },
            {
                question: "Who is the author of the epic Mahabharata?",
                options: ["Valmiki", "Ved Vyasa", "Tulsidas", "Kalidasa"],
                correct: "B"
            },
            {
                question: "What is the name of the celestial weapon given to Arjuna by Shiva?",
                options: ["Brahmastra", "Pashupatastra", "Vajra", "Sudarshan Chakra"],
                correct: "B"
            },
            {
                question: "Who is the mother of Ganesha in Hindu mythology?",
                options: ["Lakshmi", "Saraswati", "Parvati", "Durga"],
                correct: "C"
            },
            {
                question: "What is the name of the cosmic cycle in Hindu cosmology?",
                options: ["Kalpa", "Yuga", "Manvantara", "Pralaya"],
                correct: "A"
            }
        ]
    }
};

// DOM Elements
const screens = {
    home: document.getElementById('homeScreen'),
    domain: document.getElementById('domainScreen'),
    difficulty: document.getElementById('difficultyScreen'),
    quiz: document.getElementById('quizScreen'),
    results: document.getElementById('resultsScreen')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Event listeners for home screen
    document.getElementById('startBtn').addEventListener('click', startQuiz);
    document.getElementById('userName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') startQuiz();
    });

    // Event listeners for domain selection
    document.querySelectorAll('.domain-card').forEach(card => {
        card.addEventListener('click', () => selectDomain(card.dataset.domain));
    });

    // Event listeners for difficulty selection
    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.addEventListener('click', () => selectDifficulty(card.dataset.difficulty));
    });

    // Event listeners for navigation
    document.getElementById('backToDomainBtn').addEventListener('click', showDomainScreen);
    document.getElementById('backToDifficultyBtn').addEventListener('click', showDifficultyScreen);

    // Event listeners for quiz
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', () => selectOption(option));
    });
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('submitBtn').addEventListener('click', submitQuiz);

    // Event listeners for results
    document.getElementById('retryBtn').addEventListener('click', retryQuiz);
    document.getElementById('newQuizBtn').addEventListener('click', newQuiz);
    document.getElementById('homeBtn').addEventListener('click', goHome);
}

function startQuiz() {
    const userName = document.getElementById('userName').value.trim();
    if (!userName) {
        alert('Please enter your name to continue!');
        return;
    }
    
    currentUser = userName;
    document.getElementById('userNameDisplay').textContent = currentUser;
    showScreen('domain');
}

function selectDomain(domain) {
    selectedDomain = domain;
    const domainNames = {
        'gk': 'General Knowledge',
        'programming': 'Programming',
        'mythology': 'Indian Hindu Mythology'
    };
    document.getElementById('domainDisplay').textContent = domainNames[domain];
    showScreen('difficulty');
}

function selectDifficulty(difficulty) {
    selectedDifficulty = difficulty;
    startQuizQuestions();
}

function startQuizQuestions() {
    // Get 5 random questions from selected domain and difficulty
    const questions = questionBank[selectedDomain][selectedDifficulty];
    currentQuestions = shuffleArray([...questions]);
    currentQuestionIndex = 0;
    userAnswers = [];
    correctAnswers = 0;
    
    showQuestion();
    showScreen('quiz');
}

function showQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update progress
    document.getElementById('currentQuestionNum').textContent = currentQuestionIndex + 1;
    const progressPercent = ((currentQuestionIndex + 1) / 5) * 100;
    document.querySelector('.progress-fill').style.width = progressPercent + '%';
    
    // Display question and options
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('optionA').textContent = question.options[0];
    document.getElementById('optionB').textContent = question.options[1];
    document.getElementById('optionC').textContent = question.options[2];
    document.getElementById('optionD').textContent = question.options[3];
    
    // Reset option states
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected', 'correct', 'incorrect');
        option.style.pointerEvents = 'auto';
    });
    
    // Update navigation buttons
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('nextBtn').disabled = true;
}

function selectOption(selectedOptionElement) {
    const selectedOption = selectedOptionElement.dataset.option;
    const question = currentQuestions[currentQuestionIndex];
    const correctOption = question.correct;
    
    // Disable all options
    document.querySelectorAll('.option').forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    // Mark selected option
    selectedOptionElement.classList.add('selected');
    
    // Mark correct and incorrect options
    document.querySelectorAll('.option').forEach(option => {
        if (option.dataset.option === correctOption) {
            option.classList.add('correct');
        } else if (option.dataset.option === selectedOption && selectedOption !== correctOption) {
            option.classList.add('incorrect');
        }
    });
    
    // Store user answer
    userAnswers[currentQuestionIndex] = selectedOption;
    
    // Check if answer is correct
    if (selectedOption === correctOption) {
        correctAnswers++;
    }
    
    // Show appropriate button
    if (currentQuestionIndex === 4) {
        // Last question
        document.getElementById('submitBtn').style.display = 'inline-block';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('nextBtn').disabled = false;
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

function submitQuiz() {
    showResults();
}

function showResults() {
    const score = correctAnswers;
    const totalQuestions = 5;
    
    // Update score display
    document.getElementById('finalScore').textContent = score;
    
    // Set result message based on score
    let resultTitle, resultDescription;
    
    if (score === 5) {
        resultTitle = "Excellent! 🏆";
        resultDescription = "Perfect score! You're a master of this domain!";
    } else if (score >= 3) {
        resultTitle = "Good Try! 👍";
        resultDescription = "Well done! You have solid knowledge in this area.";
    } else {
        resultTitle = "Keep Practicing! 💪";
        resultDescription = "Don't worry! Practice makes perfect. Try again!";
    }
    
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('resultDescription').textContent = resultDescription;
    
    showScreen('results');
}

function retryQuiz() {
    startQuizQuestions();
}

function newQuiz() {
    showScreen('domain');
}

function goHome() {
    // Reset all variables
    currentUser = '';
    selectedDomain = '';
    selectedDifficulty = '';
    currentQuestions = [];
    currentQuestionIndex = 0;
    userAnswers = [];
    correctAnswers = 0;
    
    // Clear input
    document.getElementById('userName').value = '';
    
    showScreen('home');
}

function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show selected screen
    screens[screenName].classList.add('active');
}

function showDomainScreen() {
    showScreen('domain');
}

function showDifficultyScreen() {
    showScreen('difficulty');
}

// Utility function to shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Add some visual feedback for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects for better interactivity
    const cards = document.querySelectorAll('.domain-card, .difficulty-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add input focus effects
    const nameInput = document.getElementById('userName');
    nameInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    nameInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});
