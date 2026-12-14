module.exports = {
  extends: ['plugin:prettier/recommended'],
  ignorePatterns: [
    'node_modules/',
    'dist/',
    'build/',
    'public/',
    'src/publishing/',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'error',
  },
};
