import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  capitalizeState,
  defineCustomElement,
  getLockAccentKey,
  getLockIcon,
  getOpeningIcon,
  isEntityUnavailable,
  isNumericState,
  resolveEntityIcon,
  shouldUpdateForHass,
} from '../../src/utils/entities';
import {
  downsamplePoints,
  fetchEntityHistory,
  SparklineController,
} from '../../src/utils/history';
import {
  OptimisticToggleController,
  RelativeTimeTicker,
  ServiceFeedbackController,
} from '../../src/utils/feedback';
import { emitConfigChanged } from '../../src/utils/editor';
import { createMockHass } from '../helpers/mock-hass';

function makeHost(isConnected = true) {
  return {
    isConnected,
    requestUpdate: vi.fn(),
    dispatchEvent: vi.fn(),
  } as any;
}

describe('shared entities utils', () => {
  it('checks entity availability and numeric states accurately', () => {
    expect(isEntityUnavailable(undefined)).toBe(true);
    expect(isEntityUnavailable({ entity_id: 'a.b', state: 'unavailable', attributes: {} })).toBe(true);
    expect(isEntityUnavailable({ entity_id: 'a.b', state: 'unknown', attributes: {} })).toBe(true);
    expect(isEntityUnavailable({ entity_id: 'a.b', state: '21.5', attributes: {} })).toBe(false);

    expect(isNumericState(undefined)).toBe(false);
    expect(isNumericState({ entity_id: 'a.b', state: '', attributes: {} })).toBe(false);
    expect(isNumericState({ entity_id: 'a.b', state: 'unavailable', attributes: {} })).toBe(false);
    expect(isNumericState({ entity_id: 'a.b', state: 'heat', attributes: {} })).toBe(false);
    expect(isNumericState({ entity_id: 'a.b', state: '22.4', attributes: {} })).toBe(true);
  });

  it('capitalizes snake_case state labels', () => {
    expect(capitalizeState('fan_only')).toBe('Fan only');
    expect(capitalizeState('heating')).toBe('Heating');
  });

  it('safely registers custom elements only once', () => {
    const tag = 'matte-test-unique-el';
    class DummyEl extends HTMLElement {}
    defineCustomElement(tag, DummyEl);
    expect(customElements.get(tag)).toBe(DummyEl);
    expect(() => defineCustomElement(tag, DummyEl)).not.toThrow();
  });

  it('maps lock states to icons and swaps generic lock icons dynamically', () => {
    expect(getLockIcon('locked')).toBe('mdi:lock');
    expect(getLockIcon('unlocked')).toBe('mdi:lock-open-variant');
    expect(getLockIcon('jammed')).toBe('mdi:lock-alert');
    expect(getLockIcon('locking')).toBe('mdi:lock-clock');
    expect(getLockIcon('unlocking')).toBe('mdi:lock-clock');

    expect(getLockAccentKey('locked')).toBe('green');
    expect(getLockAccentKey('locking')).toBe('amber');
    expect(getLockAccentKey('unlocking')).toBe('amber');
    expect(getLockAccentKey('opening')).toBe('amber');
    expect(getLockAccentKey('unlocked')).toBe('red');
    expect(getLockAccentKey('jammed')).toBe('red');

    expect(resolveEntityIcon('lock.front', 'locked', undefined, 'mdi:lightbulb')).toBe('mdi:lock');
    expect(resolveEntityIcon('lock.front', 'unlocked', 'mdi:lock', 'mdi:lightbulb')).toBe('mdi:lock-open-variant');
    expect(resolveEntityIcon('lock.front', 'jammed', 'mdi:lock-open', 'mdi:lightbulb')).toBe('mdi:lock-alert');
    expect(resolveEntityIcon('lock.front', 'unlocked', 'mdi:door', 'mdi:lightbulb')).toBe('mdi:door');
    expect(resolveEntityIcon('light.desk', 'on', undefined, 'mdi:lightbulb')).toBe('mdi:lightbulb');

    expect(getOpeningIcon('door', 'on')).toBe('mdi:door-open');
    expect(getOpeningIcon('door', 'off')).toBe('mdi:door-closed');
    expect(getOpeningIcon('garage_door', 'open')).toBe('mdi:garage-open');
    expect(getOpeningIcon('garage_door', 'closed')).toBe('mdi:garage');
    expect(getOpeningIcon('window', 'on')).toBe('mdi:window-open-variant');
    expect(getOpeningIcon('window', 'off')).toBe('mdi:window-closed-variant');
    expect(getOpeningIcon('motion', 'on')).toBeNull();

    expect(
      resolveEntityIcon('binary_sensor.front_door', 'off', 'mdi:door-open', 'mdi:lightbulb', 'door'),
    ).toBe('mdi:door-closed');
    expect(
      resolveEntityIcon('binary_sensor.front_door', 'on', 'mdi:shield', 'mdi:lightbulb', 'door'),
    ).toBe('mdi:shield');
  });
});

