'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('public/health.json equals expected canary health object', () => {
  const healthPath = path.join(__dirname, 'public', 'health.json');
  const actual = JSON.parse(fs.readFileSync(healthPath, 'utf8'));

  assert.deepStrictEqual(actual, {
    service: 'antigravity-mac-canary',
    status: 'ok',
  });
});
