'use strict';

/**
 * The pull request title rule: a conventional commit, `type(scope): summary`.
 * The history already follows it, for example `feat(api): add stock control`.
 * Run by the "Pull request title" workflow: node scripts/pr-title.js "<title>"
 */
const TYPES = [
  'feat',
  'fix',
  'docs',
  'test',
  'ci',
  'build',
  'chore',
  'refactor',
  'perf',
  'style',
  'revert',
];

const SCOPE = /^\([a-z0-9._/-]+\)$/;

// type, an optional (scope) of lower-case words, an optional ! for a breaking change, then a
// colon, a space and a summary of at least three characters. Checked with plain string steps
// rather than one big pattern, so each rule is easy to read and nothing can backtrack.
function isValidTitle(title) {
  const text = String(title).trim();
  const colon = text.indexOf(': ');
  if (colon < 1) return false;
  if (text.slice(colon + 2).trim().length < 3) return false;

  let head = text.slice(0, colon);
  if (head.endsWith('!')) head = head.slice(0, -1);
  const open = head.indexOf('(');
  const type = open === -1 ? head : head.slice(0, open);
  if (!TYPES.includes(type)) return false;
  return open === -1 || SCOPE.test(head.slice(open));
}

function explain(title) {
  return (
    `The title "${title}" does not follow the rule.\n` +
    'Use "type(scope): summary", for example "feat(api): add stock control".\n' +
    `Types: ${TYPES.join(', ')}. The scope is optional and lower case.`
  );
}

if (require.main === module) {
  const title = process.argv[2] || '';

  if (isValidTitle(title)) {
    console.log(`ok: ${title}`);
  } else {
    console.error(`::error title=Pull request title::${explain(title).replace(/\n/g, ' ')}`);
    console.error(explain(title));
    process.exit(1);
  }
}

module.exports = { isValidTitle, TYPES };
