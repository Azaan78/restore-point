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
    // k6 scripts are ES modules that run in k6's own runtime, not in Node.
    files: ['loadtest/**/*.js'],
    languageOptions: {
      sourceType: 'module',
      globals: { __ENV: 'readonly' },
    },
  },
];
