import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';

export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return defineConfig({
    base: (env.VITE_URL_PATH && env.VITE_URL_PATH.trim()) || '/',
    plugins: [
      react(),
      imagetools(),
      visualizer({ filename: './dist/stats.html', open: false }),
    ],
    resolve: {
      alias: [
        {
          find: 'react',
          replacement: path.resolve(__dirname, 'node_modules/react'),
        },
        {
          find: 'react-dom',
          replacement: path.resolve(__dirname, 'node_modules/react-dom'),
        },
        {
          find: 'react/jsx-runtime',
          replacement: path.resolve(
            __dirname,
            'node_modules/react/jsx-runtime',
          ),
        },
        {
          find: 'crypto',
          replacement: false,
        },
      ],
    },
    server: {
      watch: {
        ignored: ['**/node_modules/**', '**/dist/**'],
      },
    },
    build: {
      chunkSizeWarningLimit: 1000,
      cssCodeSplit: true,
      target: 'esnext',
      minify: 'esbuild',
      sourcemap: false,
      rollupOptions: {
        // external 제거: React를 번들에 포함
        // 외부로 빼면 브라우저에서 직접 import해야 하므로 오류 발생
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'axios'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          api: 'modern',
        },
      },
    },
  });
};
