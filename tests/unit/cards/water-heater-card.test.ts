import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/water-heater-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-water-heater-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-water-heater-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-water-heater-card' })).toThrow(
      'Water heater entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders boiler temp, modes, 2x2 switches, and calls services', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: {
            friendly_name: 'Main Boiler',
            current_temperature: 48,
            temperature: 55,
            min_temp: 30,
            max_temp: 70,
            operation_list: ['off', 'eco', 'electric'],
          },
        },
        'switch.recirc': {
          entity_id: 'switch.recirc',
          state: 'on',
          attributes: { friendly_name: 'Recirculation' },
        },
      },
    });
    const el = await mountCard(
      'matte-water-heater-card',
      {
        type: 'custom:matte-water-heater-card',
        entity: 'water_heater.boiler',
        show_modes: true,
        switches: ['switch.recirc'],
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Main Boiler');

    // Toggle auxiliary switch tile
    (el.shadowRoot!.querySelector('.sw-tile') as HTMLElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'switch',
      service: 'toggle',
      data: {},
      target: { entity_id: 'switch.recirc' },
    });

    // Change slider temperature (debounced by 250ms)
    vi.useFakeTimers();
    try {
      const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
      slider.value = '58';
      slider.dispatchEvent(new Event('change', { bubbles: true }));
      slider.value = '60';
      slider.dispatchEvent(new Event('change', { bubbles: true }));

      expect(hass.serviceCalls.filter((c) => c.service === 'set_temperature')).toHaveLength(0);
      vi.advanceTimersByTime(249);
      expect(hass.serviceCalls.filter((c) => c.service === 'set_temperature')).toHaveLength(0);
      vi.advanceTimersByTime(1);

      const tempCalls = hass.serviceCalls.filter((c) => c.service === 'set_temperature');
      expect(tempCalls).toHaveLength(1);
      expect(tempCalls[0]).toEqual({
        domain: 'water_heater',
        service: 'set_temperature',
        data: { temperature: 60 },
        target: { entity_id: 'water_heater.boiler' },
      });
    } finally {
      vi.useRealTimers();
    }

    // Click eco mode
    const ecoBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('eco'),
    );
    ecoBtn?.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'water_heater',
      service: 'set_operation_mode',
      data: { operation_mode: 'eco' },
      target: { entity_id: 'water_heater.boiler' },
    });
  });

  it('omits timer_entity from getConfigForm() and returns getCardSize() = 4', async () => {
    const form = (customElements.get('matte-water-heater-card') as any).getConfigForm();
    const flatten = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flatten(it.schema) : [it]));
    const flat = flatten(form.schema);
    expect(flat.find((f) => f.name === 'timer_entity')).toBeUndefined();
    expect(flat.find((f) => f.name === 'show_schedule')).toBeDefined();
    expect(flat.find((f) => f.name === 'time_left_entity')).toBeDefined();
    expect(flat.find((f) => f.name === 'switches')?.selector?.entity?.domain).toEqual([
      'switch',
      'input_boolean',
    ]);
    const el = document.createElement('matte-water-heater-card') as any;
    el.setConfig({ type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler' });
    expect(el.getCardSize()).toBe(4);
  });

  it('supports input_boolean helpers in nested switches', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: { friendly_name: 'Main Boiler', current_temperature: 48, temperature: 55 },
        },
        'input_boolean.boost_mode': {
          entity_id: 'input_boolean.boost_mode',
          state: 'off',
          attributes: { friendly_name: 'Boost Mode' },
        },
      },
    });
    const el = await mountCard(
      'matte-water-heater-card',
      {
        type: 'custom:matte-water-heater-card',
        entity: 'water_heater.boiler',
        switches: ['input_boolean.boost_mode'],
      },
      hass,
    );
    const tile = el.shadowRoot!.querySelector('.sw-tile') as HTMLElement;
    expect(tile).not.toBeNull();
    expect(tile.textContent).toContain('Boost Mode');
    expect((tile.querySelector('ha-icon') as any)?.icon).toBe('mdi:toggle-switch-off-outline');
    tile.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'input_boolean',
      service: 'toggle',
      data: {},
      target: { entity_id: 'input_boolean.boost_mode' },
    });

    // When on without a custom icon, uses mdi:toggle-switch
    const onEl = await mountCard(
      'matte-water-heater-card',
      {
        type: 'custom:matte-water-heater-card',
        entity: 'water_heater.boiler',
        switches: ['switch.recirc', 'switch.custom'],
      },
      createMockHass({
        states: {
          'water_heater.boiler': {
            entity_id: 'water_heater.boiler',
            state: 'electric',
            attributes: { friendly_name: 'Main Boiler', current_temperature: 48, temperature: 55 },
          },
          'switch.recirc': {
            entity_id: 'switch.recirc',
            state: 'on',
            attributes: { friendly_name: 'Recirc' },
          },
          'switch.custom': {
            entity_id: 'switch.custom',
            state: 'off',
            attributes: { friendly_name: 'Custom', icon: 'mdi:water-pump' },
          },
        },
      }),
    );
    const icons = Array.from(onEl.shadowRoot!.querySelectorAll('.sw-tile ha-icon')).map(
      (i: any) => i.icon,
    );
    expect(icons).toEqual(['mdi:toggle-switch', 'mdi:water-pump']);
  });

  it('renders optional time_left_entity formatted as hours and minutes next to state', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: { friendly_name: 'Main Boiler', current_temperature: 45, temperature: 60 },
        },
        'sensor.boiler_time_left': {
          entity_id: 'sensor.boiler_time_left',
          state: '90',
          attributes: { unit_of_measurement: 'min' },
        },
      },
    });
    const el = await mountCard(
      'matte-water-heater-card',
      {
        type: 'custom:matte-water-heater-card',
        entity: 'water_heater.boiler',
        time_left_entity: 'sensor.boiler_time_left',
      },
      hass,
    );
    const subText = el.shadowRoot!.querySelector('.sub')?.textContent ?? '';
    expect(subText).toContain('1h 30m left');
    expect(subText).not.toContain('90m');
  });

  it('formats ISO 8601 timestamp time_left_entity as remaining duration (e.g. 1h 20m left)', async () => {
    const finishIso = new Date(Date.now() + 80 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: { friendly_name: 'Water Heater', current_temperature: 53, temperature: 75 },
        },
        'sensor.boiler_finish_time': {
          entity_id: 'sensor.boiler_finish_time',
          state: finishIso,
          attributes: { device_class: 'timestamp' },
        },
      },
    });
    const el = await mountCard(
      'matte-water-heater-card',
      {
        type: 'custom:matte-water-heater-card',
        entity: 'water_heater.boiler',
        time_left_entity: 'sensor.boiler_finish_time',
      },
      hass,
    );
    const subText = el.shadowRoot!.querySelector('.sub')?.textContent ?? '';
    expect(subText).toContain('1h 20m left');
    expect(subText).not.toContain(finishIso);
  });

  it('supports read-only and unavailable states', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.ro': {
          entity_id: 'water_heater.ro',
          state: 'eco',
          attributes: { friendly_name: 'Tank', current_temperature: 50, temperature: 55 },
        },
        'water_heater.dead': {
          entity_id: 'water_heater.dead',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead' },
        },
      },
    });
    const roEl = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.ro', read_only: true },
      hass,
    );
    expect(roEl.shadowRoot!.querySelector('.card')?.classList.contains('read-only')).toBe(true);

    const deadEl = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('uses single solid accent tint on active .icon-circle while preserving slider linear-gradient', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: {
            friendly_name: 'Main Boiler',
            current_temperature: 48,
            temperature: 55,
            min_temp: 30,
            max_temp: 70,
          },
        },
        'water_heater.off_boiler': {
          entity_id: 'water_heater.off_boiler',
          state: 'off',
          attributes: {
            friendly_name: 'Off Boiler',
            current_temperature: 30,
            temperature: 55,
          },
        },
      },
    });

    // Default accent ('amber' -> #F59E0B / rgb(245, 158, 11))
    const defaultEl = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler' },
      hass,
    );
    const defaultIconStyle =
      defaultEl.shadowRoot!.querySelector('.icon-circle')?.getAttribute('style') ?? '';
    expect(defaultIconStyle).toContain('rgba(245, 158, 11, 0.18)');
    expect(defaultIconStyle).toContain('#F59E0B');
    expect(defaultIconStyle).toContain('0 0 14px rgba(245, 158, 11, 0.35)');
    expect(defaultIconStyle).not.toContain('linear-gradient');

    const fillStyle =
      defaultEl.shadowRoot!.querySelector('.slider-fill')?.getAttribute('style') ?? '';
    expect(fillStyle).toContain('linear-gradient');

    // Custom accent ('cyan' -> #38BDF8 / rgb(56, 189, 248))
    const cyanEl = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler', accent: 'cyan' },
      hass,
    );
    const cyanIconStyle =
      cyanEl.shadowRoot!.querySelector('.icon-circle')?.getAttribute('style') ?? '';
    expect(cyanIconStyle).toContain('rgba(56, 189, 248, 0.18)');
    expect(cyanIconStyle).toContain('#38BDF8');
    expect(cyanIconStyle).not.toContain('linear-gradient');

    // Off state uses neutral icon tokens
    const offEl = await mountCard(
      'matte-water-heater-card',
      { type: 'custom:matte-water-heater-card', entity: 'water_heater.off_boiler', accent: 'cyan' },
      hass,
    );
    const offIconStyle =
      offEl.shadowRoot!.querySelector('.icon-circle')?.getAttribute('style') ?? '';
    expect(offIconStyle).toBe('');

    // Config form exposes standardized Controls section and accent in Appearance
    const form = (customElements.get('matte-water-heater-card') as any).getConfigForm();
    const sections = form.schema.filter((s: any) => s.type === 'expandable').map((s: any) => s.title);
    expect(sections).toEqual(['Controls', 'Temperature Range & Colors', 'Appearance', 'Interactions']);
    const appearance = form.schema.find((s: any) => s.title === 'Appearance');
    const flatten = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flatten(it.schema) : [it]));
    expect(flatten(appearance.schema).find((f) => f.name === 'accent')).toBeDefined();
  });
});
