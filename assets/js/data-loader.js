export async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }
  return response.json();
}

export async function loadManifest() {
  return loadJson('../data/manifest.json');
}

export async function loadObjectiveMap() {
  return loadJson('../data/objectives_master_map.json');
}

export async function loadCheckpoint(worldId, zoneId) {
  return loadJson(`../data/checkpoints/${worldId}_${zoneId}_checkpoint.json`);
}

export async function loadPracticeCatalog() {
  return loadJson('../data/practice_catalog.json');
}

export async function loadPracticeBank(bankPath) {
  return loadJson(`../data/question-banks/${bankPath}`);
}
