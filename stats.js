import { SUPER_TESTS } from "./questions.js";
import { getDashboardStats, clearAllProgress } from "./storage.js";

const statsSummaryEl = document.getElementById("statsSummary");
const sectionBarsEl = document.getElementById("sectionBars");
const bestTableBody = document.querySelector("#bestScoresTable tbody");
const recentTableBody = document.querySelector("#recentAttemptsTable tbody");
const resetStatsBtn = document.getElementById("resetStatsBtn");

function renderStats() {
  const stats = getDashboardStats();

  statsSummaryEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Questions Answered</div>
      <div class="stat-value">${stats.totalQuestionsAnswered}</div>
      <div class="stat-sub">Across ${stats.totalAttempts} attempt(s)</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Tests Completed</div>
      <div class="stat-value">${stats.uniqueTestsCompleted} / ${SUPER_TESTS.length}</div>
      <div class="stat-sub">Unique super tests taken</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Overall Average Score</div>
      <div class="stat-value">${stats.overallAveragePercent !== null ? `${stats.overallAveragePercent}%` : "—"}</div>
      <div class="stat-sub">Mean across all attempts</div>
    </div>
  `;

  const sectionLabels = [
    { key: "verbal", label: "Verbal Reasoning" },
    { key: "numerical", label: "Numerical Reasoning" },
    { key: "abstract", label: "Abstract Reasoning" },
  ];

  sectionBarsEl.innerHTML = sectionLabels
    .map(({ key, label }) => {
      const avg = stats.sectionAverages[key];
      const display = avg !== null ? `${avg}%` : "No data yet";
      const width = avg !== null ? avg : 0;
      return `
        <div>
          <div class="bar-row-head">
            <span>${label}</span>
            <span>${display}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${width}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  bestTableBody.innerHTML = SUPER_TESTS.map((test) => {
    const rec = stats.bestByTest[test.id];
    return `
      <tr>
        <td><strong>${test.title}</strong></td>
        <td>${rec ? `<span class="badge badge-success">Completed</span>` : `<span class="badge badge-neutral">Pending</span>`}</td>
        <td>${rec ? rec.attemptsCount : 0}</td>
        <td>${rec ? `${rec.bestCorrect} / ${rec.totalQuestions}` : "—"}</td>
        <td><strong>${rec ? `${rec.bestPercent}%` : "—"}</strong></td>
        <td><a href="test.html?testId=${test.id}" class="btn btn-secondary" style="padding:0.35rem 0.75rem; font-size:0.85rem;">${rec ? "Retake" : "Start"}</a></td>
      </tr>
    `;
  }).join("");

  if (stats.recentAttempts.length === 0) {
    recentTableBody.innerHTML = `<tr><td colspan="5" style="color:var(--muted);">No test attempts recorded yet.</td></tr>`;
  } else {
    recentTableBody.innerHTML = stats.recentAttempts
      .map((att) => {
        const dateStr = new Date(att.submittedAt).toLocaleString();
        return `
          <tr>
            <td>${dateStr}</td>
            <td>${att.testTitle || `Super Test ${att.testId}`}</td>
            <td>${att.answeredCount} / ${att.totalQuestions}</td>
            <td><strong>${att.scorePercent}%</strong> (${att.correctCount}/${att.totalQuestions})</td>
            <td>${att.reason === "timeout" ? "Auto-submitted (Timeout)" : "Completed"}</td>
          </tr>
        `;
      })
      .join("");
  }
}

resetStatsBtn.addEventListener("click", () => {
  if (confirm("Clear all saved test scores and progress?")) {
    clearAllProgress();
    renderStats();
  }
});

renderStats();
