import { describe, expect, it } from 'vitest';
import '../../../src/cards/trend-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-trend-card', () => {
  it('throws when primary_entity is missing', () => {
    const el = document.createElement('matte-trend-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-trend-card' })).toThrow(
      'Primary entity is required',
    );
  });

  it('renders dual-line trend chart via callWS history and supports range selector', async () => {
    const hass = createMockHass({
      states: {
        'sensor.temp': {
          entity_id: 'sensor.temp',
          state: '22.4',
          attributes: { friendly_name: 'Temp', unit_of_measurement: '°C' },
        },
        'sensor.hum': {
          entity_id: 'sensor.hum',
          state: '46',
          attributes: { friendly_name: 'Humidity', unit_of_measurement: '%' },
        },
      },
    });
    const el = await mountCard(
      'matte-trend-card',
      {
        type: 'custom:matte-trend-card',
        primary_entity: 'sensor.temp',
        secondary_entity: 'sensor.hum',
        hours: 24,
        show_extrema: true,
        show_range_selector: true,
      },
      hass,
    );
    expect(hass.wsCalls.some((c) => c.type === 'history/history_during_period')).toBe(true);
    expect(el.shadowRoot!.querySelector('svg')).not.toBeNull();
    expect(el.shadowRoot!.textContent).toContain('22.4');
  });

  it('shows empty state when no history data is returned and live state is unavailable', async () => {
    const hass = createMockHass({
      states: {
        'sensor.temp': {
          entity_id: 'sensor.temp',
          state: 'unknown',
          attributes: { friendly_name: 'Temp', unit_of_measurement: '°C' },
        },
      },
      wsOverrides: { emptyHistory: true },
    });
    const el = await mountCard(
      'matte-trend-card',
      { type: 'custom:matte-trend-card', primary_entity: 'sensor.temp' },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('No history data yet');
  });

  it('shows error state when history callWS fails', async () => {
    const hass = createMockHass({
      states: {
        'sensor.temp': {
          entity_id: 'sensor.temp',
          state: '21.0',
          attributes: { friendly_name: 'Temp', unit_of_measurement: '°C' },
        },
      },
      wsOverrides: { failHistory: true },
    });
    const el = await mountCard(
      'matte-trend-card',
      { type: 'custom:matte-trend-card', primary_entity: 'sensor.temp' },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('History unavailable');
  });
});
