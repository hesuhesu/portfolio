import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import airbnbConfig from 'eslint-config-airbnb';
import airbnbHooks from 'eslint-config-airbnb/hooks';
import airbnbTypeScript from 'eslint-config-airbnb-typescript';

const tsconfigPath = './tsconfig.json';

export default [
  // JavaScript 기본 recommended 룰
  js.configs.recommended,

  // TypeScript ESLint recommended
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: tsconfigPath
      }
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      prettier: prettierPlugin
    },
    rules: {
      ...airbnbConfig.rules,
      ...airbnbHooks.rules,
      ...airbnbTypeScript.rules,
      ...prettierConfig.rules,
      'prettier/prettier': 'error'
    }
  },
  {
    ignores: ['node_modules/', 'dist/', 'build/', 'public/', 'src/publishing/']
  }
];
