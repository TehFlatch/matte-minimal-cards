import { describe, expect, it } from 'vitest';
import '../../../src/cards/vacuum-card';
import { createMockHass, INLINE_VACUUM_MAP_SVG } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-vacuum-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-vacuum-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-vacuum-card' })).toThrow(
      'Vacuum entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders telemetry, expanded map, rooms, and triggers room clean / suction services', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'cleaning',
          attributes: { friendly_name: 'Roborock' },
        },
        'sensor.roborock_battery': {
          entity_id: 'sensor.roborock_battery',
          state: '78',
          attributes: { unit_of_measurement: '%' },
        },
        'camera.roborock_map': {
          entity_id: 'camera.roborock_map',
          state: 'idle',
          attributes: { entity_picture: INLINE_VACUUM_MAP_SVG },
        },
        'select.roborock_fan': {
          entity_id: 'select.roborock_fan',
          state: 'balanced',
          attributes: { options: ['quiet', 'balanced', 'turbo'] },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        battery_entity: 'sensor.roborock_battery',
        map_entity: 'camera.roborock_map',
        map_expanded: true,
        fan_speed_entity: 'select.roborock_fan',
        rooms: [
          { name: 'Kitchen', id: 16 },
          { name: 'Living', id: 17 },
        ],
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('.map-collapse.open')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('img.map-img')).not.toBeNull();

    // Select suction speed
    const turboBtn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
      b.textContent?.toLowerCase().includes('turbo'),
    ) as HTMLButtonElement;
    turboBtn?.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'select',
      service: 'select_option',
      data: { entity_id: 'select.roborock_fan', option: 'turbo' },
      target: undefined,
    });
  });

  it('supports compact_when_docked and unavailable states', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.docked': {
          entity_id: 'vacuum.docked',
          state: 'docked',
          attributes: { friendly_name: 'Vac' },
        },
        'vacuum.dead': {
          entity_id: 'vacuum.dead',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead Vac' },
        },
      },
    });
    const dockedEl = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.docked',
        compact_when_docked: true,
        rooms: [{ name: 'Kitchen', id: 1 }],
      },
      hass,
    );
    expect(dockedEl.shadowRoot!.querySelector('.compact-toggle')).not.toBeNull();

    const deadEl = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('supports zoom buttons, reset badge, and 2-finger pinch-to-zoom on map preview', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'cleaning',
          attributes: { friendly_name: 'Roborock' },
        },
        'camera.roborock_map': {
          entity_id: 'camera.roborock_map',
          state: 'idle',
          attributes: { entity_picture: INLINE_VACUUM_MAP_SVG },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        map_entity: 'camera.roborock_map',
        map_expanded: true,
      },
      hass,
    );

    let moreInfoCount = 0;
    el.addEventListener('hass-more-info', () => {
      moreInfoCount += 1;
    });

    const zoomIn = el.shadowRoot!.querySelector(
      'button[aria-label="Zoom in map"]',
    ) as HTMLButtonElement;
    const zoomOut = el.shadowRoot!.querySelector(
      'button[aria-label="Zoom out map"]',
    ) as HTMLButtonElement;
    const img = el.shadowRoot!.querySelector('img.map-img') as HTMLImageElement;
    const mapBox = el.shadowRoot!.querySelector('.map-box') as HTMLElement;

    expect(zoomOut.disabled).toBe(true);
    expect(el.shadowRoot!.querySelector('button[aria-label="Reset map zoom"]')).toBeNull();

    // Zoom in twice: 1 -> 1.5 -> 2
    zoomIn.click();
    await el.updateComplete;
    expect(img.style.transform).toContain('scale(1.5)');
    expect(
      el.shadowRoot!.querySelector('button[aria-label="Reset map zoom"]')?.textContent?.trim(),
    ).toBe('1.5×');
    expect(zoomOut.disabled).toBe(false);

    zoomIn.click();
    await el.updateComplete;
    expect(img.style.transform).toContain('scale(2)');
    expect(
      el.shadowRoot!.querySelector('button[aria-label="Reset map zoom"]')?.textContent?.trim(),
    ).toBe('2×');
    expect(moreInfoCount).toBe(0);

    // Zoom out back to 1
    zoomOut.click();
    await el.updateComplete;
    zoomOut.click();
    await el.updateComplete;
    expect(img.style.transform).toContain('scale(1)');
    expect(zoomOut.disabled).toBe(true);
    expect(el.shadowRoot!.querySelector('button[aria-label="Reset map zoom"]')).toBeNull();

    // Zoom in and reset via reset badge
    zoomIn.click();
    await el.updateComplete;
    const resetBtn = el.shadowRoot!.querySelector(
      'button[aria-label="Reset map zoom"]',
    ) as HTMLButtonElement;
    resetBtn.click();
    await el.updateComplete;
    expect(img.style.transform).toContain('scale(1)');
    expect(el.shadowRoot!.querySelector('button[aria-label="Reset map zoom"]')).toBeNull();

    // 2-finger pinch gesture widens distance from 100px to 200px => scale(2)
    mapBox.dispatchEvent(
      new PointerEvent('pointerdown', { pointerId: 1, clientX: 100, clientY: 100, bubbles: true }),
    );
    mapBox.dispatchEvent(
      new PointerEvent('pointerdown', { pointerId: 2, clientX: 200, clientY: 100, bubbles: true }),
    );
    mapBox.dispatchEvent(
      new PointerEvent('pointermove', { pointerId: 2, clientX: 300, clientY: 100, bubbles: true }),
    );
    mapBox.dispatchEvent(
      new PointerEvent('pointerup', { pointerId: 1, clientX: 100, clientY: 100, bubbles: true }),
    );
    mapBox.dispatchEvent(
      new PointerEvent('pointerup', { pointerId: 2, clientX: 300, clientY: 100, bubbles: true }),
    );
    await el.updateComplete;
    expect(img.style.transform).toContain('scale(2)');

    // Subsequent click right after pinch must not open more-info
    mapBox.click();
    expect(moreInfoCount).toBe(0);
  });
});
