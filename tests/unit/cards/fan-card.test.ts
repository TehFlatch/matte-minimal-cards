import { describe, expect, it } from 'vitest';
import '../../../src/cards/fan-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-fan-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-fan-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-fan-card' })).toThrow('Fan entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-fan-card',
      { type: 'custom:matte-fan-card', entity: 'fan.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('sets speed, oscillate, direction, and preset mode', async () => {
    const hass = createMockHass({
      states: {
        'fan.living': {
          entity_id: 'fan.living',
          state: 'on',
          attributes: {
            friendly_name: 'Living Fan',
            percentage: 50,
            oscillating: false,
            direction: 'forward',
            preset_mode: 'normal',
            preset_modes: ['normal', 'breeze', 'sleep'],
            supported_features: 1 | 2 | 4 | 8,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-fan-card',
      {
        type: 'custom:matte-fan-card',
        entity: 'fan.living',
        show_percentage: true,
        show_oscillate: true,
        show_direction: true,
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living Fan');

    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '75';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'fan' && c.service === 'set_percentage' && c.data?.percentage === 75,
      ),
    ).toBe(true);

    const oscBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('oscillat'),
    );
    oscBtn?.click();
    expect(hass.serviceCalls.some((c) => c.domain === 'fan' && c.service === 'oscillate')).toBe(true);

    const breezeBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('breeze'),
    );
    breezeBtn?.click();
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'fan' && c.service === 'set_preset_mode' && c.data?.preset_mode === 'breeze',
      ),
    ).toBe(true);

    // Header click without tap_action must NOT toggle
    (el.shadowRoot!.querySelector('.header') as HTMLElement).click();
    expect(hass.serviceCalls.some((c) => c.domain === 'fan' && c.service === 'toggle')).toBe(false);

    // Top-right power button toggles optimistically
    const powerBtn = el.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    expect(powerBtn).not.toBeNull();
    expect(powerBtn.getAttribute('aria-pressed')).toBe('true');
    powerBtn.click();
    await el.updateComplete;
    expect(powerBtn.getAttribute('aria-pressed')).toBe('false');
    expect(hass.serviceCalls.some((c) => c.domain === 'fan' && c.service === 'toggle')).toBe(true);

    // show_power: false hides power button
    const hiddenEl = await mountCard(
      'matte-fan-card',
      { type: 'custom:matte-fan-card', entity: 'fan.living', show_power: false },
      hass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('.power-btn')).toBeNull();
  });

  it('marks unavailable state', async () => {
    const el = await mountCard(
      'matte-fan-card',
      { type: 'custom:matte-fan-card', entity: 'fan.dead' },
      createMockHass({
        states: {
          'fan.dead': { entity_id: 'fan.dead', state: 'unavailable', attributes: { friendly_name: 'Dead Fan' } },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
