const KEYS = {
  nodeCompletion: 'caet.nodeCompletion',
  zoneCheckpoints: 'caet.zoneCheckpoints',
  objectiveMastery: 'caet.objectiveMastery',
  recentActivity: 'caet.recentActivity',
  currentPointer: 'caet.currentPointer'
};

function getJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getNodeCompletion: () => getJson(KEYS.nodeCompletion, {}),
  setNodeCompletion: (value) => setJson(KEYS.nodeCompletion, value),

  getZoneCheckpoints: () => getJson(KEYS.zoneCheckpoints, {}),
  setZoneCheckpoints: (value) => setJson(KEYS.zoneCheckpoints, value),

  getObjectiveMastery: () => getJson(KEYS.objectiveMastery, {}),
  setObjectiveMastery: (value) => setJson(KEYS.objectiveMastery, value),

  getRecentActivity: () => getJson(KEYS.recentActivity, []),
  setRecentActivity: (value) => setJson(KEYS.recentActivity, value),

  getCurrentPointer: () => getJson(KEYS.currentPointer, null),
  setCurrentPointer: (value) => setJson(KEYS.currentPointer, value)
};

export function appendRecentActivity(entry) {
  const history = storage.getRecentActivity();
  history.unshift({ ...entry, timestamp: new Date().toISOString() });
  storage.setRecentActivity(history.slice(0, 20));
}
