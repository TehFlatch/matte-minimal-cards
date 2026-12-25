import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import '../../src/cards/light-card';
import '../../src/cards/water-heater-card';
import '../../src/cards/fan-card';
import '../../src/cards/cover-card';
import '../../src/cards/media-player-card';
import '../../src/cards/control-tile';
import { render } from 'lit';
import {
  formatRemaining,
  formatTimerDuration,
  getScheduleHelperSchema,
  hasExplicitHvacHelpers,
  isSchedulableDomain,
  resolveHvacHelpers,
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

  it('hasExplicitHvacHelpers detects any non-empty helper field', () => {
    expect(hasExplicitHvacHelpers({})).toBe(false);
    expect(hasExplicitHvacHelpers({ timer_entity: '   ' })).toBe(false);
    expect(hasExplicitHvacHelpers({ timer_entity: 'timer.ac' })).toBe(true);
    expect(hasExplicitHvacHelpers({ mode_helper: 'input_select.mode' })).toBe(true);
    expect(hasExplicitHvacHelpers({ temp_helper: 'input_number.temp' })).toBe(true);
    expect(hasExplicitHvacHelpers({ fan_helper: 'input_select.fan' })).toBe(true);
    expect(hasExplicitHvacHelpers({ script_entity: 'script.delay_ac' })).toBe(true);
  });

  it('resolveHvacHelpers handles script, explicit (no slug guessing), legacy (existing only), and none modes', () => {
    const hassWithPartialLegacy = createMockHass({
      states: {
        'timer.living_ac_delay': { entity_id: 'timer.living_ac_delay', state: 'idle', attributes: {} },
        'input_select.living_ac_queued_mode': { entity_id: 'input_select.living_ac_queued_mode', state: 'cool', attributes: {} },
      },
    });

    // script mode takes priority (and forwards optional timer_entity)
    expect(
      resolveHvacHelpers(
        {
          script_entity: ' script.ac_schedule ',
          timer_entity: ' timer.my_ac ',
          mode_helper: 'input_select.ignored',
        },
        hassWithPartialLegacy,
        'living',
      ),
    ).toEqual({
      mode: 'script',
      scriptEntity: 'script.ac_schedule',
      timerEntity: 'timer.my_ac',
    });

    // explicit mode NEVER guesses unset sibling legacy slugs
    expect(
      resolveHvacHelpers(
        { timer_entity: 'timer.custom_ac' },
        hassWithPartialLegacy,
        'living',
      ),
    ).toEqual({
      mode: 'explicit',
      timerEntity: 'timer.custom_ac',
    });

    // legacy mode populates ONLY entities that actually exist in hass.states
    expect(resolveHvacHelpers({}, hassWithPartialLegacy, 'living')).toEqual({
      mode: 'legacy',
      legacyZone: 'living',
      timerEntity: 'timer.living_ac_delay',
      modeHelper: 'input_select.living_ac_queued_mode',
    });

    // none mode when no explicit fields and no legacy entities exist (or hass undefined)
    expect(resolveHvacHelpers({}, createMockHass(), 'living')).toEqual({ mode: 'none' });
    expect(resolveHvacHelpers({}, undefined, 'living')).toEqual({ mode: 'none' });
  });

  it('getScheduleHelperSchema returns timer entity selector schema', () => {
    expect(getScheduleHelperSchema()).toEqual({
      name: 'timer_entity',
      selector: { entity: { domain: 'timer' } },
    });
  });

  it('ScheduleTimerController supports native HA timer.start, cross-device finishes_at, timer.cancel, and non-cancelling clear()', async () => {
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
    const hass = createMockHass({
      states: {
        'timer.desk_lamp': {
          entity_id: 'timer.desk_lamp',
          state: 'idle',
          attributes: {},
        },
        'light.desk': {
          entity_id: 'light.desk',
          state: 'on',
          attributes: { friendly_name: 'Desk Lamp' },
        },
      },
    });

    // startHaTimer clears any local browser timer, clamps minutes, and calls timer.start with HH:MM:SS + target
    ctrl.scheduleDelayed(10, 'Turn off', feedback, () => {
      hass.callService('light', 'turn_off', {}, { entity_id: 'light.desk' });
    });
    ctrl.openDialog({ minutes: 90 });
    ctrl.startHaTimer(hass, 'timer.desk_lamp', 90, feedback);
    await Promise.resolve();
    await Promise.resolve();

    expect(ctrl.active).toBeNull();
    expect(ctrl.open).toBe(false);
    expect(hass.serviceCalls).toEqual([
      {
        domain: 'timer',
        service: 'start',
        data: { duration: '01:30:00' },
        target: { entity_id: 'timer.desk_lamp' },
      },
    ]);

    // Advancing fake timers does NOT trigger the cleared browser callback
    vi.advanceTimersByTime(15 * 60_000);
    expect(hass.serviceCalls).toHaveLength(1);

    // HA timer is single source of truth: idle HA timer returns null even if local active is set
    ctrl.active = { expiresAt: Date.now() + 60_000, label: 'Local' };
    expect(ctrl.getRemaining(hass, 'timer.desk_lamp')).toBeNull();
    ctrl.clear();

    // Fresh controller sees active HA timer countdown from finishes_at (cross-device view)
    const finishesAt = new Date(Date.now() + 15 * 60_000).toISOString();
    hass.states['timer.desk_lamp'] = {
      entity_id: 'timer.desk_lamp',
      state: 'active',
      attributes: { finishes_at: finishesAt },
    };

    const freshHost = makeHost(true) as any;
    const freshCtrl = new ScheduleTimerController(freshHost);
    const freshFeedback = new ServiceFeedbackController(freshHost);
    expect(freshCtrl.getRemaining(hass, 'timer.desk_lamp')).toBe('15m');

    // syncHaTimer ticks every 1s while connected and active
    freshCtrl.syncHaTimer(hass, 'timer.desk_lamp');
    vi.advanceTimersByTime(2500);
    expect(freshHost.requestUpdate).toHaveBeenCalledTimes(2);

    // clear() stops the local tick interval and does NOT call timer.cancel
    freshCtrl.clear();
    vi.advanceTimersByTime(3000);
    expect(freshHost.requestUpdate).toHaveBeenCalledTimes(2);
    expect(hass.serviceCalls).toHaveLength(1);

    // renderDialog in HA mode hides local action/mode/temp/level fields, shows HA hint, and wires cancel to timer.cancel
    freshCtrl.openDialog({ minutes: 30, action: 'turn_on', level: 80, mode: 'eco', temperature: 22 });
    const container = document.createElement('div');
    render(
      freshCtrl.renderDialog({
        hass,
        entity: hass.states['light.desk'],
        feedback: freshFeedback,
        timerEntity: 'timer.desk_lamp',
        actions: [{ value: 'turn_off', label: 'Turn Off' }, { value: 'turn_on', label: 'Turn On' }],
        modeLabel: 'Mode',
        modes: ['eco', 'normal'],
        tempLabel: 'Temp',
        levelLabel: 'Brightness',
        onSubmit: () => {},
      }),
      container,
    );

    expect(container.querySelector('select[name="schedule_action"]')).toBeNull();
    expect(container.querySelector('select[name="schedule_mode"]')).toBeNull();
    expect(container.querySelector('input[name="schedule_temperature"]')).toBeNull();
    expect(container.querySelector('input[name="schedule_level"]')).toBeNull();
    expect(container.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode')).toBe('ha');
    expect(container.querySelector('.schedule-btn-primary')?.textContent?.trim()).toBe('Start Timer');
    expect(container.querySelector('.schedule-active-banner')?.textContent).toContain('timer.desk_lamp');

    (container.querySelector('.schedule-cancel-link') as HTMLButtonElement).click();
    expect(hass.serviceCalls[1]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.desk_lamp' },
    });

    // renderButton quick-cancel also calls timer.cancel
    const btnContainer = document.createElement('div');
    render(
      freshCtrl.renderButton({
        hass,
        timerEntity: 'timer.desk_lamp',
        feedback: freshFeedback,
        onOpen: () => {},
      }),
      btnContainer,
    );
    expect(btnContainer.querySelector('.schedule-btn')?.textContent?.trim()).toBe('15m');
    (btnContainer.querySelector('.schedule-quick-cancel') as HTMLButtonElement).click();
    expect(hass.serviceCalls[2]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.desk_lamp' },
    });

    // cancelActive without feedback still sends timer.cancel with target
    freshCtrl.cancelActive(hass, 'timer.desk_lamp');
    expect(hass.serviceCalls[3]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.desk_lamp' },
    });

    // syncHaTimer clears tick interval when host disconnects without cancelling HA timer
    await Promise.resolve();
    freshFeedback.clear();
    freshCtrl.syncHaTimer(hass, 'timer.desk_lamp');
    freshHost.isConnected = false;
    freshCtrl.syncHaTimer(hass, 'timer.desk_lamp');
    const callsBefore = freshHost.requestUpdate.mock.calls.length;
    vi.advanceTimersByTime(3000);
    expect(freshHost.requestUpdate).toHaveBeenCalledTimes(callsBefore);
    expect(hass.serviceCalls).toHaveLength(4);
  });

  it('ScheduleTimerController keeps dialog open with error on timer.start rejection and falls back to browser mode when timer_entity missing', async () => {
    const host = {
      isConnected: true,
      requestUpdate: vi.fn(),
      dispatchEvent: vi.fn(),
    } as any;
    const ctrl = new ScheduleTimerController(host);
    const feedback = new ServiceFeedbackController(host);

    const failingHass = createMockHass({
      states: {
        'timer.desk_lamp': { entity_id: 'timer.desk_lamp', state: 'idle', attributes: {} },
        'light.desk': { entity_id: 'light.desk', state: 'on', attributes: {} },
      },
    });
    failingHass.callService = vi.fn().mockRejectedValue(new Error('boom'));

    ctrl.openDialog({ minutes: 5 });
    ctrl.startHaTimer(failingHass, 'timer.desk_lamp', 5, feedback);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();

    expect(ctrl.open).toBe(true);
    expect(feedback.error).toBe(true);

    // When timer_entity is missing from hass.states, renderDialog falls back to browser mode
    const container = document.createElement('div');
    render(
      ctrl.renderDialog({
        hass: failingHass,
        entity: failingHass.states['light.desk'],
        feedback,
        timerEntity: 'timer.does_not_exist',
        actions: [{ value: 'turn_off', label: 'Turn Off' }],
        levelLabel: 'Brightness',
        onSubmit: () => {},
      }),
      container,
    );

    expect(container.querySelector('select[name="schedule_action"]')).not.toBeNull();
    expect(container.querySelector('input[name="schedule_level"]')).not.toBeNull();
    expect(container.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode')).toBe('browser');
    expect(container.querySelector('.schedule-btn-primary')?.textContent?.trim()).toBe('Schedule Action');

    feedback.clear();
    ctrl.clear();
  });

  it('trims timer_entity and rejects prototype keys across all 6 ScheduleTimerController cards', async () => {
    const baseStates = {
      'timer.real': { entity_id: 'timer.real', state: 'idle', attributes: {} },
      'light.desk': { entity_id: 'light.desk', state: 'off', attributes: { friendly_name: 'Desk' } },
      'water_heater.boiler': {
        entity_id: 'water_heater.boiler',
        state: 'electric',
        attributes: { friendly_name: 'Boiler', temperature: 55, operation_list: ['off', 'electric'] },
      },
      'fan.bedroom': {
        entity_id: 'fan.bedroom',
        state: 'on',
        attributes: { friendly_name: 'Fan', percentage: 50, supported_features: 1 },
      },
      'cover.blinds': {
        entity_id: 'cover.blinds',
        state: 'open',
        attributes: { friendly_name: 'Blinds', current_position: 50, supported_features: 15 },
      },
      'media_player.tv': {
        entity_id: 'media_player.tv',
        state: 'playing',
        attributes: { friendly_name: 'TV' },
      },
      'switch.heater': {
        entity_id: 'switch.heater',
        state: 'on',
        attributes: { friendly_name: 'Heater' },
      },
    };

    const cards: Array<[string, Record<string, any>]> = [
      ['matte-light-card', { type: 'custom:matte-light-card', entity: 'light.desk', show_schedule: true }],
      ['matte-water-heater-card', { type: 'custom:matte-water-heater-card', entity: 'water_heater.boiler', show_schedule: true }],
      ['matte-fan-card', { type: 'custom:matte-fan-card', entity: 'fan.bedroom', show_schedule: true }],
      ['matte-cover-card', { type: 'custom:matte-cover-card', entity: 'cover.blinds', show_schedule: true }],
      ['matte-media-player-card', { type: 'custom:matte-media-player-card', entity: 'media_player.tv', show_schedule: true }],
      ['matte-control-tile', { type: 'custom:matte-control-tile', entity: 'switch.heater', show_schedule: true }],
    ];

    for (const [tag, cfg] of cards) {
      // Whitespace-padded real timer entity -> HA mode AND timer.start with trimmed entity_id
      const trimHass = createMockHass({ states: { ...baseStates } });
      const trimEl = await mountCard(tag, { ...cfg, timer_entity: '  timer.real  ' }, trimHass);
      (trimEl.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
      await trimEl.updateComplete;
      expect(
        trimEl.shadowRoot!.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode'),
        `${tag} dialog mode with padded timer_entity`,
      ).toBe('ha');
      (trimEl.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await trimEl.updateComplete;
      expect(trimHass.serviceCalls, `${tag} padded timer_entity call`).toContainEqual({
        domain: 'timer',
        service: 'start',
        data: { duration: '00:30:00' },
        target: { entity_id: 'timer.real' },
      });

      // Prototype key timer_entity -> browser mode AND never calls timer.start
      const protoHass = createMockHass({ states: { ...baseStates } });
      const protoEl = await mountCard(tag, { ...cfg, timer_entity: 'toString' }, protoHass);
      (protoEl.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement).click();
      await protoEl.updateComplete;
      expect(
        protoEl.shadowRoot!.querySelector('.schedule-form-hint')?.getAttribute('data-timer-mode'),
        `${tag} dialog mode with prototype timer_entity`,
      ).toBe('browser');
      (protoEl.shadowRoot!.querySelector('.schedule-btn-primary') as HTMLButtonElement).click();
      await protoEl.updateComplete;
      expect(
        protoHass.serviceCalls.filter((c) => c.domain === 'timer' && c.service === 'start'),
        `${tag} prototype timer_entity must not call timer.start`,
      ).toEqual([]);
      protoEl.remove();
      trimEl.remove();
    }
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
        'timer.sleep': { entity_id: 'timer.sleep', state: 'active', attributes: {} },
      },
    });
    throwingHass.callService = vi.fn(() => {
      throw new Error('WS disconnected');
    });

    expect(() => ctrl.cancelActive(throwingHass, 'timer.sleep')).not.toThrow();
    expect(host.requestUpdate).toHaveBeenCalled();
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
        'timer.sleep': { entity_id: 'timer.sleep', state: 'idle', attributes: {} },
        'light.desk': { entity_id: 'light.desk', state: 'on', attributes: {} },
      },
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
          timerEntity: 'timer.sleep',
          onSubmit: ({ minutes }) => ctrl.startHaTimer(hass, 'timer.sleep', minutes, feedback),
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

    expect(hass.callService).toHaveBeenCalledTimes(1);
    expect(trackSpy).toHaveBeenCalledTimes(1);
    expect(feedback.pending).toBe(false);
    expect(feedback.isInFlight).toBe(true);

    // Reject call -> dialog remains open and renders .schedule-error
    rejectCall(new Error('nope'));
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    renderDlg();

    expect(ctrl.open).toBe(true);
    expect(feedback.isInFlight).toBe(false);
    expect(container.querySelector('.schedule-error')).not.toBeNull();
    feedback.clear();
    ctrl.clear();
  });
});
