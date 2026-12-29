import { expect, test } from '@playwright/test';

test.describe('Navigation, confirmation, and info cards UI interactions', () => {
  test('matte-control-tile toggles on click and Enter key', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-control-tile',
        config: { type: 'custom:matte-control-tile', entity: 'light.desk' },
        states: {
          'light.desk': {
            entity_id: 'light.desk',
            state: 'on',
            attributes: { friendly_name: 'Desk Lamp' },
          },
        },
      });
    });

    const tile = page.locator('matte-control-tile .tile');
    await tile.click();
    await tile.focus();
    await page.keyboard.press('Enter');

    const calls = await page.evaluate(() => window.__serviceCalls);
    expect(calls).toHaveLength(2);
    expect(calls[0]).toMatchObject({ domain: 'light', service: 'toggle' });
  });

  test('matte-room-card inline confirmation overlay cancels and confirms', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-room-card',
        config: {
          type: 'custom:matte-room-card',
          name: 'Living Room',
          status_entity: 'light.living',
          tap_action: {
            action: 'toggle',
            entity: 'light.living',
            confirmation: { text: 'Toggle living room?' },
          },
        },
        states: {
          'light.living': {
            entity_id: 'light.living',
            state: 'on',
            attributes: { friendly_name: 'Living Lights' },
          },
        },
      });
    });

    await page.locator('matte-room-card .card').click();
    await expect(page.locator('matte-room-card .mm-confirm')).toBeVisible();
    await page.locator('matte-room-card .mm-confirm-btn', { hasText: 'Cancel' }).click();
    await expect(page.locator('matte-room-card .mm-confirm')).toBeHidden();
    expect(await page.evaluate(() => window.__serviceCalls.length)).toBe(0);

    await page.locator('matte-room-card .card').click();
    await page.locator('matte-room-card .mm-confirm-btn.primary', { hasText: 'Confirm' }).click();
    expect(await page.evaluate(() => window.__serviceCalls.length)).toBe(1);
  });

  test('matte-trend-card refetches history when range selector changes', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-trend-card',
        config: {
          type: 'custom:matte-trend-card',
          primary_entity: 'sensor.temp',
          hours: 24,
          show_range_selector: true,
        },
        states: {
          'sensor.temp': {
            entity_id: 'sensor.temp',
            state: '22.4',
            attributes: { unit_of_measurement: '°C' },
          },
        },
      });
    });

    const initialWsCount = await page.evaluate(() => window.__wsCalls.length);
    expect(initialWsCount).toBeGreaterThanOrEqual(1);

    const rangeBtn = page.locator('matte-trend-card button', { hasText: '7d' });
    await rangeBtn.click();
    await page.waitForTimeout(80);
    const afterWsCount = await page.evaluate(() => window.__wsCalls.length);
    expect(afterWsCount).toBeGreaterThan(initialWsCount);
  });

  test('matte-summary-bar dispatches hass-more-info when tap_action is configured', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-summary-bar',
        config: {
          type: 'custom:matte-summary-bar',
          entities: ['sensor.power'],
          tap_action: { action: 'more-info' },
        },
        states: {
          'sensor.power': {
            entity_id: 'sensor.power',
            state: '1.42',
            attributes: { friendly_name: 'Power', unit_of_measurement: 'kW' },
          },
        },
      });
    });

    await page.locator('matte-summary-bar .cell').first().click();
    const events = await page.evaluate(() => window.__events);
    expect(events).toContainEqual(
      expect.objectContaining({
        type: 'hass-more-info',
        detail: { entityId: 'sensor.power' },
      }),
    );
  });
});
