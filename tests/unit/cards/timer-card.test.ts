import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/timer-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

async function flushMicrotasks() {
  for (let i = 0; i < 6; i++) {
    await Promise.resolve();
  }
}

describe('matte-timer-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-timer-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-timer-card' })).toThrow('Entity is required');
  });

  it('exposes stub config, grid options, and config form', () => {
    const ctor = customElements.get('matte-timer-card') as any;
    expect(ctor.getStubConfig().type).toBe('custom:matte-timer-card');
    expect(ctor.getConfigForm().schema.length).toBeGreaterThan(0);

    const el = document.createElement('matte-timer-card') as any;
    expect(el.getGridOptions()).toEqual({ columns: 12, rows: 'auto', min_columns: 6 });
  });

  it('opens dialog, loads queued helper values, and schedules calls sequentially', async () => {
    const hass = createMockHass({
      states: {
        'input_select.living_room_ac_queued_mode': {
          entity_id: 'input_select.living_room_ac_queued_mode',
          state: 'cool',
          attributes: {},
        },
        'input_number.living_room_ac_queued_temp': {
          entity_id: 'input_number.living_room_ac_queued_temp',
          state: '22.5',
          attributes: {},
        },
        'input_select.living_room_ac_queued_fan': {
          entity_id: 'input_select.living_room_ac_queued_fan',
          state: 'high',
          attributes: {},
        },
      },
    });

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.living_room', name: 'AC Timer' },
      hass,
    );

    expect(el.shadowRoot!.textContent).toContain('AC Timer');
    expect(el.shadowRoot!.querySelector('.dialog')).toBeNull();

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.dialog');
    expect(dialog).not.toBeNull();

    const inputs = dialog!.querySelectorAll<HTMLInputElement>('input');
    const selects = dialog!.querySelectorAll<HTMLSelectElement>('select');
    expect(inputs[0].value).toBe('living_room');
    expect(inputs[2].value).toBe('22.5');
    expect(selects[0].value).toBe('cool');
    expect(selects[1].value).toBe('high');

    // Update delay to 45 minutes
    inputs[1].value = '45';
    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    (dialog!.querySelector('.btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'input_select',
        service: 'select_option',
        data: { entity_id: 'input_select.living_room_ac_queued_mode', option: 'cool' },
        target: undefined,
      },
      {
        domain: 'input_number',
        service: 'set_value',
        data: { entity_id: 'input_number.living_room_ac_queued_temp', value: 22.5 },
        target: undefined,
      },
      {
        domain: 'input_select',
        service: 'select_option',
        data: { entity_id: 'input_select.living_room_ac_queued_fan', option: 'high' },
        target: undefined,
      },
      {
        domain: 'timer',
        service: 'start',
        data: { entity_id: 'timer.living_room_ac_delay', duration: 2700 },
        target: undefined,
      },
    ]);

    // Dialog closes after successful submit
    expect(el.shadowRoot!.querySelector('.dialog')).toBeNull();
  });

  it('skips temp and fan services when mode is off', async () => {
    const hass = createMockHass();
    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'bedroom' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(hass.serviceCalls.map((c) => `${c.domain}.${c.service}`)).toEqual([
      'input_select.select_option',
      'timer.start',
    ]);
    expect(hass.serviceCalls[0].data).toEqual({
      entity_id: 'input_select.bedroom_ac_queued_mode',
      option: 'off',
    });
    expect(hass.serviceCalls[1].data).toEqual({
      entity_id: 'timer.bedroom_ac_delay',
      duration: 1800,
    });
  });

  it('keeps dialog open and shows error when service call fails', async () => {
    const hass = createMockHass();
    hass.callService = vi.fn().mockRejectedValue(new Error('Service unavailable'));

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'office' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.dialog')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.error')).not.toBeNull();
  });

  it('shows active timer status and cancels via header or dialog button', async () => {
    const finishesAt = new Date(Date.now() + 15 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'timer.living_room_ac_delay': {
          entity_id: 'timer.living_room_ac_delay',
          state: 'active',
          attributes: { finishes_at: finishesAt },
        },
      },
    });

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'living_room', name: 'AC Timer' },
      hass,
    );

    expect(el.shadowRoot!.textContent).toContain('Active ·');
    const headerCancel = el.shadowRoot!.querySelector('.cancel-timer-btn') as HTMLButtonElement;
    expect(headerCancel).not.toBeNull();
    headerCancel.click();
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'cancel',
      data: { entity_id: 'timer.living_room_ac_delay' },
      target: undefined,
    });
    // Clicking cancel must not open the dialog
    expect(el.shadowRoot!.querySelector('.dialog')).toBeNull();
  });
});
