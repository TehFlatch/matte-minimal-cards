import { describe, expect, it } from 'vitest';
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

    // Header click without tap_action must NOT toggle
    const header = el.shadowRoot!.querySelector('.header') as HTMLElement;
    header.click();
    expect(hass.serviceCalls.some((c) => c.domain === 'light' && c.service === 'toggle')).toBe(false);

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
      data: { entity_id: 'select.govee_scene', option: 'Aurora' },
      target: undefined,
    });

    // Click custom mood preset -> light.turn_on with kelvin + brightness_pct
    const cozyBtn = Array.from(el.shadowRoot!.querySelectorAll('.preset-pill')).find((b) =>
      b.textContent?.includes('Cozy'),
    ) as HTMLButtonElement;
    cozyBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'light',
      service: 'turn_on',
      data: { entity_id: 'light.strip', color_temp_kelvin: 2700, brightness_pct: 35 },
      target: undefined,
    });

    // Click HA scene preset -> scene.turn_on
    const relaxBtn = Array.from(el.shadowRoot!.querySelectorAll('.preset-pill')).find((b) =>
      b.textContent?.includes('Relax'),
    ) as HTMLButtonElement;
    relaxBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'scene',
      service: 'turn_on',
      data: { entity_id: 'scene.relax' },
      target: undefined,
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

  it('matte-light-card-editor loads live select options and pins scenes via config-changed', async () => {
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
    });
    document.body.appendChild(editor);
    await editor.updateComplete;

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