describe('shared history utils', () => {
  it('downsamples point arrays to maxPoints while keeping short arrays intact', () => {
    const short = [1, 2, 3];
    expect(downsamplePoints(short, 24)).toEqual([1, 2, 3]);

    const long = Array.from({ length: 100 }, (_, i) => i);
    const sampled = downsamplePoints(long, 10);
    expect(sampled).toHaveLength(10);
    expect(sampled[0]).toBe(0);
    expect(sampled[sampled.length - 1]).toBe(99);
  });

  it('calls history/history_during_period via fetchEntityHistory', async () => {
    const hass = createMockHass();
    const start = new Date('2026-01-01T00:00:00Z');
    const end = new Date('2026-01-01T12:00:00Z');
    await fetchEntityHistory(hass, ['sensor.temp'], start, end);
    expect(hass.wsCalls[0]).toEqual({
      type: 'history/history_during_period',
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: ['sensor.temp'],
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    });
  });

  it('SparklineController fetches, caches, respects requireNumeric, and resets cleanly', async () => {
    const host = makeHost();
    const ctrl = new SparklineController(host);
    const hass = createMockHass({
      states: {
        'sensor.temp': { entity_id: 'sensor.temp', state: '20.5', attributes: {} },
        'sensor.text': { entity_id: 'sensor.text', state: 'ok', attributes: {} },
      },
      wsOverrides: {
        historySeries: {
          'sensor.temp': [{ s: '20' }, { s: '21' }, { s: '22' }],
        },
      },
    });

    await ctrl.maybeFetch(hass, 'sensor.text', 12, { requireNumeric: true });
    expect(hass.wsCalls).toHaveLength(0);

    await ctrl.maybeFetch(hass, 'sensor.temp', 12, { requireNumeric: true });
    expect(ctrl.points).toEqual([20, 21, 22]);
    expect(ctrl.loading).toBe(false);
    expect(hass.wsCalls).toHaveLength(1);

    // Cached within TTL
    await ctrl.maybeFetch(hass, 'sensor.temp', 12, { requireNumeric: true });
    expect(hass.wsCalls).toHaveLength(1);

    ctrl.reset();
    expect(ctrl.points).toEqual([]);
    await ctrl.maybeFetch(hass, 'sensor.temp', 12, { requireNumeric: true });
    expect(hass.wsCalls).toHaveLength(2);
  });
});

