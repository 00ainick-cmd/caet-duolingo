import { storage } from './storage.js';

export function nodeKey(worldId, zoneId, nodeId) {
  return `${worldId}.${zoneId}.${nodeId}`;
}

export function markNodeComplete(worldId, zoneId, nodeId) {
  const completion = storage.getNodeCompletion();
  completion[nodeKey(worldId, zoneId, nodeId)] = { completed: true, completedAt: new Date().toISOString() };
  storage.setNodeCompletion(completion);
}

export function isNodeComplete(worldId, zoneId, nodeId) {
  const completion = storage.getNodeCompletion();
  return Boolean(completion[nodeKey(worldId, zoneId, nodeId)]?.completed);
}

export function getNextNode(manifest, pointer) {
  const nodes = [];
  manifest.worlds.forEach((world) => {
    world.zones.forEach((zone) => {
      zone.nodes.forEach((node) => nodes.push({ worldId: world.id, zoneId: zone.id, nodeId: node.id }));
    });
  });

  const completion = storage.getNodeCompletion();
  return nodes.find((n) => !completion[nodeKey(n.worldId, n.zoneId, n.nodeId)]?.completed) || pointer || nodes[0] || null;
}
