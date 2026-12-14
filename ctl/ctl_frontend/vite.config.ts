// import { defineConfig, loadEnv } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd());

//   return {
//     plugins: [react()],
//     base: env.VITE_BASE_URL,
//     css: {
//       preprocessorOptions: {
//         scss: {
//           api: 'modern',
//         },
//       },
//     },
//   };
// });

import { defineConfig, loadEnv, type ConfigEnv } from 'vite';
import svgr from 'vite-plugin-svgr';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

const vendorChunk = (id: string): string | undefined => {
  if (!id.includes('node_modules')) return undefined;

  if (id.includes('ag-grid')) return 'vendor-ag-grid';
  if (
    id.includes('echarts') ||
    id.includes('apexcharts') ||
    id.includes('zrender')
  ) {
    return 'vendor-charts';
  }
  if (id.includes('tinymce')) return 'vendor-tinymce';
  if (id.includes('@fullcalendar')) return 'vendor-fullcalendar';
  if (id.includes('@mui') || id.includes('@emotion')) return 'vendor-mui';

  return undefined;
};

export default ({ mode }: ConfigEnv) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isProd = mode === 'prod';
  const analyze =
    env.ANALYZE === '1' || env.ANALYZE === 'true' || env.ANALYZE === 'TRUE';

  return defineConfig({
    base: env.VITE_BASE_URL || '/',
    plugins: [
      react(),
      svgr(),
      ...(analyze
        ? [
            visualizer({
              filename: 'bundle-stats/stats.html',
              template: 'treemap',
              gzipSize: true,
              brotliSize: true,
              open: false,
            }),
            visualizer({
              filename: 'bundle-stats/stats.raw.json',
              template: 'raw-data',
              gzipSize: true,
              brotliSize: true,
              open: false,
            }),
          ]
        : []),
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    server: {
      port: 2603,
      strictPort: true,
      watch: {
        ignored: ['**/node_modules/**', '**/dist/**'],
      },
      warmup: {
        clientFiles: [
          './src/main.tsx',
          './src/App.tsx',
          './src/router/RouterConfig.tsx',
        ],
      },
    },
    build: {
      chunkSizeWarningLimit: 1000,
      cssCodeSplit: true,
      target: 'es2020',
      minify: 'esbuild',
      sourcemap: false,
      reportCompressedSize: false,
      rollupOptions: {
        output: {
          manualChunks: vendorChunk,
        },
      },
    },
    esbuild: {
      drop: isProd ? ['console', 'debugger'] : [],
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react-router-dom',
        '@tanstack/react-query',
        'axios',
        'jotai',
        'ag-grid-community',
        'ag-grid-react',
        'echarts',
        'dayjs',
        'date-fns',
      ],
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
