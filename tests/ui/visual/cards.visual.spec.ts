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
