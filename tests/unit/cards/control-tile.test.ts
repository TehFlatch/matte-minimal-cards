import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/control-tile';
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
});
