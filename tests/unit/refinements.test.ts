import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/cards/cover-card';
import '../../src/cards/alarm-card';
import '../../src/cards/media-player-card';
import '../../src/cards/appliance-card';
import { formatFinishTime } from '../../src/utils/time';
import { createMockHass } from '../helpers/mock-hass';
import { mountCard } from '../setup';

describe('cover-card confirm_actions', () => {
  it('shows inline .mm-confirm prompt for Open/Close while keeping Stop instant', async () => {
    const hass = createMockHass({
      states: {
        'cover.garage': {
          entity_id: 'cover.garage',
          state: 'closed',
          attributes: { friendly_name: 'Garage Door', device_class: 'garage', supported_features: 11 },
        },
      },
    });
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.garage', confirm_actions: true },
      hass,
    );

    const openBtn = el.shadowRoot!.querySelector('button[aria-label="Open"]') as HTMLButtonElement;
    openBtn.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.mm-confirm')).not.toBeNull();
    expect(hass.serviceCalls).toHaveLength(0);

    // Cancel clears prompt without calling service
    const cancelBtn = el.shadowRoot!.querySelector('.mm-confirm-btn') as HTMLButtonElement;
    cancelBtn.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.mm-confirm')).toBeNull();
    expect(hass.serviceCalls).toHaveLength(0);

    // Stop runs immediately even with confirm_actions enabled
    const stopBtn = el.shadowRoot!.querySelector('button[aria-label="Stop"]') as HTMLButtonElement;
    stopBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'stop_cover',
      data: {},
      target: { entity_id: 'cover.garage' },
    });

    // Accept calls open_cover
    openBtn.click();
    await el.updateComplete;
    const confirmBtn = el.shadowRoot!.querySelector('.mm-confirm-btn.primary') as HTMLButtonElement;
    confirmBtn.click();
    await el.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'cover',
      service: 'open_cover',
      data: {},
      target: { entity_id: 'cover.garage' },
    });
  });
});

describe('alarm-card confirm_actions', () => {
  it('shows inline .mm-confirm prompt for non-PIN arm action', async () => {
    const hass = createMockHass({
      states: {
        'alarm_control_panel.home': {
          entity_id: 'alarm_control_panel.home',
          state: 'disarmed',
          attributes: { friendly_name: 'Home Alarm', supported_features: 3, code_arm_required: false },
        },
      },
    });
    const el = await mountCard(
      'matte-alarm-card',
      { type: 'custom:matte-alarm-card', entity: 'alarm_control_panel.home', confirm_actions: true },
      hass,
    );

    const armAwayBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Away'),
    ) as HTMLButtonElement;
    armAwayBtn.click();
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('.mm-confirm')).not.toBeNull();
    expect(hass.serviceCalls).toHaveLength(0);

    const confirmBtn = el.shadowRoot!.querySelector('.mm-confirm-btn.primary') as HTMLButtonElement;
    confirmBtn.click();
    await el.updateComplete;

    expect(hass.serviceCalls).toContainEqual({
      domain: 'alarm_control_panel',
      service: 'alarm_arm_away',
      data: {},
      target: { entity_id: 'alarm_control_panel.home' },
    });
  });
});

describe('media-player-card volume stepper debounce', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('collapses rapid volume stepper clicks into one volume_set call after 250ms', async () => {
    vi.useFakeTimers();
    const hass = createMockHass({
      states: {
        'media_player.tv': {
          entity_id: 'media_player.tv',
          state: 'playing',
          attributes: { friendly_name: 'TV', volume_level: 0.4, supported_features: 0xffff },
        },
      },
    });
    const el = await mountCard(
      'matte-media-player-card',
      { type: 'custom:matte-media-player-card', entity: 'media_player.tv', show_steppers: true },
      hass,
    );

    const upBtn = el.shadowRoot!.querySelector('button[aria-label="Increase volume"]') as HTMLButtonElement;
    upBtn.click();
    await el.updateComplete;
    upBtn.click();
    await el.updateComplete;

    expect(hass.serviceCalls.filter((c) => c.service === 'volume_set')).toHaveLength(0);

    vi.advanceTimersByTime(250);
    const volCalls = hass.serviceCalls.filter((c) => c.service === 'volume_set');
    expect(volCalls).toHaveLength(1);
    expect(volCalls[0].data?.volume_level).toBeCloseTo(0.5, 2);
  });
});

describe('formatFinishTime & appliance-card show_finish_time', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats numeric durations, ISO timestamps, and invalid states', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 2, 18, 0, 0));

    expect(
      formatFinishTime({
        entity_id: 'sensor.rem',
        state: '42',
        attributes: { unit_of_measurement: 'min' },
      }),
    ).toBe('18:42');

    expect(
      formatFinishTime({
        entity_id: 'sensor.end',
        state: new Date(2027, 0, 2, 19, 15, 0).toISOString(),
        attributes: { device_class: 'timestamp' },
      }),
    ).toBe('19:15');

    expect(
      formatFinishTime({
        entity_id: 'sensor.bad',
        state: 'unavailable',
        attributes: {},
      }),
    ).toBe('');
  });

  it('renders optional estimated finish time on appliance-card while running', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 2, 18, 0, 0));

    const hass = createMockHass({
      states: {
        'binary_sensor.washer': { entity_id: 'binary_sensor.washer', state: 'on', attributes: {} },
        'sensor.washer_pct': { entity_id: 'sensor.washer_pct', state: '65', attributes: {} },
        'sensor.washer_left': {
          entity_id: 'sensor.washer_left',
          state: '42',
          attributes: { unit_of_measurement: 'min' },
        },
      },
    });
    const el = await mountCard(
      'matte-appliance-card',
      {
        type: 'custom:matte-appliance-card',
        name: 'Washer',
        running_entity: 'binary_sensor.washer',
        progress_entity: 'sensor.washer_pct',
        time_left_entity: 'sensor.washer_left',
        show_finish_time: true,
      },
      hass,
    );

    expect(el.shadowRoot!.querySelector('.sub')?.textContent).toContain('42m left · ~18:42');
  });
});
