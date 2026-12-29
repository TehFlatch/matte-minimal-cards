import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/cover-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-cover-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-cover-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-cover-card' })).toThrow('Cover entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders position and tilt sliders and calls cover services', async () => {
    const hass = createMockHass({
      states: {
        'cover.blinds': {
          entity_id: 'cover.blinds',
          state: 'open',
          attributes: {
            friendly_name: 'Living Blinds',
            current_position: 60,
            current_tilt_position: 40,
            supported_features: 1 | 2 | 4 | 8 | 128,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.blinds', show_position: true, show_tilt: true },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living Blinds');

    const sliders = el.shadowRoot!.querySelectorAll('input[type="range"]');
    expect(sliders.length).toBe(2);

    (sliders[0] as HTMLInputElement).value = '25';
    sliders[0].dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'set_cover_position',
      data: { position: 25 },
      target: { entity_id: 'cover.blinds' },
    });

    (sliders[1] as HTMLInputElement).value = '80';
    sliders[1].dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'set_cover_tilt_position',
      data: { tilt_position: 80 },
      target: { entity_id: 'cover.blinds' },
    });

    // Speed pills stay hidden when supported_speeds is absent
    expect(el.shadowRoot!.querySelector('[aria-label="Cover speed"]')).toBeNull();
  });

  it('renders speed pills when supported_speeds is present, sends speed only on open/close/set_position, and guards stale selection', async () => {
    const hass = createMockHass({
      states: {
        'cover.motor': {
          entity_id: 'cover.motor',
          state: 'open',
          attributes: {
            friendly_name: 'Motor Shades',
            current_position: 50,
            current_tilt_position: 20,
            supported_features: 1 | 2 | 4 | 8 | 128,
            supported_speeds: ['slow', 'fast'],
          },
        },
      },
    });
    const el = await mountCard(
      'matte-cover-card',
      {
        type: 'custom:matte-cover-card',
        entity: 'cover.motor',
        show_position: true,
        show_tilt: true,
      },
      hass,
    );

    const pills = Array.from(el.shadowRoot!.querySelectorAll('.speed-pill')) as HTMLButtonElement[];
    expect(pills.map((p) => p.textContent?.trim())).toEqual(['slow', 'fast']);

    // Select 'fast'
    pills[1].click();
    await el.updateComplete;
    expect(pills[1].getAttribute('aria-pressed')).toBe('true');

    // Open -> includes speed
    (el.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'open_cover',
      data: { speed: 'fast' },
      target: { entity_id: 'cover.motor' },
    });

    // Close -> includes speed
    (el.shadowRoot!.querySelector('button[aria-label="Close"]') as HTMLButtonElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'close_cover',
      data: { speed: 'fast' },
      target: { entity_id: 'cover.motor' },
    });

    // set_cover_position -> includes speed
    const sliders = el.shadowRoot!.querySelectorAll('input[type="range"]');
    (sliders[0] as HTMLInputElement).value = '40';
    sliders[0].dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'set_cover_position',
      data: { position: 40, speed: 'fast' },
      target: { entity_id: 'cover.motor' },
    });

    // Stop -> MUST NOT include speed
    (el.shadowRoot!.querySelector('button[aria-label="Stop"]') as HTMLButtonElement).click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'stop_cover',
      data: {},
      target: { entity_id: 'cover.motor' },
    });

    // set_cover_tilt_position -> MUST NOT include speed
    (sliders[1] as HTMLInputElement).value = '70';
    sliders[1].dispatchEvent(new Event('change', { bubbles: true }));
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'set_cover_tilt_position',
      data: { tilt_position: 70 },
      target: { entity_id: 'cover.motor' },
    });

    // Stale _selectedSpeed when supported_speeds changes -> omitted from payload
    const updatedHass = createMockHass({
      states: {
        'cover.motor': {
          entity_id: 'cover.motor',
          state: 'open',
          attributes: {
            friendly_name: 'Motor Shades',
            current_position: 50,
            supported_features: 1 | 2 | 4 | 8,
            supported_speeds: ['quiet', 'turbo'],
          },
        },
      },
    });
    el.hass = updatedHass;
    await el.updateComplete;
    (el.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement).click();
    expect(updatedHass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'open_cover',
      data: {},
      target: { entity_id: 'cover.motor' },
    });

    // Clicking selected pill deselects it
    const quietPill = el.shadowRoot!.querySelector('.speed-pill') as HTMLButtonElement;
    quietPill.click();
    await el.updateComplete;
    expect(quietPill.getAttribute('aria-pressed')).toBe('true');
    quietPill.click();
    await el.updateComplete;
    expect(quietPill.getAttribute('aria-pressed')).toBe('false');

    // show_speed: false hides speed selector
    const hiddenEl = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.motor', show_speed: false },
      updatedHass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('[aria-label="Cover speed"]')).toBeNull();
  });

  it('omits timer_entity from getConfigForm(), exposes show_speed and show_schedule, supports HA backend timer start, and returns getCardSize() = 3', async () => {
    const form = (customElements.get('matte-cover-card') as any).getConfigForm();
    const flatten = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flatten(it.schema) : [it]));
    const flat = flatten(form.schema);
    expect(flat.find((f) => f.name === 'timer_entity')).toBeUndefined();
    expect(flat.find((f) => f.name === 'show_schedule')).toBeDefined();
    expect(flat.find((f) => f.name === 'show_speed')).toBeDefined();

    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_cover_motor' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({});
    const hass = createMockHass({
      states: {
        'cover.motor': { entity_id: 'cover.motor', state: 'open', attributes: {} },
      },
      callWS,
      callApi,
      user: { is_admin: true },
    });
    const el = await mountCard(
      'matte-cover-card',
      {
        type: 'custom:matte-cover-card',
        entity: 'cover.motor',
        show_schedule: true,
      },
      hass,
    );
    expect((el as any).getCardSize()).toBe(3);

    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 8; i++) await Promise.resolve();
    await el.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '00:30:00' },
      target: { entity_id: 'timer.matte_schedule_cover_motor' },
    });
  });

  it('marks unavailable state', async () => {
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.dead' },
      createMockHass({
        states: {
          'cover.dead': { entity_id: 'cover.dead', state: 'unavailable', attributes: {} },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('clears _selectedSpeed when show_speed becomes false, entity changes, or a speed is temporarily removed', async () => {
    const makeHass = (speedsOne: string[], speedsTwo: string[] = ['slow', 'fast']) =>
      createMockHass({
        states: {
          'cover.one': {
            entity_id: 'cover.one',
            state: 'open',
            attributes: {
              friendly_name: 'Cover One',
              current_position: 50,
              supported_features: 1 | 2 | 4 | 8,
              supported_speeds: speedsOne,
            },
          },
          'cover.two': {
            entity_id: 'cover.two',
            state: 'open',
            attributes: {
              friendly_name: 'Cover Two',
              current_position: 50,
              supported_features: 1 | 2 | 4 | 8,
              supported_speeds: speedsTwo,
            },
          },
        },
      });

    // 1. show_speed: false via setConfig omits speed on open/close/set_cover_position
    const hass1 = makeHass(['slow', 'fast']);
    const el1 = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.one', show_position: true },
      hass1,
    );
    const fastBtn1 = Array.from(el1.shadowRoot!.querySelectorAll('.speed-pill')).find(
      (b) => b.textContent?.trim() === 'fast',
    ) as HTMLButtonElement;
    fastBtn1.click();
    await el1.updateComplete;

    (el1 as any).setConfig({
      type: 'custom:matte-cover-card',
      entity: 'cover.one',
      show_position: true,
      show_speed: false,
    });
    await el1.updateComplete;

    (el1.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement).click();
    (el1.shadowRoot!.querySelector('button[aria-label="Close"]') as HTMLButtonElement).click();
    const posSlider = el1.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    posSlider.value = '75';
    posSlider.dispatchEvent(new Event('change', { bubbles: true }));

    expect(hass1.serviceCalls).toEqual([
      { domain: 'cover', service: 'open_cover', data: {}, target: { entity_id: 'cover.one' } },
      { domain: 'cover', service: 'close_cover', data: {}, target: { entity_id: 'cover.one' } },
      {
        domain: 'cover',
        service: 'set_cover_position',
        data: { position: 75 },
        target: { entity_id: 'cover.one' },
      },
    ]);

    // 2. Switching entity via setConfig does not leak _selectedSpeed to cover.two
    const hass2 = makeHass(['slow', 'fast']);
    const el2 = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.one' },
      hass2,
    );
    (
      Array.from(el2.shadowRoot!.querySelectorAll('.speed-pill')).find(
        (b) => b.textContent?.trim() === 'fast',
      ) as HTMLButtonElement
    ).click();
    await el2.updateComplete;

    (el2 as any).setConfig({ type: 'custom:matte-cover-card', entity: 'cover.two' });
    await el2.updateComplete;
    (el2.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement).click();
    expect(hass2.serviceCalls).toEqual([
      { domain: 'cover', service: 'open_cover', data: {}, target: { entity_id: 'cover.two' } },
    ]);

    // 3. Temporarily removing 'fast' clears _selectedSpeed so reverting does not re-select it
    const hass3 = makeHass(['slow', 'fast']);
    const el3 = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.one' },
      hass3,
    );
    (
      Array.from(el3.shadowRoot!.querySelectorAll('.speed-pill')).find(
        (b) => b.textContent?.trim() === 'fast',
      ) as HTMLButtonElement
    ).click();
    await el3.updateComplete;

    el3.hass = makeHass(['slow', 'medium']);
    await el3.updateComplete;

    const revertedHass = makeHass(['slow', 'fast']);
    el3.hass = revertedHass;
    await el3.updateComplete;

    const restoredFast = Array.from(el3.shadowRoot!.querySelectorAll('.speed-pill')).find(
      (b) => b.textContent?.trim() === 'fast',
    ) as HTMLButtonElement;
    expect(restoredFast.getAttribute('aria-pressed')).toBe('false');
    (el3.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement).click();
    expect(revertedHass.serviceCalls).toEqual([
      { domain: 'cover', service: 'open_cover', data: {}, target: { entity_id: 'cover.one' } },
    ]);
  });
});
