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

  it('exposes stub config, grid options, card size, and explicit helper selectors in config form', () => {
    const ctor = customElements.get('matte-timer-card') as any;
    expect(ctor.getStubConfig().type).toBe('custom:matte-timer-card');

    const flatten = (items: any[]): any[] =>
      items.flatMap((item) => (Array.isArray(item.schema) ? flatten(item.schema) : [item]));
    const fields = flatten(ctor.getConfigForm().schema);
    const byName = new Map(fields.map((f) => [f.name, f]));

    expect(byName.get('entity')?.selector).toEqual({ entity: { domain: 'climate' } });
    expect(byName.get('timer_entity')?.selector).toEqual({ entity: { domain: 'timer' } });
    expect(byName.get('mode_helper')?.selector).toEqual({ entity: { domain: 'input_select' } });
    expect(byName.get('temp_helper')?.selector).toEqual({ entity: { domain: 'input_number' } });
    expect(byName.get('fan_helper')?.selector).toEqual({ entity: { domain: 'input_select' } });
    expect(byName.get('script_entity')?.selector).toEqual({ entity: { domain: 'script' } });

    const el = document.createElement('matte-timer-card') as any;
    expect(el.getGridOptions()).toEqual({ columns: 12, rows: 'auto', min_columns: 6 });
    expect(Number.isInteger(el.getCardSize())).toBe(true);
    expect(el.getCardSize()).toBeGreaterThan(0);
  });

  it('opens dialog, loads queued legacy helper values, and schedules calls sequentially', async () => {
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
        'timer.living_room_ac_delay': {
          entity_id: 'timer.living_room_ac_delay',
          state: 'idle',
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
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog');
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

    (dialog!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'input_select',
        service: 'select_option',
        data: { option: 'cool' },
        target: { entity_id: 'input_select.living_room_ac_queued_mode' },
      },
      {
        domain: 'input_number',
        service: 'set_value',
        data: { value: 22.5 },
        target: { entity_id: 'input_number.living_room_ac_queued_temp' },
      },
      {
        domain: 'input_select',
        service: 'select_option',
        data: { option: 'high' },
        target: { entity_id: 'input_select.living_room_ac_queued_fan' },
      },
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '00:45:00' },
        target: { entity_id: 'timer.living_room_ac_delay' },
      },
    ]);

    // Dialog closes after successful submit
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });

  it('skips temp and fan services when mode is off', async () => {
    const hass = createMockHass({
      states: {
        'input_select.bedroom_ac_queued_mode': {
          entity_id: 'input_select.bedroom_ac_queued_mode',
          state: 'off',
          attributes: {},
        },
        'timer.bedroom_ac_delay': {
          entity_id: 'timer.bedroom_ac_delay',
          state: 'idle',
          attributes: {},
        },
      },
    });
    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'bedroom' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'input_select',
        service: 'select_option',
        data: { option: 'off' },
        target: { entity_id: 'input_select.bedroom_ac_queued_mode' },
      },
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '00:30:00' },
        target: { entity_id: 'timer.bedroom_ac_delay' },
      },
    ]);
  });

  it('shows guidance and does not call blind services when mode is none', async () => {
    const hass = createMockHass();
    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'unconfigured_room' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    expect(dialog.textContent).toContain('Configure a Timer Entity');
    expect(dialog.textContent).not.toContain('Enter zone slug matching your helper names');
    const submitBtn = dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement;
    expect(submitBtn.disabled).toBe(true);
    submitBtn.click();
    await flushMicrotasks();
    expect(hass.serviceCalls).toEqual([]);
  });

  it('schedules directly with built-in HA backend when targeting a climate entity with no helpers', async () => {
    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_climate_bedroom' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({ result: 'ok' });
    const hass = createMockHass({
      states: {
        'climate.bedroom': {
          entity_id: 'climate.bedroom',
          state: 'off',
          attributes: {
            friendly_name: 'Bedroom AC',
            temperature: 22,
            hvac_modes: ['off', 'cool', 'heat'],
            fan_mode: 'auto',
            fan_modes: ['auto', 'high'],
          },
        },
      },
      callWS,
      callApi,
    });

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.bedroom', name: 'Bedroom Timer' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    expect(dialog.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode')).toBe(
      'ha-backend',
    );
    const preset15 = Array.from(dialog.querySelectorAll('.schedule-preset-btn')).find(
      (b) => b.textContent?.trim() === '15m',
    ) as HTMLButtonElement;
    expect(preset15).not.toBeUndefined();
    preset15.click();
    await el.updateComplete;

    (dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(callWS).toHaveBeenCalledWith({ type: 'timer/list' });
    expect(callWS).toHaveBeenCalledWith({
      type: 'timer/create',
      name: 'matte_schedule_climate_bedroom',
      icon: 'mdi:timer-outline',
      restore: true,
    });
    expect(callApi).toHaveBeenCalledWith(
      'POST',
      'config/automation/config/matte_schedule_climate_bedroom',
      expect.objectContaining({
        alias: 'Matte Schedule: Bedroom Timer',
        mode: 'restart',
      }),
    );
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '00:15:00' },
      target: { entity_id: 'timer.matte_schedule_climate_bedroom' },
    });
  });

  it('works without entity when timer_entity or script_entity is set and hides Zone input', async () => {
    const hass = createMockHass({
      states: {
        'timer.main_hvac': {
          entity_id: 'timer.main_hvac',
          state: 'idle',
          attributes: {},
        },
        'script.run_hvac_delay': {
          entity_id: 'script.run_hvac_delay',
          state: 'off',
          attributes: {},
        },
      },
    });

    const timerEl = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', timer_entity: 'timer.main_hvac', name: 'Main Timer' },
      hass,
    );
    (timerEl.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await timerEl.updateComplete;
    expect(timerEl.shadowRoot!.textContent).not.toContain('Enter zone slug matching your helper names');
    (timerEl.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '00:30:00' },
        target: { entity_id: 'timer.main_hvac' },
      },
    ]);

    hass.serviceCalls.length = 0;
    const scriptEl = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', script_entity: 'script.run_hvac_delay', name: 'Script Timer' },
      hass,
    );
    (scriptEl.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await scriptEl.updateComplete;
    expect(scriptEl.shadowRoot!.textContent).not.toContain('Enter zone slug matching your helper names');
    (scriptEl.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'script',
        service: 'turn_on',
        data: {
          variables: {
            entity_id: undefined,
            minutes: 30,
            duration: '00:30:00',
            hvac_mode: 'off',
            temperature: 21,
            fan_mode: 'auto',
          },
        },
        target: { entity_id: 'script.run_hvac_delay' },
      },
    ]);
  });

  it('populates HVAC and fan options from climate entity or helper attributes.options', async () => {
    const hass = createMockHass({
      states: {
        'climate.den': {
          entity_id: 'climate.den',
          state: 'heat',
          attributes: {
            temperature: 20,
            hvac_modes: ['off', 'heat'],
            fan_mode: 'quiet',
            fan_modes: ['quiet', 'turbo'],
          },
        },
        'timer.den_timer': { entity_id: 'timer.den_timer', state: 'idle', attributes: {} },
        'input_select.custom_mode': {
          entity_id: 'input_select.custom_mode',
          state: 'eco',
          attributes: { options: ['off', 'eco', 'boost'] },
        },
        'input_select.custom_fan': {
          entity_id: 'input_select.custom_fan',
          state: 'silent',
          attributes: { options: ['silent', 'max'] },
        },
      },
    });

    const climateEl = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.den', timer_entity: 'timer.den_timer' },
      hass,
    );
    (climateEl.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await climateEl.updateComplete;
    const climateSelects = climateEl.shadowRoot!.querySelectorAll<HTMLSelectElement>('select');
    expect(Array.from(climateSelects[0].options).map((o) => o.value)).toEqual(['off', 'heat']);
    expect(Array.from(climateSelects[1].options).map((o) => o.value)).toEqual(['quiet', 'turbo']);
    expect(climateSelects[0].value).toBe('heat');
    expect(climateSelects[1].value).toBe('quiet');

    const helperEl = await mountCard(
      'matte-timer-card',
      {
        type: 'custom:matte-timer-card',
        timer_entity: 'timer.den_timer',
        mode_helper: 'input_select.custom_mode',
        fan_helper: 'input_select.custom_fan',
      },
      hass,
    );
    (helperEl.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await helperEl.updateComplete;
    const helperSelects = helperEl.shadowRoot!.querySelectorAll<HTMLSelectElement>('select');
    expect(Array.from(helperSelects[0].options).map((o) => o.value)).toEqual(['off', 'eco', 'boost']);
    expect(Array.from(helperSelects[1].options).map((o) => o.value)).toEqual(['silent', 'max']);
  });

  it('keeps dialog open and shows error when service call fails', async () => {
    const hass = createMockHass({
      states: {
        'timer.office_custom': {
          entity_id: 'timer.office_custom',
          state: 'idle',
          attributes: {},
        },
      },
    });
    hass.callService = vi.fn().mockRejectedValue(new Error('Service unavailable'));

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', timer_entity: 'timer.office_custom' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.schedule-dialog')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.schedule-error')).not.toBeNull();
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
      data: {},
      target: { entity_id: 'timer.living_room_ac_delay' },
    });
    // Clicking cancel must not open the dialog
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });

  it('keeps legacy Zone input mounted mid-keystroke and targets updated zone on submit', async () => {
    const hass = createMockHass({
      states: {
        'timer.living_room_ac_delay': {
          entity_id: 'timer.living_room_ac_delay',
          state: 'idle',
          attributes: {},
        },
        'timer.bedroom_ac_delay': {
          entity_id: 'timer.bedroom_ac_delay',
          state: 'idle',
          attributes: {},
        },
      },
    });

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.living_room', name: 'AC Timer' },
      hass,
    );

    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;

    const getZoneInput = () =>
      el.shadowRoot!.querySelector('input[placeholder="e.g., living_room"]') as HTMLInputElement | null;

    const zoneInput = getZoneInput();
    expect(zoneInput).not.toBeNull();
    expect(zoneInput!.value).toBe('living_room');

    // Intermediate non-matching slug must NOT unmount Zone input
    zoneInput!.value = 'living_roo';
    zoneInput!.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;
    expect(getZoneInput()).not.toBeNull();
    expect(getZoneInput()!.value).toBe('living_roo');

    // Complete second valid legacy zone slug and submit
    getZoneInput()!.value = 'bedroom';
    getZoneInput()!.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await flushMicrotasks();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '00:30:00' },
        target: { entity_id: 'timer.bedroom_ac_delay' },
      },
    ]);
  });
});
