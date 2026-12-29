import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/timer-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

async function flushMicrotasks() {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve();
  }
}

describe('matte-timer-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-timer-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-timer-card' })).toThrow('Entity is required');
  });

  it('exposes stub config, grid options, card size, and required climate entity in config form', () => {
    const ctor = customElements.get('matte-timer-card') as any;
    expect(ctor.getStubConfig().type).toBe('custom:matte-timer-card');

    const flatten = (items: any[]): any[] =>
      items.flatMap((item) => (Array.isArray(item.schema) ? flatten(item.schema) : [item]));
    const form = ctor.getConfigForm();
    const fields = flatten(form.schema);
    const byName = new Map(fields.map((f) => [f.name, f]));

    expect(byName.get('entity')).toEqual({
      name: 'entity',
      required: true,
      selector: { entity: { domain: 'climate' } },
    });
    expect(form.computeLabel({ name: 'name' })).toBe('Name');
    expect(byName.get('timer_entity')).toBeUndefined();
    expect(byName.get('mode_helper')).toBeUndefined();
    expect(byName.get('temp_helper')).toBeUndefined();
    expect(byName.get('fan_helper')).toBeUndefined();
    expect(byName.get('script_entity')).toBeUndefined();

    const el = document.createElement('matte-timer-card') as any;
    expect(el.getGridOptions()).toEqual({ columns: 12, rows: 'auto', min_columns: 6 });
    expect(Number.isInteger(el.getCardSize())).toBe(true);
    expect(el.getCardSize()).toBeGreaterThan(0);
  });

  it('schedules directly with built-in HA backend when targeting a climate entity', async () => {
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
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });

  it('falls back to in-browser timer, skips temp/fan when mode is off, and supports cancel', async () => {
    vi.useFakeTimers();
    try {
      const hass = createMockHass({
        states: {
          'climate.bedroom': {
            entity_id: 'climate.bedroom',
            state: 'off',
            attributes: {
              temperature: 22,
              hvac_modes: ['off', 'cool'],
              fan_mode: 'auto',
              fan_modes: ['auto', 'high'],
            },
          },
        },
      });
      const el = await mountCard(
        'matte-timer-card',
        { type: 'custom:matte-timer-card', entity: 'climate.bedroom' },
        hass,
      );

      (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await flushMicrotasks();
      await el.updateComplete;

      vi.advanceTimersByTime(30 * 60_000);
      await flushMicrotasks();
      expect(hass.serviceCalls).toEqual([
        {
          domain: 'climate',
          service: 'set_hvac_mode',
          data: { hvac_mode: 'off' },
          target: { entity_id: 'climate.bedroom' },
        },
      ]);

      hass.serviceCalls.length = 0;
      (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.cancel-timer-btn') as HTMLButtonElement).click();
      await el.updateComplete;
      vi.advanceTimersByTime(60 * 60_000);
      await flushMicrotasks();
      expect(hass.serviceCalls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('populates HVAC and fan options from the target climate entity', async () => {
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
      },
    });

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.den' },
      hass,
    );
    (el.shadowRoot!.querySelector('.card') as HTMLElement).click();
    await el.updateComplete;
    const selects = el.shadowRoot!.querySelectorAll<HTMLSelectElement>('select');
    expect(Array.from(selects[0].options).map((o) => o.value)).toEqual(['off', 'heat']);
    expect(Array.from(selects[1].options).map((o) => o.value)).toEqual(['quiet', 'turbo']);
    expect(selects[0].value).toBe('heat');
    expect(selects[1].value).toBe('quiet');
  });

  it('keeps dialog open and shows error when timer.start fails', async () => {
    const hass = createMockHass({
      states: {
        'climate.office': {
          entity_id: 'climate.office',
          state: 'cool',
          attributes: { temperature: 22, hvac_modes: ['off', 'cool'] },
        },
        'timer.matte_schedule_climate_office': {
          entity_id: 'timer.matte_schedule_climate_office',
          state: 'idle',
          attributes: {},
        },
      },
      callWS: vi.fn().mockResolvedValue([]),
      callApi: vi.fn().mockResolvedValue({}),
      user: { is_admin: true },
    });
    hass.callService = vi.fn().mockRejectedValue(new Error('Service unavailable'));

    const el = await mountCard(
      'matte-timer-card',
      { type: 'custom:matte-timer-card', entity: 'climate.office' },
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

  it('shows active timer status and cancels auto-managed timer via header button', async () => {
    const finishesAt = new Date(Date.now() + 15 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'timer.matte_schedule_climate_living_room': {
          entity_id: 'timer.matte_schedule_climate_living_room',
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
      target: { entity_id: 'timer.matte_schedule_climate_living_room' },
    });
    // Clicking cancel must not open the dialog
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });
});
