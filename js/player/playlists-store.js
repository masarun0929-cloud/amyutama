// プレイリスト永続化の唯一の所有者(localStorage キー: usatama-amyu-playlists)。
// 読み書きは必ずこのモジュールを経由する(views/playlists.js も委譲)。

// ─── Below-Player: Playlist helpers ──────────────────────────────────────────

export function getPlaylists() {
  try { return JSON.parse(localStorage.getItem('usatama-amyu-playlists') || 'null') || []; }
  catch (_) { return []; }
}

export function savePlaylists(pls) {
  try { localStorage.setItem('usatama-amyu-playlists', JSON.stringify(pls)); } catch (_) {}
}

/** streamKey（または 'mv:<id>'）がいずれかのプレイリストに含まれるか */
export function isStreamInAnyPlaylist(skey) {
  return getPlaylists().some(p => p.streams.includes(skey));
}
