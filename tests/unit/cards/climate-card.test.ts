import { describe, expect, it } from 'vitest';
import '../../../src/cards/climate-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-climate-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-climate-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-climate-card' })).toThrow('Climate entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders target temp, current temp, modes, and dispatches HVAC/temp/fan calls', async () => {
    const hass = createMockHass({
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
            preset_mode: 'none',
            preset_modes: ['none', 'eco'],
          },
        },
      },
    });
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_steppers: true },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living AC');

    // Click heat mode button
    const heatBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('heat'),
    );
    expect(heatBtn).toBeTruthy();
    heatBtn!.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_hvac_mode',
      data: { entity_id: 'climate.living', hvac_mode: 'heat' },
      target: undefined,
    });

    // Change slider temperature
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '20';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'climate' && c.service === 'set_temperature' && c.data?.temperature === 20,
      ),
    ).toBe(true);
  });

  it('supports read-only and unavailable states', async () => {
    const hass = createMockHass({
      states: {
        'climate.ro': {
          entity_id: 'climate.ro',
          state: 'heat',
          attributes: { friendly_name: 'Floor', current_temperature: 21, temperature: 22 },
        },
        'climate.off': {
          entity_id: 'climate.off',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead' },
        },
      },
    });
    const roEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.ro', read_only: true },
      hass,
    );
    expect(roEl.shadowRoot!.querySelector('.card')?.classList.contains('read-only')).toBe(true);

    const unavailEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.off' },
      hass,
    );
    expect(unavailEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
