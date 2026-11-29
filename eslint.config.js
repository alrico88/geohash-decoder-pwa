import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  {
    ignores: ['dist/**', 'dev-dist/**', 'node_modules/**'],
  },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      quotes: ['error', 'single'],
      semi: 'error',
      'object-curly-spacing': 'error',
      'arrow-parens': ['error', 'always'],
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    // Templates are Pug, which eslint-plugin-vue cannot parse, so bindings used
    // only in templates look unused.
    files: ['**/*.vue'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['vite.config.js', 'eslint.config.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
];
