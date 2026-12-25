import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import '../../src/cards/light-card';
import '../../src/cards/water-heater-card';
import '../../src/cards/fan-card';
import '../../src/cards/cover-card';
import '../../src/cards/media-player-card';
import '../../src/cards/control-tile';
import { formatRemaining, isSchedulableDomain } from '../../src/utils/schedule';
import { createMockHass } from '../helpers/mock-hass';
import { mountCard } from '../setup';

describe('schedule timer utility & card integrations', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats remaining time and identifies schedulable domains', () => {
    expect(formatRemaining(45_000)).toBe('45s');
    expect(formatRemaining(120_000)).toBe('2m');
    expect(formatRemaining(3_600_000)).toBe('1h');
    expect(formatRemaining(5_400_000)).toBe('1h30m');

    expect(isSchedulableDomain('light')).toBe(true);
    expect(isSchedulableDomain('switch')).toBe(true);
    expect(isSchedulableDomain('cover')).toBe(true);
    expect(isSchedulableDomain('sensor')).toBe(false);
  });

  it('schedules delayed light.turn_on with brightness and supports cancellation', async () => {
    const hass = createMockHass({
      states: {
        'light.desk': {
          entity_id: 'light.desk',
          state: 'off',
          attributes: {
            friendly_name: 'Desk Lamp',
            supported_color_modes: ['brightness'],
          },
        },
      },
    });
    const el = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.desk', show_schedule: true },
      hass,
    );

    const btn = el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement;
    expect(btn).not.toBeNull();
    btn.click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog')!;
    const minInput = dialog.querySelector('input[name="schedule_minutes"]') as HTMLInputElement;
    minInput.value = '15';
    minInput.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    (dialog.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
    expect(el.shadowRoot!.querySelector('.schedule-btn')?.classList.contains('active')).toBe(true);

    // Advance 15 minutes
    vi.advanceTimersByTime(15 * 60_000);
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'light',
      service: 'turn_on',
      data: { entity_id: 'light.desk', brightness_pct: 100 },
      target: undefined,
    });
    expect(el.shadowRoot!.querySelector('.schedule-btn')?.classList.contains('active')).toBe(false);
  });

  it('renders schedule button on water heater, fan, cover, media player, and control tile when enabled', async () => {
    const hass = createMockHass({
      states: {
        'water_heater.boiler': {
          entity_id: 'water_heater.boiler',
          state: 'electric',
          attributes: {
            friendly_name: 'Boiler',
            temperature: 55,
            current_temperature: 50,
            operation_list: ['off', 'electric', 'eco'],
          },
        },
        'fan.bedroom': {
          entity_id: 'fan.bedroom',
          state: 'on',
          attributes: { friendly_name: 'Bedroom Fan', percentage: 60, supported_features: 1 },
        },
        'cover.blinds': {
          entity_id: 'cover.blinds',
          state: 'open',
          attributes: { friendly_name: 'Blinds', current_position: 80, supported_features: 15 },
        },
        'media_player.tv': {
          entity_id: 'media_player.tv',
          state: 'playing',
          attributes: { friendly_name: 'Living TV' },
        },
        'switch.heater': {
          entity_id: 'switch.heater',
          state: 'on',
          attributes: { friendly_name: 'Heater Plug' },
        },
      },
    });

    const cases: Array<[string, Record<string, any>]> = [
      ['matte-water-heater-card', { type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler', show_schedule: true }],
      ['matte-fan-card', { type: 'custom:matte-fan-card', entity: 'fan.bedroom', show_schedule: true }],
      ['matte-cover-card', { type: 'custom:matte-cover-card', entity: 'cover.blinds', show_schedule: true }],
      ['matte-media-player-card', { type: 'custom:matte-media-player-card', entity: 'media_player.tv', show_schedule: true }],
      ['matte-control-tile', { type: 'custom:matte-control-tile', entity: 'switch.heater', show_schedule: true }],
    ];

    for (const [tag, cfg] of cases) {
      const el = await mountCard(tag, cfg, hass);
      const btn = el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement;
      expect(btn, `Expected .schedule-btn on ${tag}`).not.toBeNull();
      btn.click();
      await el.updateComplete;
      expect(
        el.shadowRoot!.querySelector('.schedule-dialog'),
        `Expected .schedule-dialog to open on ${tag}`,
      ).not.toBeNull();
    }
  });

  it('keeps independent timers per card and cancels only the targeted card via quick-cancel', async () => {
    const hass = createMockHass({
      states: {
        'light.one': { entity_id: 'light.one', state: 'on', attributes: { friendly_name: 'Light 1' } },
        'light.two': { entity_id: 'light.two', state: 'on', attributes: { friendly_name: 'Light 2' } },
      },
    });
    const cardA = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.one', show_schedule: true },
      hass,
    );
    const cardB = await mountCard(
      'matte-light-card',
      { type: 'custom:matte-light-card', entity: 'light.two', show_schedule: true },
      hass,
    );

    // Schedule 10m on cardA and 20m on cardB
    (cardA.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await cardA.updateComplete;
    const inputA = cardA.shadowRoot!.querySelector('input[name="schedule_minutes"]') as HTMLInputElement;
    inputA.value = '10';
    inputA.dispatchEvent(new Event('input', { bubbles: true }));
    (cardA.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await cardA.updateComplete;

    (cardB.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
    await cardB.updateComplete;
    const inputB = cardB.shadowRoot!.querySelector('input[name="schedule_minutes"]') as HTMLInputElement;
    inputB.value = '20';
    inputB.dispatchEvent(new Event('input', { bubbles: true }));
    (cardB.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
    await cardB.updateComplete;

    // Both show direct quick-cancel buttons
    const cancelA = cardA.shadowRoot!.querySelector('.schedule-quick-cancel') as HTMLButtonElement;
    const cancelB = cardB.shadowRoot!.querySelector('.schedule-quick-cancel') as HTMLButtonElement;
    expect(cancelA).not.toBeNull();
    expect(cancelB).not.toBeNull();

    // Cancel cardA only
    cancelA.click();
    await cardA.updateComplete;
    await cardB.updateComplete;

    expect(cardA.shadowRoot!.querySelector('.schedule-quick-cancel')).toBeNull();
    expect(cardB.shadowRoot!.querySelector('.schedule-quick-cancel')).not.toBeNull();

    // Advance 25 minutes: only light.two executes
    vi.advanceTimersByTime(25 * 60_000);
    await cardA.updateComplete;
    await cardB.updateComplete;

    expect(hass.serviceCalls).toEqual([
      {
        domain: 'light',
        service: 'turn_off',
        data: { entity_id: 'light.two' },
        target: undefined,
      },
    ]);
  });
});
