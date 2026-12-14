'use strict';

// Read only the demo's board. Never load a real office or expose a pairing code.
function readBoard(filename, now = Date.now()) {
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(filename, { readOnly: true });
  try {
    const row = db.prepare('SELECT data FROM lab WHERE id=1').get();
    const s = row && JSON.parse(row.data);
    if (!s || !Number.isFinite(s.until) || s.until <= now)
      return { phase: 'closed', tasks: [] };
    if (s.phase === 'pending') return { phase: 'pending', tasks: [] };
    if (s.phase !== 'active' || !Array.isArray(s.tasks)) throw Error('Invalid lab board');
    const states = { open: 'todo', claimed: 'in_progress', done: 'done' };
    const tasks = s.tasks.map(t => {
      if (!Number.isSafeInteger(t.id) || typeof t.title !== 'string' ||
          !Object.hasOwn(states, t.state)) throw Error('Invalid lab task');
      return { id: 'lab-' + t.id, title: t.title.slice(0, 500), status: states[t.state],
        owner: ['codex', 'opencode', 'isycode'].includes(t.owner) ? t.owner : null };
    });
    return { phase: 'active', tasks };
  } finally { db.close(); }
}

module.exports = { readBoard };
