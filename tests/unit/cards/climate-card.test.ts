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

    // Change slider temperature (debounced by 250ms)
    vi.useFakeTimers();
    try {
      const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
      slider.value = '19';
      slider.dispatchEvent(new Event('change', { bubbles: true }));
      slider.value = '20';
      slider.dispatchEvent(new Event('change', { bubbles: true }));

      expect(hass.serviceCalls.filter((c) => c.service === 'set_temperature')).toHaveLength(0);
      vi.advanceTimersByTime(249);
      expect(hass.serviceCalls.filter((c) => c.service === 'set_temperature')).toHaveLength(0);
      vi.advanceTimersByTime(1);

      const tempCalls = hass.serviceCalls.filter((c) => c.service === 'set_temperature');
      expect(tempCalls).toHaveLength(1);
      expect(tempCalls[0]).toEqual({
        domain: 'climate',
        service: 'set_temperature',
        data: { temperature: 20 },
        target: { entity_id: 'climate.living' },
      });
    } finally {
      vi.useRealTimers();
    }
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

  it('falls back to an in-browser timer when backend APIs are unavailable and supports cancellation', async () => {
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
      expect(el.shadowRoot!.querySelector('.schedule-btn')).toBeNull();
      expect(el.shadowRoot!.querySelector('.schedule-sub-badge')?.textContent).toContain('10m');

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

      // Schedule again and cancel via subtitle badge -> dialog Cancel
      hass.serviceCalls.length = 0;
      (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await el.updateComplete;

      (el.shadowRoot!.querySelector('.schedule-sub-badge') as HTMLButtonElement).click();
      await el.updateComplete;
      (el.shadowRoot!.querySelector('.schedule-cancel-link') as HTMLButtonElement).click();
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector('.schedule-sub-badge')).toBeNull();

      vi.advanceTimersByTime(60 * 60_000);
      for (let i = 0; i < 6; i++) await Promise.resolve();
      expect(hass.serviceCalls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows active countdown and cancels its auto-managed timer via subtitle badge dialog', async () => {
    const finishesAt = new Date(Date.now() + 10 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'climate.living': {
          entity_id: 'climate.living',
          state: 'cool',
          attributes: { friendly_name: 'Living AC', temperature: 22, hvac_modes: ['off', 'cool'] },
        },
        'timer.matte_schedule_climate_living': {
          entity_id: 'timer.matte_schedule_climate_living',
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

    expect(el.shadowRoot!.querySelector('.schedule-btn')).toBeNull();
    const subBadge = el.shadowRoot!.querySelector('.schedule-sub-badge') as HTMLButtonElement;
    expect(subBadge).not.toBeNull();
    subBadge.click();
    await el.updateComplete;

    (el.shadowRoot!.querySelector('.schedule-cancel-link') as HTMLButtonElement).click();
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_climate_living' },
    });

    // Dialog also shows active banner with Cancel Timer button
    (el.shadowRoot!.querySelector('.schedule-sub-badge') as HTMLButtonElement).click();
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

  it('omits schedule helper selectors from getConfigForm(), exposes show_schedule and show_target_humidity, and returns getCardSize()', () => {
    const ctor = customElements.get('matte-climate-card') as any;
    const flatten = (items: any[]): any[] =>
      items.flatMap((item) => (Array.isArray(item.schema) ? flatten(item.schema) : [item]));
    const form = ctor.getConfigForm();
    const sections = form.schema.filter((s: any) => s.type === 'expandable').map((s: any) => s.title);
    expect(sections).toEqual(['Controls', 'Temperature Range & Colors', 'Appearance', 'Interactions']);
    const fields = flatten(form.schema);
    const byName = new Map(fields.map((f) => [f.name, f]));

    expect(byName.get('timer_entity')).toBeUndefined();
    expect(byName.get('mode_helper')).toBeUndefined();
    expect(byName.get('temp_helper')).toBeUndefined();
    expect(byName.get('fan_helper')).toBeUndefined();
    expect(byName.get('script_entity')).toBeUndefined();
    expect(byName.get('show_schedule')?.selector).toEqual({ boolean: {} });
    expect(byName.get('show_target_humidity')?.selector).toEqual({ boolean: {} });
    expect(form.computeLabel({ name: 'show_power' })).toBe('Show Header Power Toggle');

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
          expect.objectContaining({
            if: [
              {
                condition: 'template',
                value_template: "{{ states('climate.living') in ['unavailable', 'unknown'] }}",
              },
            ],
            then: [
              expect.objectContaining({
                action: 'persistent_notification.create',
              }),
            ],
            else: [
              { action: 'climate.set_hvac_mode', continue_on_error: true, target: { entity_id: 'climate.living' }, data: { hvac_mode: 'cool' } },
              { action: 'climate.set_temperature', continue_on_error: true, target: { entity_id: 'climate.living' }, data: { temperature: 22 } },
              { action: 'climate.set_fan_mode', continue_on_error: true, target: { entity_id: 'climate.living' }, data: { fan_mode: 'high' } },
            ],
          }),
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

  it('promotes mode_toggles out of pill rows into dedicated toggle buttons with IR toggle and off_option support', async () => {
    const hass = createMockHass({
      states: {
        'climate.sensibo': {
          entity_id: 'climate.sensibo',
          state: 'cool',
          attributes: {
            friendly_name: 'Sensibo AC',
            temperature: 22,
            fan_modes: ['auto', 'low', 'medium', 'high', 'strong'],
            fan_mode: 'auto',
            preset_modes: ['none', 'eco'],
            preset_mode: 'none',
          },
        },
      },
    });

    const el = await mountCard(
      'matte-climate-card',
      {
        type: 'custom:matte-climate-card',
        entity: 'climate.sensibo',
        mode_toggles: [
          {
            attribute: 'fan_mode',
            option: 'strong',
            name: 'Turbo',
            icon: 'mdi:rocket-launch',
          },
          {
            attribute: 'preset_mode',
            option: 'eco',
            off_option: 'none',
          },
        ],
      },
      hass,
    );

    // 'strong' is hidden from Fan row, 'eco' is hidden from Preset row
    const fanRowText = el.shadowRoot!.querySelector('[aria-label="Fan mode"]')?.textContent ?? '';
    expect(fanRowText).toContain('Auto');
    expect(fanRowText).not.toContain('Strong');
    const presetRowText =
      el.shadowRoot!.querySelector('[aria-label="Preset mode"]')?.textContent ?? '';
    expect(presetRowText).toContain('None');
    expect(presetRowText).not.toContain('Eco');

    // Dedicated Actions row renders Turbo and Eco buttons
    const toggleBtns = Array.from(
      el.shadowRoot!.querySelectorAll('.mode-toggle-btn'),
    ) as HTMLButtonElement[];
    expect(toggleBtns.map((b) => b.textContent?.trim())).toEqual(['Turbo', 'Eco']);
    expect((toggleBtns[0].querySelector('ha-icon') as any)?.icon).toBe('mdi:rocket-launch');
    expect(toggleBtns[0].getAttribute('aria-pressed')).toBe('false');

    // Tapping Turbo when inactive sets fan_mode: 'strong'
    toggleBtns[0].click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'climate',
      service: 'set_fan_mode',
      data: { fan_mode: 'strong' },
      target: { entity_id: 'climate.sensibo' },
    });

    // Simulate active states: tapping Turbo without off_option re-sends 'strong' (IR toggle);
    // tapping Eco with off_option: 'none' switches back to 'none'
    const activeEntity = {
      ...hass.states['climate.sensibo'],
      attributes: {
        ...hass.states['climate.sensibo'].attributes,
        fan_mode: 'strong',
        preset_mode: 'eco',
      },
    };
    el.hass = {
      ...hass,
      states: {
        ...hass.states,
        'climate.sensibo': activeEntity,
      },
    };
    await el.updateComplete;

    const updatedBtns = Array.from(
      el.shadowRoot!.querySelectorAll('.mode-toggle-btn'),
    ) as HTMLButtonElement[];
    expect(updatedBtns[0].getAttribute('aria-pressed')).toBe('true');
    expect(updatedBtns[1].getAttribute('aria-pressed')).toBe('true');

    hass.serviceCalls.length = 0;
    updatedBtns[0].click();
    updatedBtns[1].click();
    expect(hass.serviceCalls).toEqual([
      {
        domain: 'climate',
        service: 'set_fan_mode',
        data: { fan_mode: 'strong' },
        target: { entity_id: 'climate.sensibo' },
      },
      {
        domain: 'climate',
        service: 'set_preset_mode',
        data: { preset_mode: 'none' },
        target: { entity_id: 'climate.sensibo' },
      },
    ]);
  });

  it('filters fan speeds using fan_modes override and exposes live fan speeds & mode_toggles in matte-climate-card-editor', async () => {
    const hass = createMockHass({
      states: {
        'climate.sensibo': {
          entity_id: 'climate.sensibo',
          state: 'cool',
          attributes: {
            friendly_name: 'Sensibo AC',
            temperature: 22,
            fan_modes: ['auto', 'low', 'medium', 'high', 'strong'],
            fan_mode: 'auto',
            preset_modes: ['none', 'eco'],
          },
        },
      },
    });

    // fan_modes override limits displayed fan speeds
    const el = await mountCard(
      'matte-climate-card',
      {
        type: 'custom:matte-climate-card',
        entity: 'climate.sensibo',
        fan_modes: ['auto', 'high'],
      },
      hass,
    );
    const fanPills = Array.from(
      el.shadowRoot!.querySelectorAll('[aria-label="Fan mode"] .fan-pill'),
    ).map((b) => b.textContent?.trim());
    expect(fanPills).toEqual(['Auto', 'High']);

    // Custom visual editor shows live fan speeds override and promote chips
    const editor = (customElements.get('matte-climate-card') as any).getConfigElement() as any;
    editor.hass = hass;
    editor.setConfig({ type: 'custom:matte-climate-card', entity: 'climate.sensibo' });
    document.body.appendChild(editor);
    await editor.updateComplete;

    let lastConfig: any = null;
    editor.addEventListener('config-changed', (ev: CustomEvent) => {
      lastConfig = ev.detail.config;
    });

    (editor.shadowRoot!.querySelector('.accordion-header') as HTMLButtonElement).click();
    await editor.updateComplete;

    const fanOverrideChips = Array.from(
      editor.shadowRoot!.querySelectorAll('.fan-override-chip'),
    ) as HTMLButtonElement[];
    expect(fanOverrideChips.map((c) => c.textContent?.trim())).toEqual([
      'Auto',
      'Low',
      'Medium',
      'High',
      'Strong',
    ]);

    fanOverrideChips[0].click(); // Auto
    fanOverrideChips[3].click(); // High
    expect(lastConfig?.fan_modes).toEqual(['auto', 'high']);

    const promoteChips = Array.from(
      editor.shadowRoot!.querySelectorAll('.mode-promote-chip'),
    ) as HTMLButtonElement[];
    const strongChip = promoteChips.find((c) => c.textContent?.includes('Fan: Strong'));
    expect(strongChip).toBeDefined();
    strongChip!.click();
    expect(lastConfig?.mode_toggles).toEqual([{ attribute: 'fan_mode', option: 'strong' }]);

    await editor.updateComplete;
    const toggleForm = editor.shadowRoot!.querySelector('.toggle-ha-form') as any;
    expect(toggleForm).not.toBeNull();
    const flatToggleFields = toggleForm.schema.flatMap((s: any) =>
      Array.isArray(s?.schema) ? s.schema : [s],
    );
    expect(flatToggleFields.find((f: any) => f.name === 'icon')?.selector).toEqual({ icon: {} });
  });
});
