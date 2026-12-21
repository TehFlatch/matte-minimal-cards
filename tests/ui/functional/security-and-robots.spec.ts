import { expect, test } from '@playwright/test';

test.describe('Alarm and Vacuum UI interactions', () => {
  test('matte-alarm-card enters PIN, uses backspace, and disarms', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-alarm-card',
        config: {
          type: 'custom:matte-alarm-card',
          entity: 'alarm_control_panel.home',
          keypad_mode: 'always',
        },
        states: {
          'alarm_control_panel.home': {
            entity_id: 'alarm_control_panel.home',
            state: 'armed_away',
            attributes: {
              friendly_name: 'Home Alarm',
              code_format: 'number',
              supported_features: 1 | 2 | 4,
            },
          },
        },
      });
    });

    await page.locator('matte-alarm-card button[aria-label="1"]').click();
    await page.locator('matte-alarm-card button[aria-label="9"]').click();
    await page.locator('matte-alarm-card button[aria-label="Backspace"]').click();
    await page.locator('matte-alarm-card button[aria-label="2"]').click();
    await page.locator('matte-alarm-card button[aria-label="3"]').click();
    await page.locator('matte-alarm-card button[aria-label="4"]').click();

    await expect(page.locator('matte-alarm-card .pin-dot')).toHaveCount(4);

    await page.locator('matte-alarm-card button', { hasText: /disarm/i }).click();
    const calls = await page.evaluate(() => window.__serviceCalls);
    expect(calls).toContainEqual({
      domain: 'alarm_control_panel',
      service: 'alarm_disarm',
      data: { entity_id: 'alarm_control_panel.home', code: '1234' },
      target: undefined,
    });
  });

  test('matte-alarm-card shows error shake when disarm service rejects', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-alarm-card',
        rejectService: true,
        config: {
          type: 'custom:matte-alarm-card',
          entity: 'alarm_control_panel.home',
          keypad_mode: 'always',
        },
        states: {
          'alarm_control_panel.home': {
            entity_id: 'alarm_control_panel.home',
            state: 'armed_away',
            attributes: {
              friendly_name: 'Home Alarm',
              code_format: 'number',
              supported_features: 1 | 2 | 4,
            },
          },
        },
      });
    });

    await page.locator('matte-alarm-card button[aria-label="9"]').click();
    await page.locator('matte-alarm-card button[aria-label="9"]').click();
    await page.locator('matte-alarm-card button[aria-label="9"]').click();
    await page.locator('matte-alarm-card button[aria-label="9"]').click();
    await page.locator('matte-alarm-card button', { hasText: /disarm/i }).click();

    await expect(page.locator('matte-alarm-card .keypad-wrap.pin-error')).toBeVisible();
  });

  test('matte-vacuum-card expands compact options and switches suction speed', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-vacuum-card',
        config: {
          type: 'custom:matte-vacuum-card',
          entity: 'vacuum.roborock',
          compact_when_docked: true,
          fan_speed_entity: 'select.vac_fan',
          rooms: [{ name: 'Kitchen', id: 16 }],
        },
        states: {
          'vacuum.roborock': {
            entity_id: 'vacuum.roborock',
            state: 'docked',
            attributes: { friendly_name: 'Roborock' },
          },
          'select.vac_fan': {
            entity_id: 'select.vac_fan',
            state: 'balanced',
            attributes: { options: ['quiet', 'balanced', 'turbo'] },
          },
        },
      });
    });

    await page.locator('matte-vacuum-card .compact-toggle').click();
    await page.locator('matte-vacuum-card .pill', { hasText: /turbo/i }).click();

    const calls = await page.evaluate(() => window.__serviceCalls);
    expect(calls).toContainEqual({
      domain: 'select',
      service: 'select_option',
      data: { entity_id: 'select.vac_fan', option: 'turbo' },
      target: undefined,
    });
  });
});
