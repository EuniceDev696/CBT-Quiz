const questionBank = [
  {
    question: "What is the largest planet in our solar system?",
    options: ["Mars", "Jupiter", "Saturn", "Earth"],
    answer: "Jupiter",
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Fe", "Cu"],
    answer: "Au",
  },
  {
    question: "In which country would you find the ancient city of Petra?",
    options: ["Egypt", "Jordan", "Greece", "Turkey"],
    answer: "Jordan",
  },
  {
    question: "How many elements are in the periodic table?",
    options: ["92", "108", "118", "128"],
    answer: "118",
  },
  {
    question: "Which of these is the only mammal capable of sustained flight?",
    options: ["Squirrel", "Penguin", "Bat", "Ostrich"],
    answer: "Bat",
  },
  {
    question: "What is the capital city of Canada?",
    options: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
    answer: "Ottawa",
  },
  {
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
      "Mark Twain",
    ],
    answer: "William Shakespeare",
  },
  {
    question:
      "What is the process by which plants convert sunlight into energy?",
    options: ["Respiration", "Photosynthesis", "Fermentation", "Transpiration"],
    answer: "Photosynthesis",
  },
  {
    question: "What is the smallest country in the world by land area?",
    options: ["Monaco", "Nauru", "Vatican City", "Liechtenstein"],
    answer: "Vatican City",
  },
  {
    question: "How many bones are in the adult human body?",
    options: ["206", "210", "198", "220"],
    answer: "206",
  },
  {
    question: "What is the unit of electric resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    answer: "Ohm",
  },
  {
    question: "Which mountain range separates Europe and Asia?",
    options: ["The Alps", "The Andes", "The Himalayas", "The Ural Mountains"],
    answer: "The Ural Mountains",
  },
  {
    question: "The chemical element with the symbol Fe is what?",
    options: ["Fluorine", "Iron", "Fermium", "Sodium"],
    answer: "Iron",
  },
  {
    question: "What does 'FIFA' stand for in English?",
    options: [
      "Federation of International Football Association",
      "International Federation of Association Football",
      "Football International Federation Agency",
      "Federation of Independent Football Amateurs",
    ],
    answer: "International Federation of Association Football",
  },
  {
    question: "In what year did the Berlin Wall fall?",
    options: ["1985", "1989", "1991", "1995"],
    answer: "1989",
  },
  {
    question: "What is the capital of Thailand?",
    options: ["Hanoi", "Kuala Lumpur", "Bangkok", "Jakarta"],
    answer: "Bangkok",
  },
  {
    question: "What is a group of crows called?",
    options: ["A flock", "A charm", "A murder", "A parliament"],
    answer: "A murder",
  },
  {
    question: "What type of artistic work is Leonardo da Vinci's 'Mona Lisa'?",
    options: ["Sculpture", "Drawing", "Fresco", "Painting"],
    answer: "Painting",
  },
  {
    question: "Which planet is known as the 'Red Planet'?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: "Mars",
  },
  {
    question: "What is the name of the world's first artificial satellite?",
    options: ["Explorer 1", "Sputnik 1", "Vanguard 1", "Luna 1"],
    answer: "Sputnik 1",
  },
];

const totalQuestions = 10;
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const quizContent = document.getElementById("quizContent");
const nextButton = document.getElementById("nextButton");
const resultPanel = document.getElementById("resultPanel");
const scoreText = document.getElementById("scoreText");
const restartButton = document.getElementById("restartButton");

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizSet() {
  quizQuestions = shuffleArray(questionBank)
    .slice(0, totalQuestions)
    .map((item) => ({
      ...item,
      options: shuffleArray(item.options),
    }));
}

function updateProgress() {
  const position = currentQuestionIndex + 1;
  progressText.textContent = `Question ${position} of ${totalQuestions}`;
  progressFill.style.width = `${(position / totalQuestions) * 100}%`;
  progressFill.parentElement.setAttribute("aria-valuenow", String(position));
}

function selectAnswer(button, isCorrect) {
  if (hasAnswered) {
    return;
  }

  hasAnswered = true;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const allOptions = answersContainer.querySelectorAll(".answer-btn");
  button.classList.add("selected");

  allOptions.forEach((option) => {
    option.disabled = true;
    const optionValue = option.dataset.value;

    if (optionValue === currentQuestion.answer) {
      option.classList.add("correct");
    }

    if (option === button && !isCorrect) {
      option.classList.add("wrong");
    }
  });

  if (isCorrect) {
    score += 1;
  }

  nextButton.disabled = false;
  if (currentQuestionIndex === totalQuestions - 1) {
    nextButton.textContent = "Finish Quiz";
  }
}

function renderQuestion() {
  hasAnswered = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  updateProgress();
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";
  nextButton.disabled = true;
  nextButton.textContent = isLastQuestion ? "Finish Quiz" : "Next Question";

  currentQuestion.options.forEach((option) => {
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = "answer-btn";
    optionButton.textContent = option;
    optionButton.dataset.value = option;
    optionButton.addEventListener("click", () => {
      selectAnswer(optionButton, option === currentQuestion.answer);
    });
    answersContainer.appendChild(optionButton);
  });
}

function showResult() {
  quizContent.classList.add("hidden");
  nextButton.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${totalQuestions}.`;
}

function nextQuestion() {
  if (!hasAnswered) {
    return;
  }

  if (currentQuestionIndex >= totalQuestions - 1) {
    showResult();
    return;
  }

  currentQuestionIndex += 1;
  quizContent.classList.add("switching");
  window.setTimeout(() => {
    renderQuestion();
    quizContent.classList.remove("switching");
  }, 190);
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  hasAnswered = false;
  buildQuizSet();
  resultPanel.classList.add("hidden");
  quizContent.classList.remove("hidden");
  nextButton.classList.remove("hidden");
  renderQuestion();
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);

buildQuizSet();
renderQuestion();
