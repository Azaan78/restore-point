// ESLint flat config: recommended rules for plain Node.js (CommonJS) code.
const js = require('@eslint/js');
const globals = require('globals');
const security = require('eslint-plugin-security');

module.exports = [
  { ignores: ['node_modules/**'] },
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
];
