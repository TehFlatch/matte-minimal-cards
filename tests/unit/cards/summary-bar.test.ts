import { describe, expect, it } from 'vitest';
import '../../../src/cards/summary-bar';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-summary-bar', () => {
  it('renders cells with values and units, and handles empty entities', async () => {
    const hass = createMockHass({
      states: {
        'sensor.power': {
          entity_id: 'sensor.power',
          state: '1.42',
          attributes: { friendly_name: 'Power', unit_of_measurement: 'kW' },
        },
        'sensor.bat': {
          entity_id: 'sensor.bat',
          state: '15',
          attributes: { friendly_name: 'Battery', unit_of_measurement: '%', device_class: 'battery' },
        },
      },
    });

    const el = await mountCard(
      'matte-summary-bar',
      { type: 'custom:matte-summary-bar', entities: ['sensor.power', 'sensor.bat'] },
      hass,
    );
    const cells = el.shadowRoot!.querySelectorAll('.cell');
    expect(cells).toHaveLength(2);
    expect(cells[0].textContent).toContain('1.42');
    expect(cells[0].textContent).toContain('kW');
    expect(cells[1].textContent).toContain('15');
  });

  it('marks unavailable cells and full bar when all unavailable', async () => {
    const hass = createMockHass({
      states: {
        'sensor.a': { entity_id: 'sensor.a', state: 'unavailable', attributes: { friendly_name: 'A' } },
        'sensor.b': { entity_id: 'sensor.b', state: 'unavailable', attributes: { friendly_name: 'B' } },
      },
    });
    const el = await mountCard(
      'matte-summary-bar',
      { type: 'custom:matte-summary-bar', entities: ['sensor.a', 'sensor.b'] },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.bar')?.classList.contains('unavailable')).toBe(true);
    expect(el.shadowRoot!.querySelectorAll('.cell.unavailable')).toHaveLength(2);
  });

  it('dispatches more-info event on cell click', async () => {
    const hass = createMockHass({
      states: {
        'sensor.power': {
          entity_id: 'sensor.power',
          state: '2.1',
          attributes: { friendly_name: 'Power', unit_of_measurement: 'kW' },
        },
      },
    });
    const el = await mountCard(
      'matte-summary-bar',
      {
        type: 'custom:matte-summary-bar',
        entities: ['sensor.power'],
        tap_action: { action: 'more-info' },
      },
      hass,
    );
    let moreInfoId = '';
    el.addEventListener('hass-more-info', (e: any) => (moreInfoId = e.detail.entityId));
    (el.shadowRoot!.querySelector('.cell') as HTMLElement).click();
    expect(moreInfoId).toBe('sensor.power');
  });
});
