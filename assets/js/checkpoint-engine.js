import { storage } from './storage.js';
import { updateObjectiveMastery } from './mastery-engine.js';

export function scoreCheckpoint(checkpoint, answers) {
  let correctCount = 0;
  const questionResults = checkpoint.questions.map((question) => {
    const selected = answers[question.id];
    const isCorrect = selected === question.correctOption;
    if (isCorrect) correctCount += 1;
    return {
      questionId: question.id,
      objectiveId: question.objectiveId,
      selected,
      correctOption: question.correctOption,
      isCorrect
    };
  });

  const objectiveStats = {};
  questionResults.forEach((result) => {
    if (!objectiveStats[result.objectiveId]) {
      objectiveStats[result.objectiveId] = { correct: 0, total: 0 };
    }
    objectiveStats[result.objectiveId].total += 1;
    if (result.isCorrect) objectiveStats[result.objectiveId].correct += 1;
  });

  const scorePercent = Math.round((correctCount / checkpoint.questions.length) * 100);
  const mastery = updateObjectiveMastery(objectiveStats);
  const passed = scorePercent >= checkpoint.passPercent;

  const zoneCheckpoints = storage.getZoneCheckpoints();
  const key = `${checkpoint.worldId}.${checkpoint.zoneId}`;
  const prior = zoneCheckpoints[key]?.attempts || [];
  const attempt = {
    attemptedAt: new Date().toISOString(),
    scorePercent,
    passed,
    questionResults
  };

  zoneCheckpoints[key] = {
    checkpointId: checkpoint.id,
    scorePercent,
    passed,
    attempts: [attempt, ...prior].slice(0, 10)
  };
  storage.setZoneCheckpoints(zoneCheckpoints);

  return { scorePercent, passed, questionResults, mastery, attempt };
}
