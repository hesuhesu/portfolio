import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const urlPath = process.env.VITE_URL_PATH ?? '/';
const base =
  urlPath === '/' ? '/' : urlPath.endsWith('/') ? urlPath : `${urlPath}/`;

const injectViteBaseUrl = (content: string) => {
  const withClause = `($vite-base-url: "${base}")`;

  if (
    content.includes("@use './variables' with") ||
    content.includes('@use "./variables" with') ||
    content.includes("@use '../common/variables' with") ||
    content.includes('@use "../common/variables" with')
  ) {
    return content;
  }

  return content
    .replace(
      /@use ['"]\.\/variables['"];/g,
      `@use './variables' with ${withClause};`,
    )
    .replace(
      /@use ['"]\.\.\/common\/variables['"];/g,
      `@use '../common/variables' with ${withClause};`,
    );
};

/** SCSS partial마다 variables 모듈에 base 주입 */
const scssInjectBasePlugin = (): Plugin => ({
  name: 'scss-inject-vite-base',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('.scss')) return null;
    return {
      code: injectViteBaseUrl(code),
      map: null,
    };
  },
});

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [scssInjectBasePlugin(), react()],
  server: {
    port: 3001,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
