import { describe, expect, it, vi } from 'vitest';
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
      data: { hvac_mode: 'heat' },
      target: { entity_id: 'climate.living' },
    });

    // Change slider temperature
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '20';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_temperature',
      data: { temperature: 20 },
      target: { entity_id: 'climate.living' },
    });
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
      data: {},
      target: { entity_id: 'climate.living' },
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
      data: { hvac_mode: 'heat' },
      target: { entity_id: 'climate.mode_only' },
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
      data: { swing_horizontal_mode: 'horizontal' },
      target: { entity_id: 'climate.ac' },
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

  it('opens schedule dialog when show_schedule is enabled and dispatches legacy helper + timer calls when present in hass.states', async () => {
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
        'input_select.living_ac_queued_mode': {
          entity_id: 'input_select.living_ac_queued_mode',
          state: 'cool',
          attributes: {},
        },
        'input_number.living_ac_queued_temp': {
          entity_id: 'input_number.living_ac_queued_temp',
          state: '22',
          attributes: {},
        },
        'input_select.living_ac_queued_fan': {
          entity_id: 'input_select.living_ac_queued_fan',
          state: 'low',
          attributes: {},
        },
        'timer.living_ac_delay': {
          entity_id: 'timer.living_ac_delay',
          state: 'idle',
          attributes: {},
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
        data: { option: 'heat' },
        target: { entity_id: 'input_select.living_ac_queued_mode' },
      },
      {
        domain: 'input_number',
        service: 'set_value',
        data: { value: 24 },
        target: { entity_id: 'input_number.living_ac_queued_temp' },
      },
      {
        domain: 'input_select',
        service: 'select_option',
        data: { option: 'high' },
        target: { entity_id: 'input_select.living_ac_queued_fan' },
      },
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '01:00:00' },
        target: { entity_id: 'timer.living_ac_delay' },
      },
    ]);
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });

  it('falls back to an in-browser timer when no helpers are configured and supports cancellation', async () => {
    vi.useFakeTimers();
    try {
      const hass = createMockHass({
        states: {
          'climate.living': {
            entity_id: 'climate.living',
            state: 'cool',
            attributes: {
              friendly_name: 'Living AC',
              temperature: 22,
              hvac_modes: ['off', 'cool', 'heat'],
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

      (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
      await el.updateComplete;

      const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
      expect(dialog.textContent).toContain('Countdown runs in this browser tab only.');
      const submitBtn = dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement;
      expect(submitBtn.disabled).toBe(false);

      const inputs = dialog.querySelectorAll<HTMLInputElement>('input');
      inputs[0].value = '10';
      inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      submitBtn.click();
      await el.updateComplete;

      expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
      expect(el.shadowRoot!.querySelector('.schedule-btn')?.classList.contains('active')).toBe(true);
      const quickCancel = el.shadowRoot!.querySelector('.schedule-quick-cancel') as HTMLButtonElement;
      expect(quickCancel).not.toBeNull();

      // Advance 10 minutes: executes climate services directly
      vi.advanceTimersByTime(10 * 60_000);
      for (let i = 0; i < 6; i++) await Promise.resolve();
      await el.updateComplete;

      expect(hass.serviceCalls).toEqual([
        {
          domain: 'climate',
          service: 'set_hvac_mode',
          data: { hvac_mode: 'cool' },
          target: { entity_id: 'climate.living' },
        },
        {
          domain: 'climate',
          service: 'set_temperature',
          data: { temperature: 22 },
          target: { entity_id: 'climate.living' },
        },
        {
          domain: 'climate',
          service: 'set_fan_mode',
          data: { fan_mode: 'low' },
          target: { entity_id: 'climate.living' },
        },
      ]);

      // Schedule again and cancel via quick-cancel
      hass.serviceCalls.length = 0;
      (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await el.updateComplete;

      (el.shadowRoot!.querySelector('.schedule-quick-cancel') as HTMLButtonElement).click();
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector('.schedule-quick-cancel')).toBeNull();

      vi.advanceTimersByTime(60 * 60_000);
      for (let i = 0; i < 6; i++) await Promise.resolve();
      expect(hass.serviceCalls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('supports explicit helpers without guessing legacy slugs', async () => {
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: {
            friendly_name: 'Living AC',
            temperature: 22,
            hvac_modes: ['off', 'cool', 'heat'],
            fan_mode: 'low',
            fan_modes: ['auto', 'low', 'high'],
          },
        },
        'timer.custom_hvac': {
          entity_id: 'timer.custom_hvac',
          state: 'idle',
          attributes: {},
        },
        // Legacy helpers exist but must NOT be touched when explicit fields are set
        'input_select.living_ac_queued_mode': {
          entity_id: 'input_select.living_ac_queued_mode',
          state: 'heat',
          attributes: {},
        },
      },
    });

    const el = await mountCard(
      'matte-climate-card',
      {
        type: 'custom:matte-climate-card',
        entity: 'climate.living',
        show_schedule: true,
        timer_entity: 'timer.custom_hvac',
      },
      hass,
    );

    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    // Pre-populated from climate entity, NOT from ignored legacy helper
    expect(dialog.querySelector<HTMLSelectElement>('select[name="schedule_action"]')!.value).toBe('cool');

    (dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 6; i++) await Promise.resolve();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '00:30:00' },
        target: { entity_id: 'timer.custom_hvac' },
      },
    ]);
  });

  it('calls script.turn_on with variables and target when script_entity is configured', async () => {
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: {
            friendly_name: 'Living AC',
            temperature: 21,
            hvac_modes: ['off', 'cool', 'heat'],
            fan_mode: 'auto',
            fan_modes: ['auto', 'high'],
          },
        },
        'script.schedule_hvac': {
          entity_id: 'script.schedule_hvac',
          state: 'off',
          attributes: {},
        },
      },
    });

    const el = await mountCard(
      'matte-climate-card',
      {
        type: 'custom:matte-climate-card',
        entity: 'climate.living',
        show_schedule: true,
        script_entity: 'script.schedule_hvac',
        mode_helper: 'input_select.ignored',
      },
      hass,
    );

    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 6; i++) await Promise.resolve();
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'script',
        service: 'turn_on',
        data: {
          variables: {
            entity_id: 'climate.living',
            minutes: 30,
            duration: '00:30:00',
            hvac_mode: 'cool',
            temperature: 21,
            fan_mode: 'auto',
          },
        },
        target: { entity_id: 'script.schedule_hvac' },
      },
    ]);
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
      data: {},
      target: { entity_id: 'timer.living_ac_delay' },
    });

    // Dialog also shows active banner with Cancel Timer button
    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    const bannerCancel = el.shadowRoot!.querySelector('.schedule-cancel-link') as HTMLButtonElement;
    expect(bannerCancel).not.toBeNull();
    expect(bannerCancel.textContent?.trim()).toBe('Cancel Timer');
  });

  it('supports target humidity control gated by feature bit or humidity attribute', async () => {
    const hass = createMockHass({
      states: {
        'climate.no_hum': {
          entity_id: 'climate.no_hum',
          state: 'cool',
          attributes: { friendly_name: 'Plain AC', temperature: 22, supported_features: 1 },
        },
        'climate.with_hum': {
          entity_id: 'climate.with_hum',
          state: 'cool',
          attributes: {
            friendly_name: 'Hum AC',
            temperature: 22,
            supported_features: 1 | 4,
            humidity: 50,
            min_humidity: 35,
            max_humidity: 75,
            target_humidity_step: 5,
          },
        },
        'climate.attr_only': {
          entity_id: 'climate.attr_only',
          state: 'cool',
          attributes: {
            friendly_name: 'Attr AC',
            temperature: 22,
            humidity: 45,
          },
        },
        'climate.off_hum': {
          entity_id: 'climate.off_hum',
          state: 'off',
          attributes: {
            friendly_name: 'Off AC',
            supported_features: 4,
            humidity: 50,
          },
        },
      },
    });

    // Hidden when unsupported
    const plainEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.no_hum' },
      hass,
    );
    expect(plainEl.shadowRoot!.querySelector('[aria-label="Target humidity"]')).toBeNull();

    // Hidden when off
    const offEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.off_hum' },
      hass,
    );
    expect(offEl.shadowRoot!.querySelector('[aria-label="Target humidity"]')).toBeNull();

    // Shown when feature bit 4 is set; clamps/snaps and sends target: { entity_id }
    const humEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.with_hum' },
      hass,
    );
    const group = humEl.shadowRoot!.querySelector('[role="group"][aria-label="Target humidity"]');
    expect(group).not.toBeNull();
    expect(group!.textContent).toContain('50%');

    const incBtn = group!.querySelector('[aria-label="Increase humidity"]') as HTMLButtonElement;
    incBtn.click();
    await humEl.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_humidity',
      data: { humidity: 55 },
      target: { entity_id: 'climate.with_hum' },
    });

    const humSlider = group!.querySelector('input[type="range"]') as HTMLInputElement;
    humSlider.value = '62';
    humSlider.dispatchEvent(new Event('change', { bubbles: true }));
    await humEl.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_humidity',
      data: { humidity: 60 },
      target: { entity_id: 'climate.with_hum' },
    });

    // Shown when attributes.humidity is present even without supported_features
    const attrEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.attr_only' },
      hass,
    );
    expect(attrEl.shadowRoot!.querySelector('[role="group"][aria-label="Target humidity"]')).not.toBeNull();

    // Respects show_target_humidity: false
    const hiddenEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.with_hum', show_target_humidity: false },
      hass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('[aria-label="Target humidity"]')).toBeNull();

    // Respects read_only: true
    const roEl = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.with_hum', read_only: true },
      hass,
    );
    const roSlider = roEl.shadowRoot!.querySelector(
      '[role="group"][aria-label="Target humidity"] input[type="range"]',
    ) as HTMLInputElement;
    expect(roSlider.disabled).toBe(true);
  });

  it('exposes explicit schedule helper selectors and show_target_humidity in getConfigForm() and returns getCardSize()', () => {
    const ctor = customElements.get('matte-climate-card') as any;
    const flatten = (items: any[]): any[] =>
      items.flatMap((item) => (Array.isArray(item.schema) ? flatten(item.schema) : [item]));
    const fields = flatten(ctor.getConfigForm().schema);
    const byName = new Map(fields.map((f) => [f.name, f]));

    expect(byName.get('timer_entity')?.selector).toEqual({ entity: { domain: 'timer' } });
    expect(byName.get('mode_helper')?.selector).toEqual({ entity: { domain: 'input_select' } });
    expect(byName.get('temp_helper')?.selector).toEqual({ entity: { domain: 'input_number' } });
    expect(byName.get('fan_helper')?.selector).toEqual({ entity: { domain: 'input_select' } });
    expect(byName.get('script_entity')?.selector).toEqual({ entity: { domain: 'script' } });
    expect(byName.get('show_target_humidity')?.selector).toEqual({ boolean: {} });

    const el = document.createElement('matte-climate-card') as any;
    expect(Number.isInteger(el.getCardSize())).toBe(true);
    expect(el.getCardSize()).toBeGreaterThan(0);
  });

  it('provisions built-in HA backend timer and automation out of the box when no helpers are set', async () => {
    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_climate_living' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({});
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'off',
          attributes: {
            friendly_name: 'Living AC',
            temperature: 22,
            hvac_modes: ['off', 'cool', 'heat'],
            fan_mode: 'low',
            fan_modes: ['auto', 'low', 'high'],
          },
        },
      },
      callWS,
      callApi,
      user: { is_admin: true },
    });

    const el = await mountCard(
      'matte-climate-card',
      { type: 'custom:matte-climate-card', entity: 'climate.living', show_schedule: true },
      hass,
    );

    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    expect(dialog.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode')).toBe(
      'ha-backend',
    );
    expect(dialog.querySelector('.schedule-btn-secondary')?.textContent?.trim()).toBe('Close');

    const preset1h = Array.from(dialog.querySelectorAll('.schedule-preset-btn')).find(
      (b) => b.textContent?.trim() === '1h',
    ) as HTMLButtonElement;
    expect(preset1h).not.toBeUndefined();
    preset1h.click();

    const selects = dialog.querySelectorAll<HTMLSelectElement>('select');
    selects[0].value = 'cool';
    selects[0].dispatchEvent(new Event('change', { bubbles: true }));
    selects[1].value = 'high';
    selects[1].dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;

    (dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 8; i++) await Promise.resolve();
    await el.updateComplete;

    expect(callWS).toHaveBeenCalledWith({
      type: 'timer/create',
      name: 'matte_schedule_climate_living',
      icon: 'mdi:timer-outline',
      restore: true,
    });
    expect(callApi).toHaveBeenCalledWith(
      'POST',
      'config/automation/config/matte_schedule_climate_living',
      expect.objectContaining({
        alias: 'Matte Schedule: Living AC',
        actions: [
          { action: 'climate.set_hvac_mode', target: { entity_id: 'climate.living' }, data: { hvac_mode: 'cool' } },
          { action: 'climate.set_temperature', target: { entity_id: 'climate.living' }, data: { temperature: 22 } },
          { action: 'climate.set_fan_mode', target: { entity_id: 'climate.living' }, data: { fan_mode: 'high' } },
        ],
      }),
    );
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '01:00:00' },
      target: { entity_id: 'timer.matte_schedule_climate_living' },
    });
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });
});
