import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

// 신규 React Web용. 기존 설정이 있다면 덮어쓰지 말고 병합하세요.
export default [
  { ignores: ['node_modules/**', 'dist/**', 'build/**', 'coverage/**', 'artifacts/**'] },
  { ...js.configs.recommended, files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'] },
  ...tseslint.configs.recommended.map((config) => ({ ...config, files: ['**/*.{ts,tsx}'] })),
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  {
    files: ['**/*.{mjs,cjs}', '*.{js,ts}', 'scripts/**/*.{js,ts}'],
    languageOptions: { globals: globals.node },
  },
  prettier,
];
