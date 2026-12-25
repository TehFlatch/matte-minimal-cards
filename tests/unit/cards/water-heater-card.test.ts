import { describe, expect, it } from 'vitest';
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

    // Change slider temperature
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '60';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'water_heater',
      service: 'set_temperature',
      data: { temperature: 60 },
      target: { entity_id: 'water_heater.boiler' },
    });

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
    const el = document.createElement('matte-water-heater-card') as any;
    el.setConfig({ type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler' });
    expect(el.getCardSize()).toBe(4);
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
});
