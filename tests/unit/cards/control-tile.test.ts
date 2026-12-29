import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/control-tile';
import { ACCENTS } from '../../../src/types';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-control-tile', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-control-tile') as any;
    expect(() => el.setConfig({ type: 'custom:matte-control-tile' })).toThrow('Entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'light.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('toggles light entity on click and supports keyboard Enter', async () => {
    const hass = createMockHass({
      states: {
        'light.desk': {
          entity_id: 'light.desk',
          state: 'on',
          attributes: { friendly_name: 'Desk Lamp' },
        },
      },
    });
    const el = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'light.desk' },
      hass,
    );
    const tile = el.shadowRoot!.querySelector('.tile') as HTMLElement;
    tile.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'light',
      service: 'toggle',
      data: {},
      target: { entity_id: 'light.desk' },
    });

    tile.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(hass.serviceCalls).toHaveLength(2);
  });

  it('omits timer_entity from getConfigForm(), starts YAML HA timer when set, and reports getCardSize()', async () => {
    const form = (customElements.get('matte-control-tile') as any).getConfigForm();
    const flatten = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flatten(it.schema) : [it]));
    const flat = flatten(form.schema);
    expect(flat.find((f) => f.name === 'timer_entity')).toBeUndefined();
    expect(flat.find((f) => f.name === 'show_schedule')).toBeDefined();

    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_switch_heater' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({});
    const hass = createMockHass({
      states: {
        'switch.heater': { entity_id: 'switch.heater', state: 'on', attributes: { friendly_name: 'Heater' } },
      },
      callWS,
      callApi,
      user: { is_admin: true },
    });
    const el = await mountCard(
      'matte-control-tile',
      {
        type: 'custom:matte-control-tile',
        entity: 'switch.heater',
        show_schedule: true,
      },
      hass,
    );
    expect((el as any).getCardSize()).toBe(1);
    (el as any).setConfig({
      type: 'custom:matte-control-tile',
      entity: 'switch.heater',
      show_sparkline: true,
      sparkline_layout: 'bottom',
    });
    expect((el as any).getCardSize()).toBe(2);

    (el as any).setConfig({
      type: 'custom:matte-control-tile',
      entity: 'switch.heater',
      show_schedule: true,
    });
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 8; i++) await Promise.resolve();
    await el.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '00:30:00' },
      target: { entity_id: 'timer.matte_schedule_switch_heater' },
    });
  });

  it('flips state optimistically on click and rolls back on service failure', async () => {
    let rejectCall!: (err: Error) => void;
    const hass = createMockHass({
      states: {
        'switch.heater': {
          entity_id: 'switch.heater',
          state: 'off',
          attributes: { friendly_name: 'Heater' },
        },
      },
    });
    hass.callService = () =>
      new Promise<void>((_, reject) => {
        rejectCall = reject;
      });
    const el = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'switch.heater' },
      hass,
    );
    const tile = el.shadowRoot!.querySelector('.tile') as HTMLElement;
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('off');

    tile.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('on');

    rejectCall(new Error('boom'));
    await Promise.resolve();
    await Promise.resolve();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('off');
  });

  it('fetches sparkline history when show_sparkline is enabled and marks unavailable', async () => {
    const hass = createMockHass({
      states: {
        'sensor.temp': {
          entity_id: 'sensor.temp',
          state: '22.5',
          attributes: { friendly_name: 'Temp', unit_of_measurement: '°C', device_class: 'temperature' },
        },
        'switch.dead': {
          entity_id: 'switch.dead',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead' },
        },
      },
    });
    const sparkEl = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'sensor.temp', show_sparkline: true, sparkline_layout: 'bottom' },
      hass,
    );
    expect(sparkEl.shadowRoot!.querySelector('.tile')?.classList.contains('spark-bottom')).toBe(true);
    expect(hass.wsCalls.some((c) => c.type === 'history/history_during_period')).toBe(true);

    const deadEl = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'switch.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.tile')?.classList.contains('unavailable')).toBe(true);
  });

  it('updates lock tile icon based on lock state and overrides generic mdi:lock', async () => {
    const hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'locked',
          attributes: { friendly_name: 'Front Door' },
        },
        'lock.back': {
          entity_id: 'lock.back',
          state: 'unlocked',
          attributes: { friendly_name: 'Back Door', icon: 'mdi:lock' },
        },
        'lock.side': {
          entity_id: 'lock.side',
          state: 'jammed',
          attributes: { friendly_name: 'Side Door' },
        },
      },
    });
    const front = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'lock.front' },
      hass,
    );
    expect((front.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock');

    const back = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'lock.back' },
      hass,
    );
    expect((back.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock-open-variant');

    const side = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'lock.side' },
      hass,
    );
    expect((side.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock-alert');

    // Optimistic toggle flips lock icon immediately
    (front.shadowRoot!.querySelector('.tile') as HTMLElement).click();
    await front.updateComplete;
    expect((front.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock-open-variant');
    expect((front.shadowRoot!.querySelector('.icon-circle') as HTMLElement).style.cssText).toContain(
      ACCENTS.red.hex,
    );

    // Transitioning state uses amber when auto_color is enabled
    const locking = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'lock.front', auto_color: true },
      createMockHass({
        states: {
          'lock.front': {
            entity_id: 'lock.front',
            state: 'locking',
            attributes: { friendly_name: 'Front Door' },
          },
        },
      }),
    );
    expect((locking.shadowRoot!.querySelector('.icon-circle') as HTMLElement).style.cssText).toContain(
      ACCENTS.amber.hex,
    );

    // Disabling auto_color respects explicit configured accent
    const manual = await mountCard(
      'matte-control-tile',
      {
        type: 'custom:matte-control-tile',
        entity: 'lock.front',
        auto_color: false,
        accent: 'blue',
      },
      hass,
    );
    expect((manual.shadowRoot!.querySelector('.icon-circle') as HTMLElement).style.cssText).toContain(
      ACCENTS.blue.hex,
    );
  });

  it('uses fallback_entity when main entity is unavailable or unknown', async () => {
    const form = (customElements.get('matte-control-tile') as any).getConfigForm();
    expect(form.schema.find((f: any) => f.name === 'fallback_entity')).toBeDefined();

    const hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'unavailable',
          attributes: { friendly_name: 'Front Door' },
        },
        'lock.front_backup': {
          entity_id: 'lock.front_backup',
          state: 'locked',
          attributes: { friendly_name: 'Front Door Backup' },
        },
      },
    });
    const el = await mountCard(
      'matte-control-tile',
      {
        type: 'custom:matte-control-tile',
        entity: 'lock.front',
        fallback_entity: 'lock.front_backup',
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.tile')?.classList.contains('unavailable')).toBe(false);
    expect(el.shadowRoot!.querySelector('.name')?.textContent).toBe('Front Door');
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('locked');
    expect((el.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock');

    // Clicking toggles the active fallback entity
    (el.shadowRoot!.querySelector('.tile') as HTMLElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'lock',
      service: 'unlock',
      data: {},
      target: { entity_id: 'lock.front_backup' },
    });

    // Main unknown still uses fallback
    (el as any).hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'unknown',
          attributes: { friendly_name: 'Front Door' },
        },
        'lock.front_backup': {
          entity_id: 'lock.front_backup',
          state: 'unlocked',
          attributes: { friendly_name: 'Front Door Backup' },
        },
      },
    });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('unlocked');
    expect((el.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:lock-open-variant');

    // Both unavailable -> tile is unavailable
    (el as any).hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'unavailable',
          attributes: { friendly_name: 'Front Door' },
        },
        'lock.front_backup': {
          entity_id: 'lock.front_backup',
          state: 'unknown',
          attributes: { friendly_name: 'Front Door Backup' },
        },
      },
    });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.tile')?.classList.contains('unavailable')).toBe(true);
    expect(el.shadowRoot!.querySelector('.state')?.textContent?.trim()).toBe('Unavailable');
  });

  it('switches door binary_sensor icons between open and closed states', async () => {
    const el = await mountCard(
      'matte-control-tile',
      { type: 'custom:matte-control-tile', entity: 'binary_sensor.front_door' },
      createMockHass({
        states: {
          'binary_sensor.front_door': {
            entity_id: 'binary_sensor.front_door',
            state: 'off',
            attributes: { friendly_name: 'Front Door', device_class: 'door' },
          },
        },
      }),
    );
    expect((el.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:door-closed');

    (el as any).hass = createMockHass({
      states: {
        'binary_sensor.front_door': {
          entity_id: 'binary_sensor.front_door',
          state: 'on',
          attributes: { friendly_name: 'Front Door', device_class: 'door' },
        },
      },
    });
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector('ha-icon') as any).icon).toBe('mdi:door-open');
  });
});