describe('shared feedback & editor helpers', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('RelativeTimeTicker ticks only while connected and mode requires relative time', () => {
    vi.useFakeTimers();
    const host = makeHost(true);
    const ticker = new RelativeTimeTicker(host, 1000);

    ticker.sync('state');
    vi.advanceTimersByTime(3000);
    expect(host.requestUpdate).not.toHaveBeenCalled();

    ticker.sync('last-changed');
    vi.advanceTimersByTime(2500);
    expect(host.requestUpdate).toHaveBeenCalledTimes(2);

    ticker.clear();
    vi.advanceTimersByTime(3000);
    expect(host.requestUpdate).toHaveBeenCalledTimes(2);
  });

  it('ServiceFeedbackController.callService & OptimisticToggleController.callService fire haptic and forward target', () => {
    const host = makeHost();
    const feedback = new ServiceFeedbackController(host);
    const optimistic = new OptimisticToggleController(host);
    const hass = createMockHass();
    const entity = { entity_id: 'light.test', state: 'off', attributes: {} };

    feedback.callService(hass, 'climate', 'set_hvac_mode', { entity_id: 'climate.ac', hvac_mode: 'cool' }, 'selection');
    expect(hass.serviceCalls[0]).toEqual({
      domain: 'climate',
      service: 'set_hvac_mode',
      data: { entity_id: 'climate.ac', hvac_mode: 'cool' },
      target: undefined,
    });
    expect(host.dispatchEvent).toHaveBeenCalledTimes(1);

    feedback.callService(hass, 'timer', 'cancel', undefined, 'warning', { entity_id: 'timer.desk' });
    expect(hass.serviceCalls[1]).toEqual({
      domain: 'timer',
      service: 'cancel',
      data: {},
      target: { entity_id: 'timer.desk' },
    });

    optimistic.callService(true, entity, feedback, hass, 'light', 'toggle', { entity_id: 'light.test' }, 'light');
    expect(optimistic.value).toBe(true);
    expect(hass.serviceCalls[2]).toEqual({
      domain: 'light',
      service: 'toggle',
      data: { entity_id: 'light.test' },
      target: undefined,
    });

    optimistic.callService(false, { ...entity, state: 'on' }, feedback, hass, 'light', 'toggle', undefined, 'light', { entity_id: 'light.test' });
    expect(optimistic.value).toBe(false);
    expect(hass.serviceCalls[3]).toEqual({
      domain: 'light',
      service: 'toggle',
      data: {},
      target: { entity_id: 'light.test' },
    });

    optimistic.clear();
    feedback.clear();
  });

  it('emitConfigChanged dispatches bubbling composed config-changed event', () => {
    const el = document.createElement('div');
    const listener = vi.fn();
    el.addEventListener('config-changed', listener);
    emitConfigChanged(el, { type: 'custom:matte-room-card', name: 'Test' });
    expect(listener).toHaveBeenCalledTimes(1);
    const ev = listener.mock.calls[0][0] as CustomEvent;
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({ config: { type: 'custom:matte-room-card', name: 'Test' } });
  });

  it('shouldUpdateForHass skips unrelated entity updates and allows watched, theme, or non-hass changes', () => {
    const light = { entity_id: 'light.desk', state: 'on', attributes: {} };
    const other = { entity_id: 'sensor.other', state: '10', attributes: {} };
    const oldHass = createMockHass({
      states: { 'light.desk': light, 'sensor.other': other },
      themes: { darkMode: true },
    });
    const sameRefHass = {
      ...oldHass,
      states: { ...oldHass.states, 'sensor.other': { ...other, state: '11' } },
    };

    // Unrelated entity changed -> false
    expect(
      shouldUpdateForHass(new Map([['hass', oldHass]]), sameRefHass, ['light.desk']),
    ).toBe(false);

    // Watched entity changed -> true
    const watchedChangedHass = {
      ...oldHass,
      states: { ...oldHass.states, 'light.desk': { ...light, state: 'off' } },
    };
    expect(
      shouldUpdateForHass(new Map([['hass', oldHass]]), watchedChangedHass, ['light.desk']),
    ).toBe(true);

    // Theme changed -> true
    const themeChangedHass = {
      ...oldHass,
      themes: { darkMode: false },
    };
    expect(
      shouldUpdateForHass(new Map([['hass', oldHass]]), themeChangedHass, ['light.desk']),
    ).toBe(true);

    // Non-hass property changed -> true
    expect(
      shouldUpdateForHass(new Map([['_config', {}]]), sameRefHass, ['light.desk']),
    ).toBe(true);
  });
});
