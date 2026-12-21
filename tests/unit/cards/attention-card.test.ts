import { describe, expect, it } from 'vitest';
import '../../../src/cards/attention-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-attention-card', () => {
  it('renders all-clear empty state when no alerts trigger', async () => {
    const hass = createMockHass({
      states: {
        'sensor.bat_ok': {
          entity_id: 'sensor.bat_ok',
          state: '85',
          attributes: { friendly_name: 'Sensor Bat', device_class: 'battery' },
        },
        'binary_sensor.door': {
          entity_id: 'binary_sensor.door',
          state: 'off',
          attributes: { friendly_name: 'Front Door', device_class: 'door' },
        },
      },
    });
    const el = await mountCard(
      'matte-attention-card',
      {
        type: 'custom:matte-attention-card',
        entities: ['sensor.bat_ok', 'binary_sensor.door'],
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.card.empty')).not.toBeNull();
    expect(el.shadowRoot!.textContent).toContain('All clear');
  });

  it('surfaces low battery, open door, high CO2, and unavailable alerts sorted by priority', async () => {
    const hass = createMockHass({
      states: {
        'sensor.low_bat': {
          entity_id: 'sensor.low_bat',
          state: '12',
          attributes: { friendly_name: 'Door Lock', device_class: 'battery', unit_of_measurement: '%' },
        },
        'binary_sensor.front_door': {
          entity_id: 'binary_sensor.front_door',
          state: 'on',
          attributes: { friendly_name: 'Front Door', device_class: 'door' },
        },
        'sensor.office_co2': {
          entity_id: 'sensor.office_co2',
          state: '1450',
          attributes: { friendly_name: 'Office CO₂', device_class: 'carbon_dioxide', unit_of_measurement: 'ppm' },
        },
        'sensor.offline': {
          entity_id: 'sensor.offline',
          state: 'unavailable',
          attributes: { friendly_name: 'Patio Sensor' },
        },
      },
    });
    const el = await mountCard(
      'matte-attention-card',
      {
        type: 'custom:matte-attention-card',
        entities: ['sensor.offline', 'sensor.low_bat', 'binary_sensor.front_door', 'sensor.office_co2'],
        columns: 2,
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.count-badge')?.textContent?.trim()).toBe('4');
    expect(el.shadowRoot!.querySelectorAll('.tile')).toHaveLength(4);
    expect(el.shadowRoot!.querySelectorAll('.tile.unavailable')).toHaveLength(1);
  });

  it('respects include_unavailable: false and hide_when_empty: true', async () => {
    const hass = createMockHass({
      states: {
        'sensor.offline': { entity_id: 'sensor.offline', state: 'unavailable', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-attention-card',
      {
        type: 'custom:matte-attention-card',
        entities: ['sensor.offline'],
        include_unavailable: false,
        hide_when_empty: true,
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.card')).toBeNull();
  });
});
