import { getRouteParams, toNodePlayer } from './app-router.js';
import { loadManifest } from './data-loader.js';
import { appendRecentActivity, storage } from './storage.js';
import { getNextNode, isNodeComplete, markNodeComplete } from './progress-engine.js';

function findNode(manifest, worldId, zoneId, nodeId) {
  const world = manifest.worlds.find((w) => w.id === worldId);
  const zone = world?.zones.find((z) => z.id === zoneId);
  const node = zone?.nodes.find((n) => n.id === nodeId);
  return { world, zone, node };
}

async function init() {
  const { world, zone, node } = getRouteParams();
  const manifest = await loadManifest();
  const found = findNode(manifest, world, zone, node);

  if (!found.node) {
    document.getElementById('node-title').textContent = 'Node not found';
    return;
  }

  storage.setCurrentPointer({ worldId: world, zoneId: zone, nodeId: node });
  const done = isNodeComplete(world, zone, node);

  document.getElementById('node-title').textContent = found.node.title;
  document.getElementById('node-est-time').textContent = found.node.estimatedMinutes + ' min';
  document.getElementById('node-objective-refs').textContent = found.node.objectiveRefs.join(', ');
  document.getElementById('node-status').textContent = done ? 'Completed' : 'Not completed';
  document.getElementById('node-frame').src = `../${found.node.htmlPath}`;

  document.getElementById('mark-complete').addEventListener('click', () => {
    markNodeComplete(world, zone, node);
    appendRecentActivity({ type: 'Node completion', label: `${found.zone.title} - ${found.node.title}` });
    document.getElementById('node-status').textContent = 'Completed';
  });

  document.getElementById('go-next-node').addEventListener('click', () => {
    const next = getNextNode(manifest, { worldId: world, zoneId: zone, nodeId: node });
    if (next) {
      toNodePlayer(next.worldId, next.zoneId, next.nodeId);
    }
  });
}

init();
