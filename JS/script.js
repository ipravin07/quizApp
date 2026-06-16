const QUESTIONS = [
  {
    category: "Data Structures",
    q: "What is the time complexity of searching in a balanced Binary Search Tree (BST)?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: 1,
    explain: "A balanced BST halves the search space at each step → O(log n).",
  },
  {
    category: "Algorithms",
    q: "Which sorting algorithm has the best average-case time complexity?",
    options: [
      "Bubble Sort — O(n²)",
      "Merge Sort — O(n log n)",
      "Insertion Sort — O(n²)",
      "Selection Sort — O(n²)",
    ],
    answer: 1,
    explain:
      "Merge Sort guarantees O(n log n) in all cases via divide and conquer.",
  },
  {
    category: "OOP",
    q: "Which OOP principle hides internal implementation details and exposes only necessary functionality?",
    options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
    answer: 3,
    explain:
      "Abstraction hides complexity. Encapsulation bundles data + methods together.",
  },
  {
    category: "Operating Systems",
    q: "In the context of OS, what does 'deadlock' mean?",
    options: [
      "A process using 100% CPU",
      "Two or more processes waiting for each other's resources forever",
      "Memory overflow error",
      "An interrupted system call",
    ],
    answer: 1,
    explain:
      "Deadlock = circular wait where each process holds a resource the other needs.",
  },
  {
    category: "Networking",
    q: "Which layer of the OSI model does HTTP operate at?",
    options: [
      "Layer 3 — Network",
      "Layer 4 — Transport",
      "Layer 6 — Presentation",
      "Layer 7 — Application",
    ],
    answer: 3,
    explain:
      "HTTP is an Application layer (Layer 7) protocol in the OSI model.",
  },
  {
    category: "Data Structures",
    q: "A stack follows which order of operation?",
    options: ["FIFO", "LIFO", "Random Access", "Priority-based"],
    answer: 1,
    explain: "Stack = Last In, First Out (LIFO). Think: a pile of plates.",
  },
  {
    category: "Databases",
    q: "What does SQL's <code>JOIN</code> clause do?",
    options: [
      "Deletes rows from a table",
      "Combines rows from two or more tables based on a related column",
      "Creates a new database",
      "Sorts query results",
    ],
    answer: 1,
    explain:
      "JOIN merges rows from multiple tables using a matching column (usually a key).",
  },
  {
    category: "Algorithms",
    q: "What is the space complexity of a recursive Fibonacci function without memoization?",
    options: ["O(1)", "O(log n)", "O(n)", "O(2ⁿ)"],
    answer: 2,
    explain:
      "The call stack depth grows linearly → O(n) space, even though time is O(2ⁿ).",
  },
  {
    category: "OOP",
    q: "In Java/C++, what is method overloading?",
    options: [
      "A child class redefines a parent method",
      "Multiple methods with the same name but different parameters",
      "Calling a method on a null object",
      "A method that returns void",
    ],
    answer: 1,
    explain:
      "Overloading = same method name, different signatures (compile-time polymorphism).",
  },
  {
    category: "Operating Systems",
    q: "What is virtual memory?",
    options: [
      "RAM that is currently unused",
      "A technique using disk space to extend apparent RAM",
      "Cache memory on the CPU",
      "Read-only memory",
    ],
    answer: 1,
    explain:
      "Virtual memory uses disk (swap space) to simulate more RAM than physically exists.",
  },
];

const KEYS = ["A", "B", "C", "D"];
let currentQ = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let skipped = 0;
let timer = null;
let timeLeft = 15;
let answered = false;
let shuffled = [];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function showScreen(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function startQuiz() {
  currentQ = 0;
  score = 0;
  correct = 0;
  wrong = 0;
  skipped = 0;
  shuffled = shuffle(QUESTIONS);
  showScreen("screen-quiz");
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const data = shuffled[currentQ];

  document.getElementById("q-num").textContent = currentQ + 1;
  document.getElementById("score-display").textContent = score;
  document.getElementById("progress-fill").style.width =
    ((currentQ + 1) / 10) * 100 + "%";
  document.getElementById("q-category").textContent = "// " + data.category;
  document.getElementById("question-text").innerHTML = data.q;
  document.getElementById("feedback").className = "feedback";
  document.getElementById("next-btn").style.display = "none";

  const optContainer = document.getElementById("options");
  optContainer.innerHTML = "";
  data.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `<span class="option-key">${KEYS[i]}</span><span>${opt}</span>`;
    btn.onclick = () => selectAnswer(i);
    optContainer.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 15;
  updateTimerUI();

  timer = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timer);
      timeExpired();
    }
  }, 1000);
}

