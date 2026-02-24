import { loadManifest } from './data-loader.js';
import { getNextNode, isNodeComplete } from './progress-engine.js';
import { storage } from './storage.js';
import { toCheckpoint, toNodePlayer } from './app-router.js';

function renderRecentActivity() {
  const list = document.getElementById('recent-activity');
  const events = storage.getRecentActivity();
  list.innerHTML = events.length
    ? events.map((event) => `<li>${event.type}: ${event.label} <span class="small">(${new Date(event.timestamp).toLocaleString()})</span></li>`).join('')
    : '<li>No activity yet.</li>';
}

function zoneStatus(worldId, zoneId) {
  const results = storage.getZoneCheckpoints();
  const key = `${worldId}.${zoneId}`;
  const result = results[key];
  if (!result) return 'Not attempted';
  return result.passed ? `Passed (${result.scorePercent}%)` : `In progress (${result.scorePercent}%)`;
}

function renderWorlds(manifest) {
  const wrap = document.getElementById('dashboard-worlds');
  wrap.innerHTML = manifest.worlds.map((world) => {
    const zones = world.zones.map((zone) => {
      const nodes = zone.nodes.map((node) => {
        const done = isNodeComplete(world.id, zone.id, node.id);
        return `<div class="node-row">
          <strong>${node.title}</strong> - ${done ? '✅ Complete' : '⬜ Not complete'}
          <button data-node="${world.id}|${zone.id}|${node.id}">Open Node</button>
        </div>`;
      }).join('');

      return `<details class="zone-card">
        <summary><strong>${zone.title}</strong> | Checkpoint: ${zoneStatus(world.id, zone.id)}</summary>
        ${nodes}
        <button data-checkpoint="${world.id}|${zone.id}">Launch Checkpoint</button>
      </details>`;
    }).join('');

    return `<section class="world-card"><h3>${world.title}</h3>${zones}</section>`;
  }).join('');

  wrap.querySelectorAll('[data-node]').forEach((button) => {
    button.addEventListener('click', () => {
      const [worldId, zoneId, nodeId] = button.dataset.node.split('|');
      storage.setCurrentPointer({ worldId, zoneId, nodeId });
      toNodePlayer(worldId, zoneId, nodeId);
    });
  });

  wrap.querySelectorAll('[data-checkpoint]').forEach((button) => {
    button.addEventListener('click', () => {
      const [worldId, zoneId] = button.dataset.checkpoint.split('|');
      toCheckpoint(worldId, zoneId);
    });
  });
}

async function init() {
  const manifest = await loadManifest();
  renderWorlds(manifest);
  renderRecentActivity();

  document.getElementById('resume-next-node').addEventListener('click', () => {
    const next = getNextNode(manifest, storage.getCurrentPointer());
    if (next) toNodePlayer(next.worldId, next.zoneId, next.nodeId);
  });

  document.getElementById('go-practice').addEventListener('click', () => {
    window.location.href = './practice.html';
  });
}

init();
