import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['**/dist/**', '**/node_modules/**', 'content/**'] },
  js.configs.recommended,
  { files: ['**/*.{js,jsx}'], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } },
  { files: ['client/src/**'], languageOptions: { globals: globals.browser } },
  { files: ['server/**', 'scripts/**', '*.js', 'client/vite.config.js'], languageOptions: { globals: globals.node } },
];