function updateTimerUI() {
  const label = document.getElementById("timer-label");
  const fill = document.getElementById("timer-fill");
  const pct = (timeLeft / 15) * 100;

  label.textContent = timeLeft;
  fill.style.width = pct + "%";

  if (timeLeft <= 5) {
    fill.style.background = "var(--timer-low)";
    label.style.color = "var(--red)";
  } else {
    fill.style.background = "var(--timer-full)";
    label.style.color = "var(--text)";
  }
}

function timeExpired() {
  if (answered) return;
  answered = true;
  skipped++;

  const data = shuffled[currentQ];
  const opts = document.querySelectorAll(".option");
  opts.forEach((o) => (o.disabled = true));
  opts[data.answer].classList.add("correct");

  showFeedback(
    false,
    `⏱ Time's up! Correct answer: ${KEYS[data.answer]}. ${data.explain}`,
    true,
  );
  document.getElementById("next-btn").style.display = "block";
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const data = shuffled[currentQ];
  const opts = document.querySelectorAll(".option");
  opts.forEach((o) => (o.disabled = true));

  if (idx === data.answer) {
    opts[idx].classList.add("correct");
    score += 10;
    correct++;
    showFeedback(true, `✓ Correct! ${data.explain}`, false);
  } else {
    opts[idx].classList.add("wrong");
    opts[data.answer].classList.add("correct");
    wrong++;
    showFeedback(false, `✗ Wrong. ${data.explain}`, false);
  }

  document.getElementById("score-display").textContent = score;
  document.getElementById("next-btn").style.display = "block";
}

function showFeedback(isCorrect, msg, isSkip) {
  const fb = document.getElementById("feedback");
  fb.innerHTML = msg;
  fb.className = "feedback show " + (isCorrect ? "correct-fb" : "wrong-fb");
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= 10) {
    showResult();
  } else {
    loadQuestion();
  }
}

function showResult() {
  showScreen("screen-result");
  document.getElementById("final-score").textContent = score;
  document.getElementById("stat-correct").textContent = correct;
  document.getElementById("stat-wrong").textContent = wrong;
  document.getElementById("stat-skipped").textContent = skipped;

  const rankTitle = document.getElementById("rank-title");
  const rankDesc = document.getElementById("rank-desc");
  const fs = document.getElementById("final-score");

  if (score === 100) {
    rankTitle.textContent = "🏆 Perfect Score";
    rankDesc.textContent =
      "Flawless execution. You clearly know your CS fundamentals cold.";
    fs.style.color = "var(--green)";
  } else if (score >= 80) {
    rankTitle.textContent = "🔥 Senior Dev";
    rankDesc.textContent =
      "Strong fundamentals. A couple more review sessions and you're unstoppable.";
    fs.style.color = "var(--accent)";
  } else if (score >= 60) {
    rankTitle.textContent = "⚡ Junior Dev";
    rankDesc.textContent =
      "Solid base. Keep practicing the weak topics — you're on the right track.";
    fs.style.color = "var(--accent)";
  } else if (score >= 40) {
    rankTitle.textContent = "📚 Keep Grinding";
    rankDesc.textContent =
      "Good attempt! Revisit Data Structures and OS concepts for a big boost.";
    fs.style.color = "var(--muted)";
  } else {
    rankTitle.textContent = "🐣 Just Getting Started";
    rankDesc.textContent =
      "Every expert was once a beginner. Review the basics and come back stronger.";
    fs.style.color = "var(--red)";
  }
}

function restartQuiz() {
  startQuiz();
}
function showStart() {
  clearInterval(timer);
  showScreen("screen-start");
}