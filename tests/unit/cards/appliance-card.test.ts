import { describe, expect, it } from 'vitest';
import '../../../src/cards/appliance-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-appliance-card', () => {
  it('throws when progress_entity is missing', () => {
    const el = document.createElement('matte-appliance-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-appliance-card', name: 'Washer' })).toThrow(
      'Progress entity is required',
    );
  });

  it('renders missing entity placeholder when progress_entity is absent from hass', async () => {
    const el = await mountCard(
      'matte-appliance-card',
      { type: 'custom:matte-appliance-card', name: 'Washer', progress_entity: 'sensor.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders running progress, time left, phase, and toggles switch pills', async () => {
    const hass = createMockHass({
      states: {
        'binary_sensor.washer_run': { entity_id: 'binary_sensor.washer_run', state: 'on', attributes: {} },
        'sensor.washer_prog': { entity_id: 'sensor.washer_prog', state: '62', attributes: {} },
        'sensor.washer_left': { entity_id: 'sensor.washer_left', state: '24 min', attributes: {} },
        'sensor.washer_phase': { entity_id: 'sensor.washer_phase', state: 'Rinse', attributes: {} },
        'switch.washer_extra': {
          entity_id: 'switch.washer_extra',
          state: 'off',
          attributes: { friendly_name: 'Extra Rinse' },
        },
      },
    });
    const el = await mountCard(
      'matte-appliance-card',
      {
        type: 'custom:matte-appliance-card',
        name: 'Washer',
        running_entity: 'binary_sensor.washer_run',
        progress_entity: 'sensor.washer_prog',
        time_left_entity: 'sensor.washer_left',
        phase_entity: 'sensor.washer_phase',
        pills: ['switch.washer_extra'],
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.pct')?.textContent).toContain('62%');
    expect(el.shadowRoot!.querySelector('.fill')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.sub')?.textContent).toContain('Rinse');

    (el.shadowRoot!.querySelector('.pill') as HTMLButtonElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'switch',
      service: 'toggle',
      data: {},
      target: { entity_id: 'switch.washer_extra' },
    });
    expect((el as any).getCardSize()).toBe(3);
  });

  it('renders idle text and unavailable styling', async () => {
    const hass = createMockHass({
      states: {
        'binary_sensor.washer_run': { entity_id: 'binary_sensor.washer_run', state: 'off', attributes: {} },
        'sensor.washer_prog': { entity_id: 'sensor.washer_prog', state: '0', attributes: {} },
        'sensor.washer_idle': { entity_id: 'sensor.washer_idle', state: '2h ago', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-appliance-card',
      {
        type: 'custom:matte-appliance-card',
        name: 'Washer',
        running_entity: 'binary_sensor.washer_run',
        progress_entity: 'sensor.washer_prog',
        idle_text_entity: 'sensor.washer_idle',
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.idle-note')?.textContent).toContain('2h ago');
    expect(el.shadowRoot!.querySelector('.track')).toBeNull();

    const elUnavail = await mountCard(
      'matte-appliance-card',
      { type: 'custom:matte-appliance-card', name: 'Washer', progress_entity: 'sensor.prog' },
      createMockHass({
        states: {
          'sensor.prog': { entity_id: 'sensor.prog', state: 'unavailable', attributes: {} },
        },
      }),
    );
    expect(elUnavail.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('formats numeric time_left_entity as hours and minutes (e.g. 90 -> 1h 30min left)', async () => {
    const hass = createMockHass({
      states: {
        'binary_sensor.dryer_run': { entity_id: 'binary_sensor.dryer_run', state: 'on', attributes: {} },
        'sensor.dryer_prog': { entity_id: 'sensor.dryer_prog', state: '40', attributes: {} },
        'sensor.dryer_left': { entity_id: 'sensor.dryer_left', state: '90', attributes: {} },
        'sensor.dryer_phase': { entity_id: 'sensor.dryer_phase', state: 'Drying', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-appliance-card',
      {
        type: 'custom:matte-appliance-card',
        name: 'Dryer',
        running_entity: 'binary_sensor.dryer_run',
        progress_entity: 'sensor.dryer_prog',
        time_left_entity: 'sensor.dryer_left',
        phase_entity: 'sensor.dryer_phase',
      },
      hass,
    );
    const subText = el.shadowRoot!.querySelector('.sub')?.textContent ?? '';
    expect(subText).toContain('1h 30min left');
    expect(subText).not.toContain('90 min');
  });
});
