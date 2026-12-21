import { describe, expect, it } from 'vitest';
import '../../../src/cards/room-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-room-card', () => {
  it('throws when room name is missing', () => {
    const el = document.createElement('matte-room-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-room-card' })).toThrow(
      'You need to define a room name',
    );
  });

  it('renders vertical layout with sensors, badges, and fetches sparkline history', async () => {
    const hass = createMockHass({
      states: {
        'sensor.living_temp': {
          entity_id: 'sensor.living_temp',
          state: '22.1',
          attributes: { unit_of_measurement: '°C' },
        },
        'sensor.living_hum': {
          entity_id: 'sensor.living_hum',
          state: '44',
          attributes: { unit_of_measurement: '%' },
        },
        'light.living': {
          entity_id: 'light.living',
          state: 'on',
          attributes: { friendly_name: 'Living Lights' },
        },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Living Room',
        icon: 'mdi:sofa',
        temperature_entity: 'sensor.living_temp',
        humidity_entity: 'sensor.living_hum',
        status_entity: 'light.living',
        badges: [{ entity: 'light.living', icon: 'mdi:lightbulb' }],
        show_sparkline: true,
        sparkline_entity: 'sensor.living_temp',
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living Room');
    expect(el.shadowRoot!.textContent).toContain('22.1');
    expect(hass.wsCalls.some((c) => c.type === 'history/history_during_period')).toBe(true);
    expect(el.shadowRoot!.querySelector('.mini-badge')).not.toBeNull();
  });

  it('renders horizontal layout and unavailable state', async () => {
    const hass = createMockHass({
      states: {
        'light.dead': { entity_id: 'light.dead', state: 'unavailable', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Storage',
        layout: 'horizontal',
        status_entity: 'light.dead',
      },
      hass,
    );
    const card = el.shadowRoot!.querySelector('.card');
    expect(card?.classList.contains('horizontal')).toBe(true);
    expect(card?.classList.contains('unavailable')).toBe(true);
  });

  it('registers and configures matte-room-card-editor', async () => {
    const editor = document.createElement('matte-room-card-editor') as any;
    editor.setConfig({ type: 'custom:matte-room-card', name: 'Office' });
    editor.hass = createMockHass();
    document.body.appendChild(editor);
    await editor.updateComplete;
    expect(editor.shadowRoot).not.toBeNull();
  });
});
