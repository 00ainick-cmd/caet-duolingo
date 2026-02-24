import { storage } from './storage.js';

function toStatus(correctRate) {
  if (correctRate >= 0.8) return 'proficient';
  if (correctRate >= 0.5) return 'developing';
  return 'not_started';
}

export function updateObjectiveMastery(objectiveStats) {
  const mastery = storage.getObjectiveMastery();
  Object.entries(objectiveStats).forEach(([objectiveId, stat]) => {
    mastery[objectiveId] = {
      correct: stat.correct,
      total: stat.total,
      status: toStatus(stat.total === 0 ? 0 : stat.correct / stat.total),
      updatedAt: new Date().toISOString()
    };
  });
  storage.setObjectiveMastery(mastery);
  return mastery;
}
