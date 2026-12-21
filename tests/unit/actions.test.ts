import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatRelativeTime,
  formatSecondaryInfo,
  hasAction,
  toggleEntity,
} from '../../src/utils/actions';
import { createMockHass } from '../helpers/mock-hass';

describe('actions utilities', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('fireHaptic dispatches composed haptic event with default light', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    const spy = vi.fn();
    document.body.addEventListener('haptic', spy);

    fireHaptic(el);
    fireHaptic(el, 'warning');

    expect((spy.mock.calls[0][0] as CustomEvent).detail).toBe('light');
    expect((spy.mock.calls[1][0] as CustomEvent).detail).toBe('warning');
  });

  it('formatRelativeTime handles all time ranges and invalid input', () => {
    vi.useFakeTimers();
    const now = new Date('2026-06-01T12:00:00Z');
    vi.setSystemTime(now);

    expect(formatRelativeTime()).toBe('');
    expect(formatRelativeTime('not-a-date')).toBe('');
    expect(formatRelativeTime(new Date(now.getTime() - 3_000).toISOString())).toBe('Just now');
    expect(formatRelativeTime(new Date(now.getTime() - 25_000).toISOString())).toBe('25s ago');
    expect(formatRelativeTime(new Date(now.getTime() - 5 * 60_000).toISOString())).toBe('5m ago');
    expect(formatRelativeTime(new Date(now.getTime() - 3 * 3600_000).toISOString())).toBe('3h ago');
    expect(formatRelativeTime(new Date(now.getTime() - 4 * 86400_000).toISOString())).toBe('4d ago');
  });

  it('formatSecondaryInfo handles none, last-changed, last-updated, and fallback', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-01T12:00:00Z'));

    const entity = {
      entity_id: 'light.a',
      state: 'on',
      attributes: {},
      last_changed: '2026-06-01T11:55:00Z',
      last_updated: '2026-06-01T11:58:00Z',
    };

    expect(formatSecondaryInfo(entity, 'none', 'On')).toBe('');
    expect(formatSecondaryInfo(entity, 'state', 'On')).toBe('On');
    expect(formatSecondaryInfo(entity, undefined, 'On')).toBe('On');
    expect(formatSecondaryInfo(entity, 'last-changed', 'On')).toBe('5m ago');
    expect(formatSecondaryInfo(entity, 'last-updated', 'On')).toBe('2m ago');
    expect(formatSecondaryInfo({ entity_id: 'light.b', state: 'off', attributes: {} }, 'last-changed', 'Off')).toBe('Off');
  });

  it('toggleEntity calls the expected service for every domain', () => {
    const hass = createMockHass({
      states: {
        'lock.front': { entity_id: 'lock.front', state: 'locked', attributes: {} },
        'lock.back': { entity_id: 'lock.back', state: 'unlocked', attributes: {} },
        'cover.blind': { entity_id: 'cover.blind', state: 'open', attributes: {} },
        'vacuum.bot': { entity_id: 'vacuum.bot', state: 'cleaning', attributes: {} },
        'vacuum.idle': { entity_id: 'vacuum.idle', state: 'docked', attributes: {} },
        'climate.ac': { entity_id: 'climate.ac', state: 'off', attributes: {} },
        'water_heater.boiler': { entity_id: 'water_heater.boiler', state: 'electric', attributes: {} },
      },
    });

    toggleEntity(hass, 'lock.front');
    toggleEntity(hass, 'lock.back');
    toggleEntity(hass, 'cover.blind');
    toggleEntity(hass, 'vacuum.bot');
    toggleEntity(hass, 'vacuum.idle');
    toggleEntity(hass, 'scene.movie');
    toggleEntity(hass, 'script.bedtime');
    toggleEntity(hass, 'button.reboot');
    toggleEntity(hass, 'input_button.ping');
    toggleEntity(hass, 'climate.ac');
    toggleEntity(hass, 'water_heater.boiler');
    toggleEntity(hass, 'light.desk');
    toggleEntity(hass, 'switch.plug');
    toggleEntity(hass, 'fan.ceiling');
    toggleEntity(hass, 'input_boolean.guest');
    toggleEntity(hass, 'media_player.tv');
    toggleEntity(hass, 'custom_domain.thing');

    expect(hass.serviceCalls).toEqual([
      { domain: 'lock', service: 'unlock', data: { entity_id: 'lock.front' }, target: undefined },
      { domain: 'lock', service: 'lock', data: { entity_id: 'lock.back' }, target: undefined },
      { domain: 'cover', service: 'toggle', data: { entity_id: 'cover.blind' }, target: undefined },
      { domain: 'vacuum', service: 'return_to_base', data: { entity_id: 'vacuum.bot' }, target: undefined },
      { domain: 'vacuum', service: 'start', data: { entity_id: 'vacuum.idle' }, target: undefined },
      { domain: 'scene', service: 'turn_on', data: { entity_id: 'scene.movie' }, target: undefined },
      { domain: 'script', service: 'turn_on', data: { entity_id: 'script.bedtime' }, target: undefined },
      { domain: 'button', service: 'press', data: { entity_id: 'button.reboot' }, target: undefined },
      { domain: 'input_button', service: 'press', data: { entity_id: 'input_button.ping' }, target: undefined },
      { domain: 'climate', service: 'turn_on', data: { entity_id: 'climate.ac' }, target: undefined },
      { domain: 'water_heater', service: 'turn_off', data: { entity_id: 'water_heater.boiler' }, target: undefined },
      { domain: 'light', service: 'toggle', data: { entity_id: 'light.desk' }, target: undefined },
      { domain: 'switch', service: 'toggle', data: { entity_id: 'switch.plug' }, target: undefined },
      { domain: 'fan', service: 'toggle', data: { entity_id: 'fan.ceiling' }, target: undefined },
      { domain: 'input_boolean', service: 'toggle', data: { entity_id: 'input_boolean.guest' }, target: undefined },
      { domain: 'media_player', service: 'toggle', data: { entity_id: 'media_player.tv' }, target: undefined },
      { domain: 'homeassistant', service: 'toggle', data: { entity_id: 'custom_domain.thing' }, target: undefined },
    ]);
  });

  it('hasAction returns true only for actionable configs', () => {
    expect(hasAction()).toBe(false);
    expect(hasAction({ action: 'none' })).toBe(false);
    expect(hasAction({ action: 'toggle' })).toBe(true);
  });

  it('executeAction handles more-info, toggle, navigate, url, call-service, and confirmation', () => {
    const node = document.createElement('div');
    document.body.appendChild(node);
    const hass = createMockHass();

    const moreInfoSpy = vi.fn();
    document.body.addEventListener('hass-more-info', moreInfoSpy);
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);

    executeAction(node, hass, { action: 'none' }, 'light.a');
    executeAction(node, hass, { action: 'more-info' }, 'light.a');
    expect(moreInfoSpy).toHaveBeenCalledTimes(1);

    executeAction(node, hass, { action: 'toggle' }, 'light.a');
    expect(hass.serviceCalls[0]).toMatchObject({ domain: 'light', service: 'toggle', data: { entity_id: 'light.a' } });

    executeAction(node, hass, { action: 'url', url_path: 'https://example.com' });
    expect(openSpy).toHaveBeenCalledWith('https://example.com', '_blank', 'noopener');

    executeAction(
      node,
      hass,
      { action: 'perform-action', perform_action: 'notify.mobile', data: { message: 'hi' } },
      'light.a',
    );
    expect(hass.serviceCalls[1]).toMatchObject({
      domain: 'notify',
      service: 'mobile',
      data: { message: 'hi', entity_id: 'light.a' },
    });

    executeAction(
      node,
      hass,
      { action: 'call-service', service: 'light.turn_on', target: { area_id: 'living' } },
    );
    expect(hass.serviceCalls[2]).toMatchObject({
      domain: 'light',
      service: 'turn_on',
      data: {},
      target: { area_id: 'living' },
    });

    // Confirmation via window.confirm cancelled
    executeAction(node, hass, { action: 'toggle', confirmation: { text: 'Sure?' } }, 'light.b');
    expect(confirmSpy).toHaveBeenCalledWith('Sure?');
    expect(hass.serviceCalls).toHaveLength(3);

    // Confirmation via callback
    const onConfirm = vi.fn();
    executeAction(
      node,
      hass,
      { action: 'toggle', confirmation: { text: 'Toggle it?' } },
      'light.b',
      'light',
      { onConfirm },
    );
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onConfirm.mock.calls[0][0]).toBe('Toggle it?');
    onConfirm.mock.calls[0][1]();
    expect(hass.serviceCalls).toHaveLength(4);
  });

  it('ActionGestureController supports tap, hold, move cancel, double-tap, contextmenu, and keyboard', () => {
    vi.useFakeTimers();
    const onTap = vi.fn();
    const onHold = vi.fn();
    const onDoubleTap = vi.fn();

    const ctrl = new ActionGestureController({
      onTap,
      onHold,
      onDoubleTap,
      hasTap: () => true,
      hasHold: () => true,
      hasDoubleTap: () => true,
    });

    // Hold triggers after 500ms and swallows next click
    ctrl.onPointerDown({ button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 } as PointerEvent);
    vi.advanceTimersByTime(500);
    expect(onHold).toHaveBeenCalledTimes(1);
    const stopPropagation = vi.fn();
    ctrl.onClick({ stopPropagation } as unknown as Event);
    expect(stopPropagation).toHaveBeenCalledTimes(1);
    expect(onTap).not.toHaveBeenCalled();

    // Pointer move > 10px cancels hold
    ctrl.onPointerDown({ button: 0, pointerType: 'touch', clientX: 0, clientY: 0 } as PointerEvent);
    ctrl.onPointerMove({ clientX: 20, clientY: 0 } as PointerEvent);
    vi.advanceTimersByTime(600);
    expect(onHold).toHaveBeenCalledTimes(1);

    // Single tap fires after 240ms debounce
    ctrl.onClick({ stopPropagation: vi.fn() } as unknown as Event);
    expect(onTap).not.toHaveBeenCalled();
    vi.advanceTimersByTime(240);
    expect(onTap).toHaveBeenCalledTimes(1);

    // Double tap fires immediately on 2nd click within 240ms
    ctrl.onClick({ stopPropagation: vi.fn() } as unknown as Event);
    ctrl.onClick({ stopPropagation: vi.fn() } as unknown as Event);
    expect(onDoubleTap).toHaveBeenCalledTimes(1);
    expect(onTap).toHaveBeenCalledTimes(1);

    // Right-click contextmenu triggers hold
    const preventDefault = vi.fn();
    ctrl.onContextMenu({ preventDefault } as unknown as Event);
    expect(preventDefault).toHaveBeenCalledTimes(1);
    expect(onHold).toHaveBeenCalledTimes(2);

    // Enter & Space trigger tap
    ctrl.onKeyDown({ key: 'Enter', preventDefault: vi.fn() } as unknown as KeyboardEvent);
    ctrl.onKeyDown({ key: ' ', preventDefault: vi.fn() } as unknown as KeyboardEvent);
    expect(onTap).toHaveBeenCalledTimes(3);

    ctrl.clear();
  });
});
