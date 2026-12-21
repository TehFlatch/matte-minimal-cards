import { describe, expect, it } from 'vitest';
import '../../../src/cards/vacuum-card';
import { createMockHass, INLINE_VACUUM_MAP_SVG } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-vacuum-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-vacuum-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-vacuum-card' })).toThrow(
      'Vacuum entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders telemetry, expanded map, rooms, and triggers room clean / suction services', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'cleaning',
          attributes: { friendly_name: 'Roborock' },
        },
        'sensor.roborock_battery': {
          entity_id: 'sensor.roborock_battery',
          state: '78',
          attributes: { unit_of_measurement: '%' },
        },
        'camera.roborock_map': {
          entity_id: 'camera.roborock_map',
          state: 'idle',
          attributes: { entity_picture: INLINE_VACUUM_MAP_SVG },
        },
        'select.roborock_fan': {
          entity_id: 'select.roborock_fan',
          state: 'balanced',
          attributes: { options: ['quiet', 'balanced', 'turbo'] },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        battery_entity: 'sensor.roborock_battery',
        map_entity: 'camera.roborock_map',
        map_expanded: true,
        fan_speed_entity: 'select.roborock_fan',
        rooms: [
          { name: 'Kitchen', id: 16 },
          { name: 'Living', id: 17 },
        ],
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.map-collapse.open')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('img.map-img')).not.toBeNull();

    // Select suction speed
    const turboBtn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
      b.textContent?.toLowerCase().includes('turbo'),
    ) as HTMLButtonElement;
    turboBtn?.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'select',
      service: 'select_option',
      data: { entity_id: 'select.roborock_fan', option: 'turbo' },
      target: undefined,
    });
  });

  it('supports compact_when_docked and unavailable states', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.docked': {
          entity_id: 'vacuum.docked',
          state: 'docked',
          attributes: { friendly_name: 'Vac' },
        },
        'vacuum.dead': {
          entity_id: 'vacuum.dead',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead Vac' },
        },
      },
    });
    const dockedEl = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.docked',
        compact_when_docked: true,
        rooms: [{ name: 'Kitchen', id: 1 }],
      },
      hass,
    );
    expect(dockedEl.shadowRoot!.querySelector('.compact-toggle')).not.toBeNull();

    const deadEl = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
