const STORAGE_KEY = "dragnet_super_tests_attempts_v1";

export function getAttempts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to read attempts from localStorage:", err);
    return [];
  }
}

export function recordAttempt(attempt) {
  const attempts = getAttempts();
  const entry = {
    attemptId: `att_${Date.now()}`,
    submittedAt: new Date().toISOString(),
    ...attempt,
  };
  attempts.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
  return entry;
}

export function getTotalQuestionsAnswered() {
  return getAttempts().reduce(
    (sum, att) => sum + (Number(att.answeredCount) || 0),
    0
  );
}

export function getBestScoresByTest() {
  const map = {};
  for (const att of getAttempts()) {
    const id = Number(att.testId);
    if (!map[id]) {
      map[id] = {
        bestPercent: att.scorePercent,
        bestCorrect: att.correctCount,
        totalQuestions: att.totalQuestions,
        attemptsCount: 1,
      };
    } else {
      map[id].attemptsCount += 1;
      if (att.scorePercent > map[id].bestPercent) {
        map[id].bestPercent = att.scorePercent;
        map[id].bestCorrect = att.correctCount;
        map[id].totalQuestions = att.totalQuestions;
      }
    }
  }
  return map;
}

export function getAveragePercentBySection() {
  const sections = ["verbal", "numerical", "abstract"];
  const totals = {
    verbal: { sum: 0, count: 0 },
    numerical: { sum: 0, count: 0 },
    abstract: { sum: 0, count: 0 },
  };

  for (const att of getAttempts()) {
    if (!att.sectionStats) continue;
    for (const sec of sections) {
      const stat = att.sectionStats[sec];
      if (stat && stat.total > 0 && typeof stat.percent === "number") {
        totals[sec].sum += stat.percent;
        totals[sec].count += 1;
      }
    }
  }

  return {
    verbal:
      totals.verbal.count > 0
        ? Math.round(totals.verbal.sum / totals.verbal.count)
        : null,
    numerical:
      totals.numerical.count > 0
        ? Math.round(totals.numerical.sum / totals.numerical.count)
        : null,
    abstract:
      totals.abstract.count > 0
        ? Math.round(totals.abstract.sum / totals.abstract.count)
        : null,
  };
}

export function getDashboardStats() {
  const attempts = getAttempts();
  const bestByTest = getBestScoresByTest();
  const completedTestIds = Object.keys(bestByTest).map(Number);

  const overallAveragePercent =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, att) => sum + (att.scorePercent || 0), 0) /
            attempts.length
        )
      : null;

  return {
    totalAttempts: attempts.length,
    uniqueTestsCompleted: completedTestIds.length,
    totalQuestionsAnswered: getTotalQuestionsAnswered(),
    overallAveragePercent,
    sectionAverages: getAveragePercentBySection(),
    bestByTest,
    recentAttempts: attempts.slice(0, 15),
  };
}

export function clearAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
}
