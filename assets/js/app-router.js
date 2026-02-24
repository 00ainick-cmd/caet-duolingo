export function getRouteParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    world: params.get('world'),
    zone: params.get('zone'),
    node: params.get('node')
  };
}

export function toNodePlayer(worldId, zoneId, nodeId) {
  window.location.href = `./node-player.html?world=${worldId}&zone=${zoneId}&node=${nodeId}`;
}

export function toCheckpoint(worldId, zoneId) {
  window.location.href = `./checkpoint.html?world=${worldId}&zone=${zoneId}`;
}
