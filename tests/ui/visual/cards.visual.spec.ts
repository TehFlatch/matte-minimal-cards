import { expect, test } from '@playwright/test';
import { VISUAL_SCENARIOS } from '../scenarios';

for (const scenario of VISUAL_SCENARIOS) {
  test(`${scenario.card} / ${scenario.id} (${scenario.label})`, async ({ page }, testInfo) => {
    const theme = testInfo.project.name === 'visual-light' ? 'light' : 'dark';
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(
      async ({ opts, t }) => {
        await window.__mountScenario({ ...opts, theme: t });
      },
      { opts: scenario, t: theme as 'dark' | 'light' },
    );

    const stage = page.locator('#stage');
    await expect(stage).toBeVisible();
    await expect(stage).toHaveScreenshot(`${scenario.card}-${scenario.id}-${theme}.png`);
  });
}

test('schedule-dialog / active (Open schedule popup with active timer)', async ({ page }, testInfo) => {
  const theme = testInfo.project.name === 'visual-light' ? 'light' : 'dark';
  const timerScenario = VISUAL_SCENARIOS.find((s) => s.card === 'timer' && s.id === 'active')!;
  await page.goto('/tests/ui/harness.html');
  await page.evaluate(
    async ({ opts, t }) => {
      await window.__mountScenario({ ...opts, theme: t });
    },
    { opts: timerScenario, t: theme as 'dark' | 'light' },
  );

  await page.locator('matte-timer-card .card').click();
  const dialog = page.locator('matte-timer-card .schedule-dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveScreenshot(`schedule-dialog-active-${theme}.png`);
});
