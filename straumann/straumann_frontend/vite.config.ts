import { defineConfig, loadEnv, type ConfigEnv } from 'vite';
import svgr from 'vite-plugin-svgr';
import react from '@vitejs/plugin-react';
import path from 'path';

export default ({ mode }: ConfigEnv) => {
  const env = loadEnv(mode, process.cwd(), '');

  return defineConfig({
    base: env.VITE_URL_PATH || '/',
    plugins: [react(), svgr()],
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
      ],
    },
    server: {
      port: 2601,
      strictPort: true, // 2601 사용 중이면 에러 발생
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
