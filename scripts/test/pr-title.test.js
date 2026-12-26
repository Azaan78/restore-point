'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { isValidTitle, TYPES } = require('../pr-title');

const script = path.join(__dirname, '..', 'pr-title.js');

test('accepts the titles this repository already uses', () => {
  for (const title of [
    'feat(api): keep Azure orders across restarts with a file-backed store',
    'feat: add product SKUs and the Y2K site catalogue',
    'docs: changelog, decisions and web notes for the new front end',
    'ci: run the web unit tests on Node 20 and 22',
    'test(e2e): check the web tier through nginx',
    'build(deps): bump docker/login-action from 3 to 4',
    'fix(web): stop the bag footer rebuilding twice',
    'feat(api)!: rename the orders route',
  ]) {
    assert.equal(isValidTitle(title), true, title);
  }
});

test('accepts every listed type', () => {
  for (const type of TYPES) assert.equal(isValidTitle(`${type}: a change`), true, type);
});

test('rejects titles that break the rule', () => {
  for (const title of [
    '',
    'Add stuff',
    'feat add a thing',
    'Feat: capital type',
    'feat:no space after the colon',
    'feat(): empty scope',
    'feat(API): upper case scope',
    'feat(api) missing colon',
    'wip: not a known type',
    'feat: ab',
    'feat:  ',
  ]) {
    assert.equal(isValidTitle(title), false, JSON.stringify(title));
  }
});

test('ignores spaces around the title', () => {
  assert.equal(isValidTitle('  feat: a change  '), true);
});

test('the command exits 0 for a good title and 1, with an explanation, for a bad one', () => {
  const good = spawnSync(process.execPath, [script, 'fix: a real fix'], { encoding: 'utf8' });
  assert.equal(good.status, 0);
  assert.match(good.stdout, /ok:/);

  const bad = spawnSync(process.execPath, [script, 'Add stuff'], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /type\(scope\): summary/);
  assert.match(bad.stderr, /::error title=Pull request title::/);
});

test('the command fails when no title is given', () => {
  assert.equal(spawnSync(process.execPath, [script], { encoding: 'utf8' }).status, 1);
});
