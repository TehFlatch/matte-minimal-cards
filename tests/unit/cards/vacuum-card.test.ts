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
      data: { option: 'turbo' },
      target: { entity_id: 'select.roborock_fan' },
    });
    expect((el as any).getCardSize()).toBe(4);
  });

  it('uses native vacuum.clean_area with cleaning_area_id and separate target when supported and rooms have area_id', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 16384 },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        rooms: [
          { name: 'Kitchen', id: 16, area_id: 'kitchen' },
          { name: 'Living', id: 17, area_id: 'living_room' },
        ],
      },
      hass,
    );

    const clickPill = (label: string) => {
      const btn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes(label),
      ) as HTMLButtonElement;
      expect(btn).toBeTruthy();
      btn.click();
    };

    clickPill('Kitchen');
    await el.updateComplete;
    clickPill('Living');
    await el.updateComplete;
    clickPill('Clean (2)');

    const call = hass.serviceCalls.at(-1)!;
    expect(call).toEqual({
      domain: 'vacuum',
      service: 'clean_area',
      data: { cleaning_area_id: ['kitchen', 'living_room'] },
      target: { entity_id: 'vacuum.roborock' },
    });
    expect(call.data).not.toHaveProperty('area_id');
    expect(call.data).not.toHaveProperty('entity_id');
  });

  it('honors explicit vacuum.clean_area using room id slugs when area_id is omitted', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 0 },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        clean_rooms_service: 'vacuum.clean_area',
        rooms: [
          { name: 'Kitchen', id: 'kitchen' },
          { name: 'Hall', id: 4, area_id: 'hallway' },
        ],
      },
      hass,
    );

    const clickPill = (label: string) => {
      const btn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes(label),
      ) as HTMLButtonElement;
      btn.click();
    };

    clickPill('Kitchen');
    await el.updateComplete;
    clickPill('Hall');
    await el.updateComplete;
    clickPill('Clean (2)');

    const call = hass.serviceCalls.at(-1)!;
    expect(call).toEqual({
      domain: 'vacuum',
      service: 'clean_area',
      data: { cleaning_area_id: ['kitchen', 'hallway'] },
      target: { entity_id: 'vacuum.roborock' },
    });
    expect(call.data).not.toHaveProperty('area_id');
  });

  it('does not call vacuum.clean_area when explicit clean_rooms_service has only whitespace room ids', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 16384 },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        clean_rooms_service: 'vacuum.clean_area',
        rooms: [{ name: 'Kitchen', id: '   ', area_id: '   ' }],
      },
      hass,
    );

    const clickPill = (label: string) => {
      const btn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes(label),
      ) as HTMLButtonElement;
      expect(btn).toBeTruthy();
      btn.click();
    };

    clickPill('Kitchen');
    await el.updateComplete;
    clickPill('Clean (1)');
    await el.updateComplete;

    expect(hass.serviceCalls).toEqual([]);
  });

  it('falls back to vacuum.send_command with target when CLEAN_AREA is absent or any selected room lacks area_id', async () => {
    // Case 1: CLEAN_AREA absent even though rooms have area_id
    const hassNoFeature = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 8192 },
        },
      },
    });
    const elNoFeature = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        rooms: [{ name: 'Kitchen', id: 16, area_id: 'kitchen' }],
      },
      hassNoFeature,
    );
    const kBtn1 = Array.from(elNoFeature.shadowRoot!.querySelectorAll('.pill')).find((b) =>
      b.textContent?.includes('Kitchen'),
    ) as HTMLButtonElement;
    kBtn1.click();
    await elNoFeature.updateComplete;
    (
      Array.from(elNoFeature.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes('Clean (1)'),
      ) as HTMLButtonElement
    ).click();
    expect(hassNoFeature.serviceCalls.at(-1)).toEqual({
      domain: 'vacuum',
      service: 'send_command',
      data: { command: 'app_segment_clean', params: [16] },
      target: { entity_id: 'vacuum.roborock' },
    });

    // Case 2: CLEAN_AREA supported, but one selected room lacks area_id
    const hassPartial = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 16384 },
        },
      },
    });
    const elPartial = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        rooms: [
          { name: 'Kitchen', id: 16, area_id: 'kitchen' },
          { name: 'Office', id: 18 },
        ],
      },
      hassPartial,
    );
    const clickPartial = (label: string) => {
      const btn = Array.from(elPartial.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes(label),
      ) as HTMLButtonElement;
      btn.click();
    };
    clickPartial('Kitchen');
    await elPartial.updateComplete;
    clickPartial('Office');
    await elPartial.updateComplete;
    clickPartial('Clean (2)');
    expect(hassPartial.serviceCalls.at(-1)).toEqual({
      domain: 'vacuum',
      service: 'send_command',
      data: { command: 'app_segment_clean', params: [16, 18] },
      target: { entity_id: 'vacuum.roborock' },
    });
  });

  it('honors explicit vacuum.send_command even when CLEAN_AREA is supported and rooms have area_id', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 16384 },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        clean_rooms_service: 'vacuum.send_command',
        clean_rooms_command: 'custom_segment_clean',
        rooms: [{ name: 'Kitchen', id: 16, area_id: 'kitchen' }],
      },
      hass,
    );
    const kBtn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
      b.textContent?.includes('Kitchen'),
    ) as HTMLButtonElement;
    kBtn.click();
    await el.updateComplete;
    (
      Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes('Clean (1)'),
      ) as HTMLButtonElement
    ).click();
    expect(hass.serviceCalls.at(-1)).toEqual({
      domain: 'vacuum',
      service: 'send_command',
      data: { command: 'custom_segment_clean', params: [16] },
      target: { entity_id: 'vacuum.roborock' },
    });
  });

  it('calls custom script.<slug> without a target argument', async () => {
    const hass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'docked',
          attributes: { friendly_name: 'Roborock', supported_features: 16384 },
        },
      },
    });
    const el = await mountCard(
      'matte-vacuum-card',
      {
        type: 'custom:matte-vacuum-card',
        entity: 'vacuum.roborock',
        clean_rooms_service: 'script.clean_rooms_custom',
        rooms: [{ name: 'Kitchen', id: 16, area_id: 'kitchen' }],
      },
      hass,
    );
    const kBtn = Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
      b.textContent?.includes('Kitchen'),
    ) as HTMLButtonElement;
    kBtn.click();
    await el.updateComplete;
    (
      Array.from(el.shadowRoot!.querySelectorAll('.pill')).find((b) =>
        b.textContent?.includes('Clean (1)'),
      ) as HTMLButtonElement
    ).click();
    expect(hass.serviceCalls.at(-1)).toEqual({
      domain: 'script',
      service: 'clean_rooms_custom',
      data: { segments: [16], rooms: [16] },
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

  it('uses solid non-glowing accent for Start, and glowing Pause or Stop when cleaning', async () => {
    // Docked -> solid accent Start, no glow
    const dockedEl = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.roborock', accent: 'cyan' },
      createMockHass({
        states: {
          'vacuum.roborock': {
            entity_id: 'vacuum.roborock',
            state: 'docked',
            attributes: { friendly_name: 'Roborock', supported_features: 8192 | 4 | 8 },
          },
        },
      }),
    );
    const startBtn = dockedEl.shadowRoot!.querySelector('.actions .action-btn') as HTMLButtonElement;
    expect(startBtn.textContent?.trim()).toBe('Start');
    const startStyle = startBtn.getAttribute('style') ?? '';
    expect(startStyle).toContain('box-shadow:none');
    expect(startStyle).toContain('background:#38BDF8');

    // Cleaning with PAUSE supported -> glowing Pause
    const pauseHass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'cleaning',
          attributes: { friendly_name: 'Roborock', supported_features: 8192 | 4 | 8 },
        },
      },
    });
    const pauseEl = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.roborock', accent: 'cyan' },
      pauseHass,
    );
    const pauseBtn = pauseEl.shadowRoot!.querySelector('.actions .action-btn') as HTMLButtonElement;
    expect(pauseBtn.textContent?.trim()).toBe('Pause');
    expect(pauseBtn.getAttribute('style') ?? '').toContain('box-shadow:0 0 12px');

    // Cleaning without PAUSE (only STOP supported) -> primary becomes glowing Stop, no duplicate Stop
    const stopHass = createMockHass({
      states: {
        'vacuum.roborock': {
          entity_id: 'vacuum.roborock',
          state: 'cleaning',
          attributes: { friendly_name: 'Roborock', supported_features: 8192 | 8 },
        },
      },
    });
    const stopEl = await mountCard(
      'matte-vacuum-card',
      { type: 'custom:matte-vacuum-card', entity: 'vacuum.roborock', accent: 'cyan' },
      stopHass,
    );
    const actionBtns = Array.from(stopEl.shadowRoot!.querySelectorAll('.actions .action-btn'));
    const stopBtns = actionBtns.filter((b) => b.textContent?.trim() === 'Stop');
    expect(stopBtns).toHaveLength(1);
    expect(stopBtns[0].getAttribute('style') ?? '').toContain('box-shadow:0 0 12px');
    (stopBtns[0] as HTMLButtonElement).click();
    expect(stopHass.serviceCalls.at(-1)).toEqual({
      domain: 'vacuum',
      service: 'stop',
      data: {},
      target: { entity_id: 'vacuum.roborock' },
    });
  });

  it('exposes MatteVacuumCardEditor with visual Rooms add, edit, reorder, area auto-fill, and remove', async () => {
    const ctor = customElements.get('matte-vacuum-card') as any;
    const editor = ctor.getConfigElement() as any;
    expect(editor.tagName.toLowerCase()).toBe('matte-vacuum-card-editor');

    const emitted: any[] = [];
    editor.addEventListener('config-changed', (ev: CustomEvent) => {
      emitted.push(ev.detail?.config);
    });
    editor.setConfig({ type: 'custom:matte-vacuum-card', entity: 'vacuum.roborock' });
    editor.hass = createMockHass({
      areas: {
        kitchen: { area_id: 'kitchen', name: 'Kitchen', icon: 'mdi:silverware-fork-knife' },
      },
    });
    document.body.appendChild(editor);
    await editor.updateComplete;

    // Expand Rooms accordion
    (editor.shadowRoot!.querySelector('.accordion-header') as HTMLButtonElement).click();
    await editor.updateComplete;
    expect(editor.shadowRoot!.querySelector('.rooms-section')).not.toBeNull();

    // Add a pending room and populate via area_id only -> auto-fills name, icon, and defaults id to area_id
    (editor.shadowRoot!.querySelector('.add-btn') as HTMLButtonElement).click();
    await editor.updateComplete;
    const pendingForm = editor.shadowRoot!.querySelector('.room-form') as HTMLElement;
    pendingForm.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { area_id: 'kitchen', name: '', id: '', icon: '' } },
        bubbles: true,
        composed: true,
      }),
    );
    await editor.updateComplete;
    expect(emitted.at(-1)?.rooms).toEqual([
      {
        name: 'Kitchen',
        id: 'kitchen',
        area_id: 'kitchen',
        icon: 'mdi:silverware-fork-knife',
      },
    ]);

    // Add a second room with numeric segment ID string -> coerced to number
    (editor.shadowRoot!.querySelector('.add-btn') as HTMLButtonElement).click();
    await editor.updateComplete;
    const forms = editor.shadowRoot!.querySelectorAll('.room-form');
    forms[1].dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { name: 'Hallway', id: '16', area_id: '', icon: '' } },
        bubbles: true,
        composed: true,
      }),
    );
    await editor.updateComplete;
    expect(emitted.at(-1)?.rooms).toHaveLength(2);
    expect(emitted.at(-1)?.rooms[1]).toEqual({ name: 'Hallway', id: 16 });

    // Move second room up
    const moveUpBtns = editor.shadowRoot!.querySelectorAll('button[aria-label="Move room up"]');
    (moveUpBtns[1] as HTMLButtonElement).click();
    await editor.updateComplete;
    expect(emitted.at(-1)?.rooms.map((r: any) => r.name)).toEqual(['Hallway', 'Kitchen']);

    // Remove first room
    const removeBtns = editor.shadowRoot!.querySelectorAll('button[aria-label="Remove room"]');
    (removeBtns[0] as HTMLButtonElement).click();
    await editor.updateComplete;
    expect(emitted.at(-1)?.rooms.map((r: any) => r.name)).toEqual(['Kitchen']);
  });
});
