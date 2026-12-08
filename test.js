import { TEST_CONFIG, getTestById } from "./questions.js";
import { recordAttempt } from "./storage.js";

const params = new URLSearchParams(window.location.search);
const testData = getTestById(params.get("testId"));
const questions = testData.questions;

let currentIndex = 0;
let remainingSeconds = testData.durationSeconds;
let timerInterval = null;
let isSubmitted = false;
const userAnswers = new Array(questions.length).fill(null);

const testTitleHeader = document.getElementById("testTitleHeader");
const timerDisplay = document.getElementById("timerDisplay");
const sectionBanner = document.getElementById("sectionBanner");
const runnerCard = document.getElementById("runnerCard");
const resultCard = document.getElementById("resultCard");
const questionCounter = document.getElementById("questionCounter");
const currentSectionLabel = document.getElementById("currentSectionLabel");
const progressFill = document.getElementById("progressFill");
const stimulusArea = document.getElementById("stimulusArea");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const nextBtn = document.getElementById("nextBtn");

testTitleHeader.textContent = testData.title;

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateTimerUI() {
  timerDisplay.textContent = formatTime(remainingSeconds);
  timerDisplay.classList.remove("warning", "danger");
  if (remainingSeconds <= 120) {
    timerDisplay.classList.add("danger");
  } else if (remainingSeconds <= 300) {
    timerDisplay.classList.add("warning");
  }
}

function startTimer() {
  updateTimerUI();
  timerInterval = setInterval(() => {
    if (isSubmitted) return;
    remainingSeconds -= 1;
    updateTimerUI();
    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      updateTimerUI();
      submitTest("timeout");
    }
  }, 1000);
}

function renderStimulus(q) {
  let html = "";
  if (q.passage) {
    html += `<div class="passage-box">${q.passage}</div>`;
  }
  if (q.tableData) {
    const head = q.tableData.headers.map((h) => `<th>${h}</th>`).join("");
    const body = q.tableData.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
      .join("");
    html += `
      <table class="data-table">
        <caption><strong>${q.tableData.caption || ""}</strong></caption>
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    `;
  }
  if (q.patternPrompt) {
    html += `<div class="passage-box"><strong>${q.patternPrompt}</strong></div>`;
  }
  if (q.chartImage) {
    html += `<img src="${q.chartImage}" alt="Question chart" style="max-width:100%; margin-bottom:1rem; border-radius:8px;" />`;
  }
  stimulusArea.innerHTML = html;
}

function renderQuestion() {
  const q = questions[currentIndex];
  const prev = currentIndex > 0 ? questions[currentIndex - 1] : null;
  const sectionMeta = TEST_CONFIG.sections[q.section] || {
    number: "",
    title: q.section,
    subtitle: "",
  };

  // Show prominent section header banner whenever entering a new section
  if (!prev || prev.section !== q.section) {
    sectionBanner.classList.remove("hidden");
    sectionBanner.innerHTML = `
      <div class="section-banner-tag">Section ${sectionMeta.number}</div>
      <h2>${sectionMeta.title}</h2>
      <p>${sectionMeta.subtitle}</p>
    `;
  } else {
    sectionBanner.classList.add("hidden");
  }

  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  currentSectionLabel.textContent = sectionMeta.title;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  renderStimulus(q);
  questionText.textContent = q.question;

  const letters = ["A", "B", "C", "D", "E"];
  optionsList.innerHTML = q.options
    .map((opt, i) => {
      const selectedClass = userAnswers[currentIndex] === opt ? "selected" : "";
      return `
        <button type="button" class="option-btn ${selectedClass}" data-option="${opt.replace(/"/g, "&quot;")}">
          <span class="option-letter">${letters[i] || i + 1}</span>
          <span>${opt}</span>
        </button>
      `;
    })
    .join("");

  optionsList.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      userAnswers[currentIndex] = btn.dataset.option;
      optionsList
        .querySelectorAll(".option-btn")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      nextBtn.disabled = false;
    });
  });

  nextBtn.disabled = userAnswers[currentIndex] === null;
  nextBtn.textContent =
    currentIndex === questions.length - 1 ? "Submit Test" : "Next Question";
}

function submitTest(reason = "completed") {
  if (isSubmitted) return;
  isSubmitted = true;
  clearInterval(timerInterval);

  let correctCount = 0;
  let answeredCount = 0;

  const sectionBuckets = {
    verbal: { correct: 0, total: 0, percent: 0 },
    numerical: { correct: 0, total: 0, percent: 0 },
    abstract: { correct: 0, total: 0, percent: 0 },
  };

  questions.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    if (chosen !== null) answeredCount += 1;
    const isCorrect = chosen === q.answer;
    if (isCorrect) correctCount += 1;

    if (sectionBuckets[q.section]) {
      sectionBuckets[q.section].total += 1;
      if (isCorrect) sectionBuckets[q.section].correct += 1;
    }
  });

  for (const sec of Object.keys(sectionBuckets)) {
    const b = sectionBuckets[sec];
    b.percent = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
  }

  const scorePercent =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  recordAttempt({
    testId: testData.id,
    testTitle: testData.title,
    reason,
    totalQuestions: questions.length,
    answeredCount,
    correctCount,
    scorePercent,
    sectionStats: sectionBuckets,
  });

  sectionBanner.classList.add("hidden");
  runnerCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const reviewHtml = questions
    .map((q, idx) => {
      const chosen = userAnswers[idx];
      const ok = chosen === q.answer;
      return `
        <div class="review-item ${ok ? "correct" : "incorrect"}">
          <div><strong>Q${idx + 1} (${TEST_CONFIG.sections[q.section]?.title || q.section}):</strong> ${q.question}</div>
          <div style="margin-top:0.35rem; font-size:0.92rem;">
            Your answer: <strong>${chosen ?? "Unanswered"}</strong> · Correct answer: <strong>${q.answer}</strong>
          </div>
          ${q.explanation ? `<div class="stat-sub" style="margin-top:0.3rem;">${q.explanation}</div>` : ""}
        </div>
      `;
    })
    .join("");

  resultCard.innerHTML = `
    <h2>${reason === "timeout" ? "Time Expired — Test Auto-Submitted" : "Test Completed"}</h2>
    <p class="stat-sub">${testData.title} · Scored ${correctCount} out of ${questions.length} (${scorePercent}%)</p>

    <div class="summary-grid" style="margin-top:1.25rem;">
      <div class="stat-card">
        <div class="stat-label">Overall Score</div>
        <div class="stat-value">${scorePercent}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Verbal</div>
        <div class="stat-value">${sectionBuckets.verbal.percent}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Numerical</div>
        <div class="stat-value">${sectionBuckets.numerical.percent}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Abstract</div>
        <div class="stat-value">${sectionBuckets.abstract.percent}%</div>
      </div>
    </div>

    <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.5rem;">
      <a href="index.html" class="btn btn-primary">Back to 10 Super Tests & Prep</a>
      <a href="stats.html" class="btn btn-secondary">View Stats Page</a>
    </div>

    <h3>Answer Review</h3>
    ${reviewHtml}
  `;
}

nextBtn.addEventListener("click", () => {
  if (userAnswers[currentIndex] === null) return;
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    submitTest("completed");
  }
});

renderQuestion();
startTimer();
