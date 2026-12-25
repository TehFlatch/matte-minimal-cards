import { describe, expect, it } from 'vitest';
import '../../../src/cards/climate-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-climate-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-climate-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-climate-card' })).toThrow('Climate entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders target temp, current temp, modes, and dispatches HVAC/temp/fan calls', async () => {
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: {
            friendly_name: 'Living AC',
            current_temperature: 23.5,
            temperature: 21.5,
            min_temp: 16,
            max_temp: 30,
            hvac_modes: ['off', 'cool', 'heat'],
            fan_mode: 'auto',
            fan_modes: ['auto', 'low', 'high'],
            preset_mode: 'none',
            preset_modes: ['none', 'eco'],
          },
        },
      },
    });
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_steppers: true },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living AC');

    // Click heat mode button
    const heatBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('heat'),
    );
    expect(heatBtn).toBeTruthy();
    heatBtn!.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_hvac_mode',
      data: { entity_id: 'climate.living', hvac_mode: 'heat' },
      target: undefined,
    });

    // Change slider temperature
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '20';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'climate' && c.service === 'set_temperature' && c.data?.temperature === 20,
      ),
    ).toBe(true);
  });

  it('supports read-only and unavailable states', async () => {
    const hass = createMockHass({
      states: {
        'climate.ro': {
          entity_id: 'climate.ro',
          state: 'heat',
          attributes: { friendly_name: 'Floor', current_temperature: 21, temperature: 22 },
        },
        'climate.off': {
          entity_id: 'climate.off',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead' },
        },
      },
    });
    const roEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.ro', read_only: true },
      hass,
    );
    expect(roEl.shadowRoot!.querySelector('.card')?.classList.contains('read-only')).toBe(true);

    const unavailEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.off' },
      hass,
    );
    expect(unavailEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('toggles power from the header button, supports fallback, show_power: false, and read_only', async () => {
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: {
            friendly_name: 'Living AC',
            current_temperature: 23,
            temperature: 21,
            hvac_modes: ['off', 'cool', 'heat'],
            supported_features: 1 | 128 | 256,
          },
        },
        'climate.mode_only': {
          entity_id: 'climate.mode_only',
          state: 'off',
          attributes: {
            friendly_name: 'Mode Only',
            current_temperature: 20,
            hvac_modes: ['off', 'heat'],
            supported_features: 1,
          },
        },
      },
    });

    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living' },
      hass,
    );
    const powerBtn = el.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    expect(powerBtn).not.toBeNull();
    expect(powerBtn.getAttribute('aria-pressed')).toBe('true');
    powerBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'turn_off',
      data: { entity_id: 'climate.living' },
      target: undefined,
    });

    const fallbackEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.mode_only' },
      hass,
    );
    const fallbackBtn = fallbackEl.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    expect(fallbackBtn.getAttribute('aria-pressed')).toBe('false');
    fallbackBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_hvac_mode',
      data: { entity_id: 'climate.mode_only', hvac_mode: 'heat' },
      target: undefined,
    });

    const hiddenEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_power: false },
      hass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('.power-btn')).toBeNull();

    const roEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', read_only: true },
      hass,
    );
    const roPowerBtn = roEl.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    expect(roPowerBtn).not.toBeNull();
    expect(roPowerBtn.disabled).toBe(true);
  });

  it('renders horizontal swing modes and respects show_swing_modes: false and read_only', async () => {
    const hass = createMockHass({
      states: {
        'climate.ac': {
          entity_id: 'climate.ac',
          state: 'cool',
          attributes: {
            friendly_name: 'Bedroom AC',
            current_temperature: 24,
            temperature: 21,
            swing_modes: ['off', 'vertical'],
            swing_mode: 'vertical',
            swing_horizontal_modes: ['off', 'horizontal', 'rangefull'],
            swing_horizontal_mode: 'off',
          },
        },
      },
    });
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.ac' },
      hass,
    );
    const hBtn = Array.from(
      el.shadowRoot!.querySelectorAll('[aria-label="Horizontal swing mode"] button'),
    ).find((b) => b.textContent?.toLowerCase().includes('horizontal')) as HTMLButtonElement;
    expect(hBtn).toBeTruthy();
    hBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_swing_horizontal_mode',
      data: { entity_id: 'climate.ac', swing_horizontal_mode: 'horizontal' },
      target: undefined,
    });

    const hiddenEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.ac', show_swing_modes: false },
      hass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('[aria-label="Horizontal swing mode"]')).toBeNull();

    const roEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.ac', read_only: true },
      hass,
    );
    const roHBtn = roEl.shadowRoot!.querySelector(
      '[aria-label="Horizontal swing mode"] button',
    ) as HTMLButtonElement;
    expect(roHBtn.disabled).toBe(true);
  });

  it('opens schedule dialog when show_schedule is enabled and dispatches queued helper + timer calls', async () => {
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: {
            friendly_name: 'Living AC',
            current_temperature: 23,
            temperature: 22,
            min_temp: 17,
            max_temp: 28,
            hvac_modes: ['off', 'cool', 'heat', 'fan_only'],
            fan_mode: 'low',
            fan_modes: ['auto', 'low', 'high'],
          },
        },
      },
    });
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_schedule: true },
      hass,
    );

    const scheduleBtn = el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement;
    expect(scheduleBtn).not.toBeNull();
    scheduleBtn.click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog');
    expect(dialog).not.toBeNull();

    const inputs = dialog!.querySelectorAll<HTMLInputElement>('input');
    const selects = dialog!.querySelectorAll<HTMLSelectElement>('select');
    expect(inputs[0].value).toBe('30');
    expect(inputs[1].value).toBe('22');
    expect(selects[0].value).toBe('cool');
    expect(selects[1].value).toBe('low');
    expect(Array.from(selects[0].options).map((o) => o.value)).toEqual([
      'off',
      'cool',
      'heat',
      'fan_only',
    ]);

    inputs[0].value = '60';
    inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
    selects[0].value = 'heat';
    selects[0].dispatchEvent(new Event('change', { bubbles: true }));
    inputs[1].value = '24';
    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
    selects[1].value = 'high';
    selects[1].dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;

    // Verify controlled values did not reset on re-render
    expect(inputs[0].value).toBe('60');
    expect(selects[0].value).toBe('heat');
    expect(inputs[1].value).toBe('24');
    expect(selects[1].value).toBe('high');

    (dialog!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 6; i++) await Promise.resolve();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'input_select',
        service: 'select_option',
        data: { entity_id: 'input_select.living_ac_queued_mode', option: 'heat' },
        target: undefined,
      },
      {
        domain: 'input_number',
        service: 'set_value',
        data: { entity_id: 'input_number.living_ac_queued_temp', value: 24 },
        target: undefined,
      },
      {
        domain: 'input_select',
        service: 'select_option',
        data: { entity_id: 'input_select.living_ac_queued_fan', option: 'high' },
        target: undefined,
      },
      {
        domain: 'timer',
        service: 'start',
        data: { entity_id: 'timer.living_ac_delay', duration: 3600 },
        target: undefined,
      },
    ]);
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });

  it('shows active countdown and cancels its own zone timer via header or dialog', async () => {
    const finishesAt = new Date(Date.now() + 10 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: { friendly_name: 'Living AC', temperature: 22, hvac_modes: ['off', 'cool'] },
        },
        'timer.living_ac_delay': {
          entity_id: 'timer.living_ac_delay',
          state: 'active',
          attributes: { finishes_at: finishesAt },
        },
      },
    });
    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_power: false, show_schedule: true },
      hass,
    );

    const quickCancel = el.shadowRoot!.querySelector('.schedule-quick-cancel') as HTMLButtonElement;
    expect(quickCancel).not.toBeNull();
    quickCancel.click();
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'cancel',
      data: { entity_id: 'timer.living_ac_delay' },
      target: undefined,
    });

    // Dialog also shows active banner with Cancel Timer button
    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    const bannerCancel = el.shadowRoot!.querySelector('.schedule-cancel-link') as HTMLButtonElement;
    expect(bannerCancel).not.toBeNull();
    expect(bannerCancel.textContent?.trim()).toBe('Cancel Timer');
  });
});
