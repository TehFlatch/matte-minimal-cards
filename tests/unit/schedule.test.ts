import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import '../../src/cards/light-card';
import '../../src/cards/water-heater-card';
import '../../src/cards/fan-card';
import '../../src/cards/cover-card';
import '../../src/cards/media-player-card';
import '../../src/cards/control-tile';
import { render } from 'lit';
import {
  buildScheduleAutomationConfig,
  canUseHaBackend,
  ensureBackendTimer,
  formatRemaining,
  formatTimerDuration,
  getAutoScheduleIds,
  isSchedulableDomain,
  ScheduleTimerController,
} from '../../src/utils/schedule';
import { ServiceFeedbackController } from '../../src/utils/feedback';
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
      data: { brightness_pct: 100 },
      target: { entity_id: 'light.desk' },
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
        data: {},
        target: { entity_id: 'light.two' },
      },
    ]);
  });

  it('formatTimerDuration formats minutes to HH:MM:SS and clamps to at least 1s', () => {
    expect(formatTimerDuration(1)).toBe('00:01:00');
    expect(formatTimerDuration(30)).toBe('00:30:00');
    expect(formatTimerDuration(90)).toBe('01:30:00');
    expect(formatTimerDuration(480)).toBe('08:00:00');
    expect(formatTimerDuration(0.5)).toBe('00:00:30');
    expect(formatTimerDuration(0)).toBe('00:00:01');
    expect(formatTimerDuration(-5)).toBe('00:00:01');
    expect(formatTimerDuration(Number.NaN)).toBe('00:00:01');
  });

  it('ScheduleTimerController syncs auto-managed HA timer countdown, cancels cleanly, and does not cancel on clear()', async () => {
    const now = new Date('2026-06-01T12:00:00Z');
    vi.setSystemTime(now);

    const makeHost = (isConnected = true) => ({
      isConnected,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    });

    const host = makeHost(true) as any;
    const ctrl = new ScheduleTimerController(host);
    const feedback = new ServiceFeedbackController(host);
    const finishesAt = new Date(Date.now() + 15 * 60_000).toISOString();
    const hass = createMockHass({
      states: {
        'timer.matte_schedule_light_desk': {
          entity_id: 'timer.matte_schedule_light_desk',
          state: 'active',
          attributes: { finishes_at: finishesAt },
        },
        'light.desk': {
          entity_id: 'light.desk',
          state: 'on',
          attributes: { friendly_name: 'Desk Lamp' },
        },
      },
    });

    expect(ctrl.getRemaining(hass, 'light.desk')).toBe('15m');

    // syncHaTimer ticks every 1s while connected and active
    ctrl.syncHaTimer(hass, 'light.desk');
    vi.advanceTimersByTime(2500);
    expect(host.requestUpdate).toHaveBeenCalledTimes(2);

    // clear() stops the local tick interval and does NOT call timer.cancel
    ctrl.clear();
    vi.advanceTimersByTime(3000);
    expect(host.requestUpdate).toHaveBeenCalledTimes(2);
    expect(hass.serviceCalls).toHaveLength(0);

    // renderDialog shows active banner and wires cancel to timer.cancel
    ctrl.openDialog({ minutes: 30, action: 'turn_on', level: 80 });
    const container = document.createElement('div');
    render(
      ctrl.renderDialog({
        hass,
        entity: hass.states['light.desk'],
        feedback,
        targetEntityId: 'light.desk',
        actions: [{ value: 'turn_off', label: 'Turn Off' }, { value: 'turn_on', label: 'Turn On' }],
        levelLabel: 'Brightness',
        onSubmit: () => {},
      }),
      container,
    );

    expect(container.querySelector('select[name="schedule_action"]')).not.toBeNull();
    expect(container.querySelector('.schedule-btn-primary')?.textContent?.trim()).toBe('Schedule Action');
    const bannerText = container.querySelector('.schedule-active-banner')?.textContent ?? '';
    expect(bannerText).toContain('Timer active · 15m remaining');
    expect(bannerText).not.toContain('timer.matte_schedule_light_desk');

    (container.querySelector('.schedule-cancel-link') as HTMLButtonElement).click();
    expect(hass.serviceCalls[0]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_light_desk' },
    });

    // renderButton quick-cancel also calls timer.cancel
    const btnContainer = document.createElement('div');
    render(
      ctrl.renderButton({
        hass,
        targetEntityId: 'light.desk',
        feedback,
        onOpen: () => {},
      }),
      btnContainer,
    );
    expect(btnContainer.querySelector('.schedule-btn')?.textContent?.trim()).toBe('15m');
    (btnContainer.querySelector('.schedule-quick-cancel') as HTMLButtonElement).click();
    expect(hass.serviceCalls[1]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_light_desk' },
    });

    // cancelActive without feedback still sends timer.cancel with target
    ctrl.cancelActive(hass, 'light.desk');
    expect(hass.serviceCalls[2]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_light_desk' },
    });

    // syncHaTimer clears tick interval when host disconnects without cancelling HA timer
    await Promise.resolve();
    feedback.clear();
    ctrl.syncHaTimer(hass, 'light.desk');
    host.isConnected = false;
    ctrl.syncHaTimer(hass, 'light.desk');
    const callsBefore = host.requestUpdate.mock.calls.length;
    vi.advanceTimersByTime(3000);
    expect(host.requestUpdate).toHaveBeenCalledTimes(callsBefore);
    expect(hass.serviceCalls).toHaveLength(3);
  });

  it('cancelActive without feedback catches synchronous throw from callService', () => {
    const host = {
      isConnected: true,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    } as any;
    const ctrl = new ScheduleTimerController(host);
    const throwingHass = createMockHass({
      states: {
        'timer.matte_schedule_light_sleep': {
          entity_id: 'timer.matte_schedule_light_sleep',
          state: 'active',
          attributes: {},
        },
      },
    });
    throwingHass.callService = vi.fn(() => {
      throw new Error('WS disconnected');
    });

    expect(() => ctrl.cancelActive(throwingHass, 'light.sleep')).not.toThrow();
    expect(host.requestUpdate).toHaveBeenCalled();
  });

  it('shows "Timer active" without entity ID when HA timer has no finishes_at', () => {
    const host = {
      isConnected: true,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    } as any;
    const ctrl = new ScheduleTimerController(host);
    const feedback = new ServiceFeedbackController(host);
    const hass = createMockHass({
      states: {
        'timer.matte_schedule_light_hall': {
          entity_id: 'timer.matte_schedule_light_hall',
          state: 'active',
          attributes: {},
        },
        'light.hall': {
          entity_id: 'light.hall',
          state: 'on',
          attributes: { friendly_name: 'Hall Light' },
        },
      },
    });

    ctrl.openDialog({ minutes: 15 });
    const container = document.createElement('div');
    render(
      ctrl.renderDialog({
        hass,
        entity: hass.states['light.hall'],
        feedback,
        targetEntityId: 'light.hall',
        onSubmit: () => {},
      }),
      container,
    );

    const bannerText = container.querySelector('.schedule-active-banner')?.textContent ?? '';
    expect(bannerText).toContain('Timer active');
    expect(bannerText).not.toContain('active remaining');
    expect(bannerText).not.toContain('timer.matte_schedule_light_hall');
    ctrl.clear();
  });

  it('prevents duplicate callService on rapid double-click within 80ms and preserves async error display', async () => {
    let rejectCall!: (err: Error) => void;
    const callPromise = new Promise<void>((_, reject) => {
      rejectCall = reject;
    });

    const host = {
      isConnected: true,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    } as any;
    const ctrl = new ScheduleTimerController(host);
    const feedback = new ServiceFeedbackController(host);
    const trackSpy = vi.spyOn(feedback, 'track');
    const hass = createMockHass({
      states: {
        'timer.matte_schedule_light_desk': {
          entity_id: 'timer.matte_schedule_light_desk',
          state: 'idle',
          attributes: {},
        },
        'light.desk': { entity_id: 'light.desk', state: 'on', attributes: {} },
      },
      callWS: vi.fn().mockResolvedValue([]),
      callApi: vi.fn().mockResolvedValue({}),
      user: { is_admin: true },
    });
    hass.callService = vi.fn().mockReturnValue(callPromise);

    ctrl.openDialog({ minutes: 10 });
    const container = document.createElement('div');
    const renderDlg = () =>
      render(
        ctrl.renderDialog({
          hass,
          entity: hass.states['light.desk'],
          feedback,
          targetEntityId: 'light.desk',
          onSubmit: ({ minutes }) =>
            ctrl.scheduleWithBackend({
              hass,
              targetEntityId: 'light.desk',
              minutes,
              label: 'Turn off',
              steps: [{ action: 'light.turn_off', target: { entity_id: 'light.desk' } }],
              feedback,
            }),
        }),
        container,
      );

    renderDlg();
    const btn = container.querySelector('.schedule-btn-primary') as HTMLButtonElement;
    // Rapid double-click before 80ms pending delay (both before and after re-render)
    btn.click();
    btn.click();
    vi.advanceTimersByTime(20);
    renderDlg();
    expect((container.querySelector('.schedule-btn-primary') as HTMLButtonElement).disabled).toBe(true);
    btn.click();

    for (let i = 0; i < 6; i++) await Promise.resolve();
    expect(hass.callService).toHaveBeenCalledTimes(1);
    expect(trackSpy).toHaveBeenCalledTimes(1);
    expect(feedback.isInFlight).toBe(true);

    // Reject call -> dialog remains open and renders .schedule-error
    rejectCall(new Error('nope'));
    for (let i = 0; i < 6; i++) await Promise.resolve();
    renderDlg();

    expect(ctrl.open).toBe(true);
    expect(feedback.isInFlight).toBe(false);
    expect(container.querySelector('.schedule-error')).not.toBeNull();
    feedback.clear();
    ctrl.clear();
  });

  it('computes deterministic auto schedule IDs and checks HA backend capability', () => {
    expect(getAutoScheduleIds('climate.Living-Room AC')).toEqual({
      slug: 'climate_living_room_ac',
      timerId: 'matte_schedule_climate_living_room_ac',
      timerEntityId: 'timer.matte_schedule_climate_living_room_ac',
      automationId: 'matte_schedule_climate_living_room_ac',
    });

    const fullHass = createMockHass({
      callApi: vi.fn(),
      callWS: vi.fn(),
      user: { is_admin: true },
    });
    expect(canUseHaBackend(fullHass)).toBe(true);
    expect(canUseHaBackend(createMockHass())).toBe(false);
    expect(
      canUseHaBackend(
        createMockHass({
          callApi: vi.fn(),
          callWS: vi.fn(),
          user: { is_admin: false },
        }),
      ),
    ).toBe(false);
  });

  it('builds version-appropriate automation configs across HA 2026.5+, 2024.10+, and legacy releases', () => {
    const baseOpts = {
      automationId: 'matte_schedule_light_desk',
      timerEntityId: 'timer.matte_schedule_light_desk',
      targetEntityId: 'light.desk',
      aliasName: 'Desk Lamp',
      steps: [
        {
          action: 'light.turn_on',
          target: { entity_id: 'light.desk' },
          data: { brightness_pct: 60 },
        },
      ],
    };

    const modern = buildScheduleAutomationConfig({ ...baseOpts, haVersion: '2026.5.1' });
    expect(modern.triggers).toEqual([
      { trigger: 'timer.finished', target: { entity_id: 'timer.matte_schedule_light_desk' } },
    ]);
    expect(modern.actions).toEqual(baseOpts.steps);
    expect(modern.trigger).toBeUndefined();

    const mid = buildScheduleAutomationConfig({ ...baseOpts, haVersion: '2025.12.0' });
    expect(mid.triggers).toEqual([
      {
        trigger: 'event',
        event_type: 'timer.finished',
        event_data: { entity_id: 'timer.matte_schedule_light_desk' },
      },
    ]);
    expect(mid.actions).toEqual(baseOpts.steps);

    const legacy = buildScheduleAutomationConfig({ ...baseOpts, haVersion: '2024.9.3' });
    expect(legacy.trigger).toEqual([
      {
        platform: 'event',
        event_type: 'timer.finished',
        event_data: { entity_id: 'timer.matte_schedule_light_desk' },
      },
    ]);
    expect(legacy.action).toEqual(baseOpts.steps);
    expect(legacy.triggers).toBeUndefined();
  });

  it('ensureBackendTimer reuses state/list timers or creates one with restore: true', async () => {
    const fromStateHass = createMockHass({
      states: {
        'timer.matte_schedule_light_a': {
          entity_id: 'timer.matte_schedule_light_a',
          state: 'idle',
          attributes: {},
        },
      },
      callWS: vi.fn(),
    });
    expect(await ensureBackendTimer(fromStateHass, 'light.a')).toBe('timer.matte_schedule_light_a');
    expect(fromStateHass.callWS).not.toHaveBeenCalled();

    const fromListHass = createMockHass({
      callWS: vi.fn(async (msg: any) => {
        if (msg.type === 'timer/list') return [{ id: 'matte_schedule_light_b' }];
        return null;
      }),
    });
    expect(await ensureBackendTimer(fromListHass, 'light.b')).toBe('timer.matte_schedule_light_b');
    expect(fromListHass.callWS).toHaveBeenCalledTimes(1);

    const createHass = createMockHass({
      callWS: vi.fn(async (msg: any) => {
        if (msg.type === 'timer/list') return [];
        if (msg.type === 'timer/create') return { id: 'matte_schedule_light_c' };
        return null;
      }),
    });
    expect(await ensureBackendTimer(createHass, 'light.c')).toBe('timer.matte_schedule_light_c');
    expect(createHass.callWS).toHaveBeenCalledWith({
      type: 'timer/create',
      name: 'matte_schedule_light_c',
      icon: 'mdi:timer-outline',
      restore: true,
    });
  });

  it('scheduleWithBackend provisions backend timer & automation, tracks cross-device countdown/cancel, and falls back gracefully', async () => {
    const host = {
      isConnected: true,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    } as any;
    const ctrl = new ScheduleTimerController(host);
    const feedback = new ServiceFeedbackController(host);

    const callWS = vi.fn(async (msg: any) => {
      if (msg.type === 'timer/list') return [];
      if (msg.type === 'timer/create') return { id: 'matte_schedule_fan_bedroom' };
      return null;
    });
    const callApi = vi.fn().mockResolvedValue({});
    const hass = createMockHass({
      states: {
        'fan.bedroom': { entity_id: 'fan.bedroom', state: 'off', attributes: {} },
        'automation.matte_schedule_fan_bedroom': {
          entity_id: 'automation.matte_schedule_fan_bedroom',
          state: 'off',
          attributes: {},
        },
      },
      callWS,
      callApi,
      user: { is_admin: true },
    });

    ctrl.openDialog({ minutes: 45 });
    ctrl.scheduleWithBackend({
      hass,
      targetEntityId: 'fan.bedroom',
      aliasName: 'Bedroom Fan',
      minutes: 45,
      label: 'On 50%',
      feedback,
      steps: [
        {
          action: 'fan.turn_on',
          target: { entity_id: 'fan.bedroom' },
          data: { percentage: 50 },
        },
      ],
    });
    for (let i = 0; i < 8; i++) await Promise.resolve();

    expect(ctrl.open).toBe(false);
    expect(ctrl.active).toBeNull();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'automation',
      service: 'turn_on',
      data: {},
      target: { entity_id: 'automation.matte_schedule_fan_bedroom' },
    });
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'start',
      data: { duration: '00:45:00' },
      target: { entity_id: 'timer.matte_schedule_fan_bedroom' },
    });

    // Cross-device state & cancel against auto-managed timer entity
    hass.states['timer.matte_schedule_fan_bedroom'] = {
      entity_id: 'timer.matte_schedule_fan_bedroom',
      state: 'active',
      attributes: { finishes_at: new Date(Date.now() + 20 * 60_000).toISOString() },
    };
    const otherCtrl = new ScheduleTimerController(host);
    expect(otherCtrl.getRemaining(hass, 'fan.bedroom')).toBe('20m');
    otherCtrl.cancelActive(hass, 'fan.bedroom', feedback);
    expect(hass.serviceCalls).toContainEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.matte_schedule_fan_bedroom' },
    });

    // Fallback to in-browser timer when callApi rejects
    const fallbackHass = createMockHass({
      states: { 'fan.bedroom': { entity_id: 'fan.bedroom', state: 'off', attributes: {} } },
      callWS: vi.fn().mockResolvedValue([]),
      callApi: vi.fn().mockRejectedValue(new Error('403 Forbidden')),
      user: { is_admin: true },
    });
    ctrl.openDialog({ minutes: 10 });
    ctrl.scheduleWithBackend({
      hass: fallbackHass,
      targetEntityId: 'fan.bedroom',
      aliasName: 'Bedroom Fan',
      minutes: 10,
      label: 'Turn off',
      feedback,
      steps: [{ action: 'fan.turn_off', target: { entity_id: 'fan.bedroom' } }],
    });
    for (let i = 0; i < 8; i++) await Promise.resolve();

    expect(ctrl.open).toBe(false);
    expect(ctrl.active?.label).toBe('Turn off');
    vi.advanceTimersByTime(10 * 60_000);
    for (let i = 0; i < 4; i++) await Promise.resolve();
    expect(fallbackHass.serviceCalls).toEqual([
      {
        domain: 'fan',
        service: 'turn_off',
        data: {},
        target: { entity_id: 'fan.bedroom' },
      },
    ]);

    // Non-admin user immediately falls back without probing backend APIs
    const nonAdminHass = createMockHass({
      callWS: vi.fn(),
      callApi: vi.fn(),
      user: { is_admin: false },
    });
    ctrl.openDialog({ minutes: 5 });
    ctrl.scheduleWithBackend({
      hass: nonAdminHass,
      targetEntityId: 'fan.bedroom',
      minutes: 5,
      label: 'Turn off',
      feedback,
      steps: [{ action: 'fan.turn_off', target: { entity_id: 'fan.bedroom' } }],
    });
    expect(nonAdminHass.callWS).not.toHaveBeenCalled();
    expect(nonAdminHass.callApi).not.toHaveBeenCalled();
    expect(ctrl.active?.label).toBe('Turn off');

    feedback.clear();
    ctrl.clear();
    otherCtrl.clear();
  });
});
