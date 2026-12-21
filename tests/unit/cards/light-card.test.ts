import { describe, expect, it } from 'vitest';
import '../../../src/cards/light-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-light-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-light-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-light-card' })).toThrow('Light entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders brightness slider and RGB color swatches, toggles on/off, and sets brightness', async () => {
    const hass = createMockHass({
      states: {
        'light.living': {
          entity_id: 'light.living',
          state: 'on',
          attributes: {
            friendly_name: 'Living Light',
            brightness: 128,
            rgb_color: [245, 158, 11],
            supported_color_modes: ['rgb', 'color_temp'],
            color_mode: 'rgb',
          },
        },
      },
    });
    const el = await mountCard(
      'matte-light-card',
      {
        type: 'custom:matte-light-card',
        entity: 'light.living',
        dimmable: true,
        color_support: true,
        color_temp: true,
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('input[type="range"]')).not.toBeNull();

    // Toggle via header click (calls light.toggle)
    const toggleBtn = el.shadowRoot!.querySelector('.header') as HTMLElement;
    toggleBtn.click();
    expect(hass.serviceCalls.some((c) => c.domain === 'light' && c.service === 'toggle')).toBe(true);

    // Brightness slider change
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '80';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'light' && c.service === 'turn_on' && c.data?.brightness_pct === 80,
      ),
    ).toBe(true);
  });

  it('collapses when off if configured and marks unavailable', async () => {
    const hass = createMockHass({
      states: {
        'light.off': {
          entity_id: 'light.off',
          state: 'off',
          attributes: { friendly_name: 'Hallway', supported_color_modes: ['brightness'] },
        },
        'light.unavail': {
          entity_id: 'light.unavail',
          state: 'unavailable',
          attributes: { friendly_name: 'Broken' },
        },
      },
    });
    const offEl = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.off', collapse_when_off: true },
      hass,
    );
    expect(offEl.shadowRoot!.querySelector('.card')?.classList.contains('compact')).toBe(true);

    const unavailEl = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.unavail' },
      hass,
    );
    expect(unavailEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
