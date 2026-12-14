import { defineConfig } from '@playwright/test';

// Copy as playwright.phase1.config.ts; adapt to the existing project.
export default defineConfig({
  testDir: './tests/visual',
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: 'artifacts/phase1-playwright-report', open: 'never' }]],
  outputDir: 'artifacts/phase1-playwright-results',
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:5173',
    browserName: 'chromium',
    deviceScaleFactor: 1,
    trace: 'retain-on-failure',
  },
});
