'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { DatabaseSync } = require('node:sqlite');
const { readBoard } = require('./lib-lab-board.cjs');

test('local lab snapshot hides codes and respects session expiry', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-lab-')), 'lab.sqlite');
  const db = new DatabaseSync(file);
  try {
    db.exec('CREATE TABLE lab(id INTEGER PRIMARY KEY, data TEXT)');
    const put = s => db.prepare('INSERT OR REPLACE INTO lab VALUES(1,?)').run(JSON.stringify(s));
    put({phase:'pending', code:'123456', until:20});
    assert.deepEqual(readBoard(file, 10), {phase:'pending', tasks:[]});
    put({phase:'active', until:20, tasks:[{id:1, title:'Hello', state:'claimed', owner:'codex'}]});
    assert.deepEqual(readBoard(file, 10).tasks, [{id:'lab-1', title:'Hello', status:'in_progress', owner:'codex'}]);
    assert.deepEqual(readBoard(file, 20), {phase:'closed', tasks:[]});
  } finally { db.close(); }
});
