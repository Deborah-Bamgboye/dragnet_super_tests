import {
  SUPER_TESTS,
  ADDITIONAL_NUMERICAL_PREP,
  ABSTRACT_REASONING_PREP,
} from "./questions.js";
import { getDashboardStats } from "./storage.js";

const hubSummaryEl = document.getElementById("hubSummary");
const testsGridEl = document.getElementById("testsGrid");
const numPrepGridEl = document.getElementById("numPrepGrid");
const absPrepGridEl = document.getElementById("absPrepGrid");

function renderCard(item, stats, defaultMins) {
  const record = stats.bestByTest[item.id];
  const badgeHtml = record
    ? `<span class="badge badge-success">Best: ${record.bestPercent}%</span>`
    : `<span class="badge badge-neutral">Not Attempted</span>`;

  const attemptsNote = record
    ? `Attempts: ${record.attemptsCount} · Best: ${record.bestCorrect}/${record.totalQuestions}`
    : `${item.questionCount} questions · ${defaultMins} mins`;

  return `
    <article class="test-card">
      <div>
        <div class="test-card-top">
          <h3>${item.title}</h3>
          ${badgeHtml}
        </div>
        <p class="test-meta">${attemptsNote}</p>
      </div>
      <a href="test.html?testId=${encodeURIComponent(item.id)}" class="btn btn-primary">
        ${record ? "Retake" : "Start"}
      </a>
    </article>
  `;
}

function renderHub() {
  const stats = getDashboardStats();
  const totalTrackable =
    SUPER_TESTS.length + ADDITIONAL_NUMERICAL_PREP.length + ABSTRACT_REASONING_PREP.length;

  hubSummaryEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Super Tests Completed</div>
      <div class="stat-value">${stats.uniqueTestsCompleted} / ${totalTrackable}</div>
      <div class="stat-sub">${stats.totalAttempts} total attempt(s)</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Overall Average</div>
      <div class="stat-value">${stats.overallAveragePercent !== null ? `${stats.overallAveragePercent}%` : "—"}</div>
      <div class="stat-sub">Across all submitted tests</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Questions Answered</div>
      <div class="stat-value">${stats.totalQuestionsAnswered}</div>
      <div class="stat-sub">Cumulative responses</div>
    </div>
  `;

  testsGridEl.innerHTML = SUPER_TESTS.map((t) => renderCard(t, stats, 50)).join("");
  numPrepGridEl.innerHTML = ADDITIONAL_NUMERICAL_PREP.map((t) => renderCard(t, stats, 20)).join("");
  absPrepGridEl.innerHTML = ABSTRACT_REASONING_PREP.map((t) => renderCard(t, stats, 25)).join("");
}

renderHub();
