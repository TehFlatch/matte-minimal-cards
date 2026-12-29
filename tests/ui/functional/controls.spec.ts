import { expect, test } from '@playwright/test';

async function getCalls(page: any) {
  return page.evaluate(() => window.__serviceCalls);
}

test.describe('Control cards UI interactions', () => {
  test('matte-light-card toggles and updates brightness via slider', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-light-card',
        config: {
          type: 'custom:matte-light-card',
          entity: 'light.living',
          dimmable: true,
          color_support: true,
          presets: [{ name: 'Movie', rgb_color: [96, 165, 250], brightness_pct: 25 }],
        },
        states: {
          'light.living': {
            entity_id: 'light.living',
            state: 'on',
            attributes: {
              friendly_name: 'Living Ceiling',
              brightness: 128,
              rgb_color: [245, 158, 11],
              supported_color_modes: ['rgb', 'color_temp'],
              color_mode: 'rgb',
            },
          },
        },
      });
    });

    await page.locator('matte-light-card .power-btn').click();
    let calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'light',
        service: 'toggle',
        data: {},
        target: { entity_id: 'light.living' },
      }),
    );

    await page.locator('matte-light-card .preset-pill', { hasText: 'Movie' }).click();
    calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'light',
        service: 'turn_on',
        data: expect.objectContaining({ rgb_color: [96, 165, 250], brightness_pct: 25 }),
        target: { entity_id: 'light.living' },
      }),
    );

    const slider = page.locator('matte-light-card input[type="range"]').first();
    await slider.fill('80');
    await slider.dispatchEvent('change');
    calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'light',
        service: 'turn_on',
        data: expect.objectContaining({ brightness_pct: 80 }),
        target: { entity_id: 'light.living' },
      }),
    );
  });

  test('matte-climate-card changes HVAC mode and target temperature', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-climate-card',
        config: {
          type: 'custom:matte-climate-card',
          entity: 'climate.living',
          show_steppers: true,
        },
        states: {
          'climate.living': {
            entity_id: 'climate.living',
            state: 'cool',
            attributes: {
              friendly_name: 'Living AC',
              current_temperature: 23.5,
              temperature: 21.5,
              min_temp: 16,
              max_temp: 30,
              hvac_modes: ['off', 'cool', 'heat'],
              fan_mode: 'auto',
              fan_modes: ['auto', 'low', 'high'],
              swing_horizontal_mode: 'off',
              swing_horizontal_modes: ['off', 'horizontal'],
            },
          },
        },
      });
    });

    await page.locator('matte-climate-card button', { hasText: /heat/i }).click();
    await page.locator('matte-climate-card button', { hasText: /high/i }).click();
    await page
      .locator('matte-climate-card [aria-label="Horizontal swing mode"] button', {
        hasText: /horizontal/i,
      })
      .click();
    const calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'climate',
        service: 'set_swing_horizontal_mode',
        data: { swing_horizontal_mode: 'horizontal' },
        target: { entity_id: 'climate.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'climate',
        service: 'set_hvac_mode',
        data: { hvac_mode: 'heat' },
        target: { entity_id: 'climate.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'climate',
        service: 'set_fan_mode',
        data: { fan_mode: 'high' },
        target: { entity_id: 'climate.living' },
      }),
    );
  });

  test('matte-water-heater-card toggles auxiliary switches and sets mode', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-water-heater-card',
        config: {
          type: 'custom:matte-water-heater-card',
          entity: 'water_heater.boiler',
          show_modes: true,
          switches: ['switch.boost'],
        },
        states: {
          'water_heater.boiler': {
            entity_id: 'water_heater.boiler',
            state: 'electric',
            attributes: {
              friendly_name: 'Boiler',
              current_temperature: 48,
              temperature: 55,
              min_temp: 30,
              max_temp: 70,
              operation_list: ['off', 'eco', 'electric'],
            },
          },
          'switch.boost': {
            entity_id: 'switch.boost',
            state: 'off',
            attributes: { friendly_name: 'Boost' },
          },
        },
      });
    });

    await page.locator('matte-water-heater-card .sw-tile').click();
    await page.locator('matte-water-heater-card button', { hasText: /eco/i }).click();
    const calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'switch',
        service: 'toggle',
        data: {},
        target: { entity_id: 'switch.boost' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'water_heater',
        service: 'set_operation_mode',
        data: { operation_mode: 'eco' },
        target: { entity_id: 'water_heater.boiler' },
      }),
    );
  });

  test('matte-fan-card changes speed, oscillate, and preset mode', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-fan-card',
        config: {
          type: 'custom:matte-fan-card',
          entity: 'fan.living',
          show_percentage: true,
          show_oscillate: true,
          show_direction: true,
        },
        states: {
          'fan.living': {
            entity_id: 'fan.living',
            state: 'on',
            attributes: {
              friendly_name: 'Ceiling Fan',
              percentage: 50,
              oscillating: false,
              direction: 'forward',
              preset_mode: 'normal',
              preset_modes: ['normal', 'breeze'],
              supported_features: 1 | 2 | 4 | 8,
            },
          },
        },
      });
    });

    const slider = page.locator('matte-fan-card input[type="range"]');
    await slider.fill('75');
    await slider.dispatchEvent('change');
    await page.locator('matte-fan-card .power-btn').click();
    await page.locator('matte-fan-card button', { hasText: /oscillat/i }).click();
    await page.locator('matte-fan-card button', { hasText: /breeze/i }).click();

    const calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'fan',
        service: 'toggle',
        data: {},
        target: { entity_id: 'fan.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'fan',
        service: 'set_percentage',
        data: { percentage: 75 },
        target: { entity_id: 'fan.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'fan',
        service: 'oscillate',
        data: { oscillating: true },
        target: { entity_id: 'fan.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'fan',
        service: 'set_preset_mode',
        data: { preset_mode: 'breeze' },
        target: { entity_id: 'fan.living' },
      }),
    );
  });

  test('matte-cover-card adjusts position and tilt sliders', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-cover-card',
        config: {
          type: 'custom:matte-cover-card',
          entity: 'cover.blinds',
          show_position: true,
          show_tilt: true,
        },
        states: {
          'cover.blinds': {
            entity_id: 'cover.blinds',
            state: 'open',
            attributes: {
              friendly_name: 'Living Blinds',
              current_position: 60,
              current_tilt_position: 40,
              supported_features: 1 | 2 | 4 | 8 | 128,
            },
          },
        },
      });
    });

    const posSlider = page.locator('matte-cover-card input[type="range"]').nth(0);
    await posSlider.fill('30');
    await posSlider.dispatchEvent('change');

    const tiltSlider = page.locator('matte-cover-card input[type="range"]').nth(1);
    await tiltSlider.fill('80');
    await tiltSlider.dispatchEvent('change');

    const calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'cover',
        service: 'set_cover_position',
        data: { position: 30 },
        target: { entity_id: 'cover.blinds' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'cover',
        service: 'set_cover_tilt_position',
        data: { tilt_position: 80 },
        target: { entity_id: 'cover.blinds' },
      }),
    );
  });

  test('matte-media-player-card adjusts volume and switches source', async ({ page }) => {
    await page.goto('/tests/ui/harness.html');
    await page.evaluate(async () => {
      await window.__mountScenario({
        tag: 'matte-media-player-card',
        config: {
          type: 'custom:matte-media-player-card',
          entity: 'media_player.living',
          show_volume: true,
          show_sources: true,
        },
        states: {
          'media_player.living': {
            entity_id: 'media_player.living',
            state: 'playing',
            attributes: {
              friendly_name: 'Living Speaker',
              media_title: 'Night Drive',
              volume_level: 0.4,
              source: 'Spotify',
              source_list: ['Spotify', 'AirPlay'],
              sound_mode: 'Movie',
              sound_mode_list: ['Movie', 'Music'],
              shuffle: false,
              repeat: 'off',
              supported_features: 0xffff | 65536 | 262144,
            },
          },
        },
      });
    });

    await page.locator('matte-media-player-card .source-pill', { hasText: 'AirPlay' }).click();
    await page
      .locator('matte-media-player-card [aria-label="Sound mode"] .source-pill', { hasText: 'Music' })
      .click();
    await page.locator('matte-media-player-card button[aria-label="Enable shuffle"]').click();
    await page.locator('matte-media-player-card button[aria-label="Repeat: off"]').click();
    const vol = page.locator('matte-media-player-card input[type="range"]');
    await vol.fill('70');
    await vol.dispatchEvent('change');

    const calls = await getCalls(page);
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'media_player',
        service: 'select_sound_mode',
        data: { sound_mode: 'Music' },
        target: { entity_id: 'media_player.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'media_player',
        service: 'shuffle_set',
        data: { shuffle: true },
        target: { entity_id: 'media_player.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'media_player',
        service: 'repeat_set',
        data: { repeat: 'all' },
        target: { entity_id: 'media_player.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'media_player',
        service: 'select_source',
        data: { source: 'AirPlay' },
        target: { entity_id: 'media_player.living' },
      }),
    );
    expect(calls).toContainEqual(
      expect.objectContaining({
        domain: 'media_player',
        service: 'volume_set',
        target: { entity_id: 'media_player.living' },
      }),
    );
  });
});
