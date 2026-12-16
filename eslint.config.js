import reactPlugin from '@eslint-react/eslint-plugin';
import eslintPluginAstro from 'eslint-plugin-astro';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: ['dist/**', '.astro/**'],
  },
  ...eslintPluginAstro.configs['flat/recommended'],
  reactPlugin.configs['recommended-typescript'],
  reactHooksPlugin.configs.flat.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      'react-hooks/exhaustive-deps': 'off',
    },
  },
  {
    files: ['**/*.astro'],
    rules: {
      // Astro renders template lists without React reconciliation.
      '@eslint-react/no-missing-key': 'off',
    },
  },
  prettier,
];
