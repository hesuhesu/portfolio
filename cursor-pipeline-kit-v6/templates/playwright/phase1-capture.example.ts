// Adapt route, viewport and ready locator from the actual Figma/project.
// This is not a spec and is not auto-discovered.
import { test, expect } from '@playwright/test';

test('capture confirmed UI state', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/REPLACE_WITH_CONFIRMED_ROUTE');
  await expect(page.locator('[data-testid="REPLACE_WITH_READY_LOCATOR"]')).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).map(img => img.decode()));
  });
  // Freeze fixtures/time and confirm UI stability for the specific screen.
  const shot = testInfo.outputPath('actual.png');
  await page.screenshot({ path: shot, fullPage: true, animations: 'disabled' });
  await testInfo.attach('actual', { path: shot, contentType: 'image/png' });
  // Capture alone is NOT a Figma fidelity PASS. Visual QA must compare evidence.
});
