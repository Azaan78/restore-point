// ESLint flat config: recommended rules for plain Node.js (CommonJS) code.
const js = require('@eslint/js');
const globals = require('globals');
const security = require('eslint-plugin-security');

module.exports = [
  { ignores: ['node_modules/**', 'web/js/scene.bundle.js'] },
  js.configs.recommended,
  // Static security checks (unsafe regex, eval, child_process, object injection and similar).
  security.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
    rules: {
      'no-unused-vars': 'error',
      eqeqeq: 'error',
    },
  },
  {
    // The web tier runs in the browser.
    files: ['web/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser },
    },
  },
  {
    // The API tests build their file paths inside a temporary folder they create themselves.
    files: ['api/test/**/*.js'],
    rules: { 'security/detect-non-literal-fs-filename': 'off' },
  },
  {
    // Unit tests for the web scripts run in Node and load the browser scripts as text.
    files: ['web/test/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
  },
  {
    // web/js/shop.js comes from the storefront's design tool. Its 40 object-injection warnings
    // were each read: every one is a bracket lookup in a table the script defines itself (guide
    // names, page ids, the HTML escape map, the size charts, the search synonyms), keyed by an id
    // from its own markup, a guide name or a search word. A hostile key can only return a
    // built-in property, which renders nothing or matches nothing (a search for "constructor"
    // finds no products); nothing is evaluated, sent to a server or used as a file path. The rule
    // is off for this one file so that a new warning anywhere else fails the build
    // (`eslint . --max-warnings 0`) instead of being lost among forty known ones.
    files: ['web/js/shop.js'],
    rules: { 'security/detect-object-injection': 'off' },
  },
  {
    // k6 scripts are ES modules that run in k6's own runtime, not in Node.
    files: ['loadtest/**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: { __ENV: 'readonly' },
    },
  },
];
