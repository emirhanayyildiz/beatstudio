'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'beatmaker-sentezleyici.html'), 'utf8');

test('sequencer and piano UI use DOM APIs instead of HTML string insertion', () => {
  assert.doesNotMatch(html, /\.innerHTML\s*=/);
  assert.match(html, /gridContainer\.replaceChildren\(\)/);
  assert.match(html, /noteLabel\.textContent = n\.note/);
  assert.match(html, /keyLabel\.textContent = n\.kbd/);
  assert.match(html, /keyEl\.append\(noteLabel, keyLabel\)/);
});
