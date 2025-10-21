const quiz = [
  {
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "var", "both b and c"],
    correct: "both b and c"
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["pop()", "push()", "shift()", "slice()"],
    correct: "push()"
  },
  {
    question: "What does the === operator do?",
    options: [
      "Compares two values ignoring type",
      "Compares values and type",
      "Assigns a value",
      "Performs bitwise comparison"
    ],
    correct: "Compares values and type"
  },
  {
    question: "Which is NOT a JavaScript data type?",
    options: ["boolean", "number", "float", "string"],
    correct: "float"
  },
  {
    question: "Which event handles a click in HTML?",
    options: ["onhover", "onclick", "onchange", "onpress"],
    correct: "onclick"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");

function loadQuestion(index) {
  const q = quiz[index];
  questionEl.innerText = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const li = document.createElement("li");
    li.innerText = option;

    li.addEventListener("click", () => {
      checkAnswer(option, q.correct);
    });

    optionsEl.appendChild(li);
  });

  resultEl.innerText = "";
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    score++;
  }

  if (currentQuestion < quiz.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.innerText = "Quiz Completed!";
  optionsEl.innerHTML = "";
  prevBtn.style.display = "none";
  nextBtn.style.display = "none";
  resultEl.innerText = `Your score: ${score} / ${quiz.length}`;
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < quiz.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion(currentQuestion);
  }
});

loadQuestion(currentQuestion);
