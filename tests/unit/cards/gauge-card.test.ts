import { describe, expect, it } from 'vitest';
import '../../../src/cards/gauge-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-gauge-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-gauge-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-gauge-card' })).toThrow('Entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-gauge-card',
      { type: 'custom:matte-gauge-card', entity: 'sensor.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders arc gauge by default and bar gauge when configured', async () => {
    const hass = createMockHass({
      states: {
        'sensor.co2': {
          entity_id: 'sensor.co2',
          state: '1320',
          attributes: { friendly_name: 'CO₂', unit_of_measurement: 'ppm', device_class: 'carbon_dioxide' },
        },
      },
    });
    const arcEl = await mountCard(
      'matte-gauge-card',
      { type: 'custom:matte-gauge-card', entity: 'sensor.co2', min: 400, max: 2000, style: 'arc' },
      hass,
    );
    expect(arcEl.shadowRoot!.querySelector('.arc-svg')).not.toBeNull();
    expect(arcEl.shadowRoot!.querySelector('.arc-value')?.textContent).toBe('1320');

    const barEl = await mountCard(
      'matte-gauge-card',
      { type: 'custom:matte-gauge-card', entity: 'sensor.co2', min: 400, max: 2000, style: 'bar' },
      hass,
    );
    expect(barEl.shadowRoot!.querySelector('.bar-body')).not.toBeNull();
    expect(barEl.shadowRoot!.querySelector('.bar-value')?.textContent).toBe('1320');
  });

  it('renders unavailable state for arc and bar gauges', async () => {
    const hass = createMockHass({
      states: {
        'sensor.co2': { entity_id: 'sensor.co2', state: 'unavailable', attributes: { friendly_name: 'CO₂' } },
      },
    });
    const el = await mountCard(
      'matte-gauge-card',
      { type: 'custom:matte-gauge-card', entity: 'sensor.co2', style: 'arc' },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
    expect(el.shadowRoot!.querySelector('.arc-unavail')?.textContent).toBe('Unavailable');
  });
});
