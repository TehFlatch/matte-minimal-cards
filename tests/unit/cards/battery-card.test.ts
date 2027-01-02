import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/battery-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-battery-card', () => {
  it('auto-discovers battery sensors, sorts offline first then ascending, excludes entities, and collapses healthy', async () => {
    const hass = createMockHass({
      states: {
        'sensor.door_bat': {
          entity_id: 'sensor.door_bat',
          state: '12',
          attributes: { device_class: 'battery', friendly_name: 'Front Door Sensor' },
        },
        'sensor.hall_bat': {
          entity_id: 'sensor.hall_bat',
          state: '28',
          attributes: { device_class: 'battery', friendly_name: 'Hall Motion' },
        },
        'sensor.dead_bat': {
          entity_id: 'sensor.dead_bat',
          state: 'unavailable',
          attributes: { device_class: 'battery', friendly_name: 'Garage Sensor' },
        },
        'sensor.desk_bat': {
          entity_id: 'sensor.desk_bat',
          state: '92',
          attributes: { device_class: 'battery', friendly_name: 'Desk Remote' },
        },
        'sensor.skip_bat': {
          entity_id: 'sensor.skip_bat',
          state: '10',
          attributes: { device_class: 'battery', friendly_name: 'Ignored Sensor' },
        },
        'sensor.temp': {
          entity_id: 'sensor.temp',
          state: '21',
          attributes: { device_class: 'temperature', friendly_name: 'Living Temp' },
        },
      },
    });

    const el = await mountCard(
      'matte-battery-card',
      {
        type: 'custom:matte-battery-card',
        title: 'Batteries',
        warning_threshold: 35,
        critical_threshold: 15,
        collapse_healthy: true,
        exclude_entities: ['sensor.skip_bat'],
      },
      hass,
    );

    let rows = el.shadowRoot!.querySelectorAll('.bat-row');
    expect(rows.length).toBe(3); // dead, 12%, 28% (healthy collapsed, skip excluded)
    expect(rows[0].textContent).toContain('Garage Sensor');
    expect(rows[0].textContent).toContain('Offline');
    expect(rows[1].textContent).toContain('Front Door Sensor');
    expect(rows[2].textContent).toContain('Hall Motion');
    expect(el.shadowRoot!.querySelector('.right-badge')?.textContent?.trim()).toBe('3 low');

    // Expand healthy devices
    const toggleBtn = el.shadowRoot!.querySelector('.bat-toggle') as HTMLButtonElement;
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(toggleBtn.textContent?.trim()).toBe('Show 1 healthy device');
    toggleBtn.click();
    await el.updateComplete;
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    rows = el.shadowRoot!.querySelectorAll('.bat-row');
    expect(rows.length).toBe(4);
    expect(rows[3].textContent).toContain('Desk Remote');

    // Clicking a row fires hass-more-info
    const spy = vi.fn();
    el.addEventListener('hass-more-info', spy);
    (rows[1] as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalledTimes(1);
    expect((spy.mock.calls[0][0] as CustomEvent).detail).toEqual({ entityId: 'sensor.door_bat' });
  });
});
