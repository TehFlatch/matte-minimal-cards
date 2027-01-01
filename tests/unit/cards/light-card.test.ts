import { describe, expect, it, vi } from 'vitest';
import '../../../src/cards/light-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-light-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-light-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-light-card' })).toThrow('Light entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders brightness slider and RGB color swatches, toggles on/off, and sets brightness', async () => {
    const hass = createMockHass({
      states: {
        'light.living': {
          entity_id: 'light.living',
          state: 'on',
          attributes: {
            friendly_name: 'Living Light',
            brightness: 128,
            rgb_color: [245, 158, 11],
            supported_color_modes: ['rgb', 'color_temp'],
            color_mode: 'rgb',
          },
        },
      },
    });
    const el = await mountCard(
      'matte-light-card',
      {
        type: 'custom:matte-light-card',
        entity: 'light.living',
        dimmable: true,
        color_support: true,
        color_temp: true,
      },
      hass,
    );
    expect(el.shadowRoot!.querySelector('input[type="range"]')).not.toBeNull();

    // Header click without tap_action defaults to toggle
    const header = el.shadowRoot!.querySelector('.header') as HTMLElement;
    header.click();
    expect(hass.serviceCalls.filter((c) => c.domain === 'light' && c.service === 'toggle')).toHaveLength(1);

    // Toggle via top-right power button (calls light.toggle)
    const powerBtn = el.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    expect(powerBtn).not.toBeNull();
    expect(powerBtn.getAttribute('aria-pressed')).toBe('true');
    powerBtn.click();
    expect(hass.serviceCalls.some((c) => c.domain === 'light' && c.service === 'toggle')).toBe(true);

    // Brightness slider change
    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '80';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'light' && c.service === 'turn_on' && c.data?.brightness_pct === 80,
      ),
    ).toBe(true);
  });

  it('supports optimistic toggle rollback, show_power: false, presets, and pinned select scenes', async () => {
    let rejectToggle!: (err: Error) => void;
    const hass = createMockHass({
      states: {
        'light.strip': {
          entity_id: 'light.strip',
          state: 'on',
          attributes: {
            friendly_name: 'Desk Strip',
            brightness: 200,
            rgb_color: [245, 158, 11],
            supported_color_modes: ['rgb', 'color_temp'],
            color_mode: 'rgb',
          },
        },
        'select.govee_scene': {
          entity_id: 'select.govee_scene',
          state: 'Sunset',
          attributes: {
            options: ['Sunset', 'Aurora', 'Ocean', 'Rainbow'],
          },
        },
        'scene.relax': {
          entity_id: 'scene.relax',
          state: 'scening',
          attributes: { friendly_name: 'Relax' },
        },
      },
    });
    const origCallService = hass.callService;
    hass.callService = (domain, service, data, target) => {
      if (domain === 'light' && service === 'toggle') {
        return new Promise<void>((_, reject) => {
          rejectToggle = reject;
        });
      }
      return origCallService(domain, service, data, target);
    };

    const el = await mountCard(
      'matte-light-card',
      {
        type: 'custom:matte-light-card',
        entity: 'light.strip',
        scene_entity: 'select.govee_scene',
        pinned_scenes: ['Sunset', 'Aurora'],
        presets: [
          { name: 'Cozy', color_temp_kelvin: 2700, brightness_pct: 35 },
          { name: 'Movie', rgb_color: [96, 165, 250], brightness_pct: 20 },
          'scene.relax',
        ],
      },
      hass,
    );

    // Only pinned scenes render (not Ocean or Rainbow)
    const presetText = el.shadowRoot!.querySelector('.presets-row')?.textContent ?? '';
    expect(presetText).toContain('Sunset');
    expect(presetText).toContain('Aurora');
    expect(presetText).not.toContain('Ocean');
    expect(presetText).not.toContain('Rainbow');

    // Click pinned scene option -> select.select_option
    const auroraBtn = Array.from(el.shadowRoot!.querySelectorAll('.preset-pill')).find((b) =>
      b.textContent?.includes('Aurora'),
    ) as HTMLButtonElement;
    auroraBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'select',
      service: 'select_option',
      data: { option: 'Aurora' },
      target: { entity_id: 'select.govee_scene' },
    });

    // Click custom mood preset -> light.turn_on with kelvin + brightness_pct
    const cozyBtn = Array.from(el.shadowRoot!.querySelectorAll('.preset-pill')).find((b) =>
      b.textContent?.includes('Cozy'),
    ) as HTMLButtonElement;
    cozyBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'light',
      service: 'turn_on',
      data: { color_temp_kelvin: 2700, brightness_pct: 35 },
      target: { entity_id: 'light.strip' },
    });

    // Click HA scene preset -> scene.turn_on
    const relaxBtn = Array.from(el.shadowRoot!.querySelectorAll('.preset-pill')).find((b) =>
      b.textContent?.includes('Relax'),
    ) as HTMLButtonElement;
    relaxBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'scene',
      service: 'turn_on',
      data: {},
      target: { entity_id: 'scene.relax' },
    });

    // Optimistic toggle flips immediately and rolls back on failure
    const powerBtn = el.shadowRoot!.querySelector('.power-btn') as HTMLButtonElement;
    powerBtn.click();
    await el.updateComplete;
    expect(powerBtn.getAttribute('aria-pressed')).toBe('false');
    rejectToggle(new Error('failed'));
    await Promise.resolve();
    await Promise.resolve();
    await el.updateComplete;
    expect(powerBtn.getAttribute('aria-pressed')).toBe('true');

    // show_power: false hides power button
    const hiddenPowerEl = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.strip', show_power: false },
      hass,
    );
    expect(hiddenPowerEl.shadowRoot!.querySelector('.power-btn')).toBeNull();
  });

  it('matte-light-card-editor loads live select options, omits timer_entity from schema, and preserves YAML timer_entity', async () => {
    const hass = createMockHass({
      states: {
        'light.strip': { entity_id: 'light.strip', state: 'on', attributes: {} },
        'select.govee_scene': {
          entity_id: 'select.govee_scene',
          state: 'Sunset',
          attributes: { options: ['Sunset', 'Aurora', 'Ocean'] },
        },
      },
    });
    const editor = document.createElement('matte-light-card-editor') as any;
    editor.hass = hass;
    editor.setConfig({
      type: 'custom:matte-light-card',
      entity: 'light.strip',
      scene_entity: 'select.govee_scene',
      timer_entity: 'timer.strip_sleep',
    });
    document.body.appendChild(editor);
    await editor.updateComplete;

    const topForm = editor.shadowRoot!.querySelector('ha-form') as any;
    const flattenSchema = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flattenSchema(it.schema) : [it]));
    const flatFields = flattenSchema(topForm.schema);
    expect(flatFields.find((f) => f.name === 'timer_entity')).toBeUndefined();
    expect(flatFields.find((f) => f.name === 'show_schedule')).toBeDefined();

    let lastConfig: any = null;
    editor.addEventListener('config-changed', (ev: CustomEvent) => {
      lastConfig = ev.detail.config;
    });

    const accordionBtn = editor.shadowRoot!.querySelector('.accordion-header') as HTMLButtonElement;
    accordionBtn.click();
    await editor.updateComplete;

    const chips = Array.from(editor.shadowRoot!.querySelectorAll('.pin-chip')) as HTMLButtonElement[];
    expect(chips.map((c) => c.textContent?.trim())).toEqual(['Sunset', 'Aurora', 'Ocean']);
    chips[1].click();
    expect(lastConfig?.pinned_scenes).toEqual(['Aurora']);
  });

  it('starts and cancels auto-managed HA backend timer and reports getCardSize()', async () => {
    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_light_desk' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({});
    const hass = createMockHass({
      states: {
        'light.desk': { entity_id: 'light.desk', state: 'on', attributes: { friendly_name: 'Desk' } },
      },
      callWS,
      callApi,
      user: { is_admin: true },
    });
    const el = await mountCard(
      'matte-light-card',
      {
        type: 'custom:matte-light-card',
        entity: 'light.desk',
        show_schedule: true,
      },
      hass,
    );

    expect((el as any).getCardSize()).toBe(3);

    const compactEl = await mountCard(
      'matte-light-card',
      {
        type: 'custom:matte-light-card',
        entity: 'light.desk',
        dimmable: false,
        color_support: false,
        color_temp: false,
        show_effects: false,
      },
      hass,
    );
    expect((compactEl as any).getCardSize()).toBe(1);

    (el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await el.updateComplete;
    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    const minInput = dialog.querySelector('input[name="schedule_minutes"]') as HTMLInputElement;
    minInput.value = '25';
    minInput.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;
    (dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    for (let i = 0; i < 8; i++) await Promise.resolve();
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '00:25:00' },
      target: { entity_id: 'timer.matte_schedule_light_desk' },
    });

    // Simulate active HA timer -> quick-cancel calls timer.cancel with target
    el.hass = createMockHass({
      states: {
        'light.desk': { entity_id: 'light.desk', state: 'on', attributes: { friendly_name: 'Desk' } },
        'timer.matte_schedule_light_desk': {
          entity_id: 'timer.matte_schedule_light_desk',
          state: 'active',
          attributes: { finishes_at: new Date(Date.now() + 10 * 60_000).toISOString() },
        },
      },
    });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.schedule-btn')).toBeNull();
    const subBadge = el.shadowRoot!.querySelector('.schedule-sub-badge') as HTMLButtonElement;
    expect(subBadge).not.toBeNull();
    subBadge.click();
    await el.updateComplete;
    const cancelBtn = el.shadowRoot!.querySelector('.schedule-cancel-link') as HTMLButtonElement;
    expect(cancelBtn).not.toBeNull();
    cancelBtn.click();
    await el.updateComplete;
    expect(el.hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_light_desk' },
    });
  });

  it('collapses when off if configured and marks unavailable', async () => {
    const hass = createMockHass({
      states: {
        'light.off': {
          entity_id: 'light.off',
          state: 'off',
          attributes: { friendly_name: 'Hallway', supported_color_modes: ['brightness'] },
        },
        'light.unavail': {
          entity_id: 'light.unavail',
          state: 'unavailable',
          attributes: { friendly_name: 'Broken' },
        },
      },
    });
    const offEl = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.off', collapse_when_off: true },
      hass,
    );
    expect(offEl.shadowRoot!.querySelector('.card')?.classList.contains('compact')).toBe(true);

    const unavailEl = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.unavail' },
      hass,
    );
    expect(unavailEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
