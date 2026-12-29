import type { PropertyValues } from 'lit';
import type { HassEntity, HomeAssistant } from '../types';

export const HAZARD_BINARY_CLASSES = new Set([
  'moisture',
  'smoke',
  'gas',
  'safety',
  'problem',
  'tamper',
]);

export const OPENING_BINARY_CLASSES = new Set([
  'door',
  'window',
  'garage_door',
  'opening',
]);

export const MOTION_BINARY_CLASSES = new Set([
  'motion',
  'occupancy',
  'presence',
]);

export function isEntityUnavailable(entity: HassEntity | undefined): boolean {
  return !entity || entity.state === 'unavailable' || entity.state === 'unknown';
}

export function isNumericState(entity: HassEntity | undefined): boolean {
  return (
    !isEntityUnavailable(entity) &&
    entity!.state !== '' &&
    !Number.isNaN(Number(entity!.state))
  );
}

export function capitalizeState(value: string): string {
  return value.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
}

/**
 * Formats a remaining duration in minutes as hours and minutes
 * (e.g. 90 -> "1h 30min", 60 -> "1h", 45 -> "45min").
 */
export function formatMinutesDuration(minutes: number): string {
  if (!Number.isFinite(minutes)) return '';
  const total = Math.round(minutes);
  if (total <= 0) return '';
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}min`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}min`;
}

/**
 * Formats a Home Assistant remaining-time / completion-time entity into
 * human-readable hours & minutes (e.g. "1h 20min", "45min", "1h").
 * Supports numeric durations (min/s/h), ISO 8601 finish timestamps, and HH:MM(:SS) strings.
 */
export function formatTimeRemainingEntity(entity: HassEntity | undefined): string {
  if (!entity || isEntityUnavailable(entity)) return '';
  const raw = entity.state.trim();
  if (!raw) return '';

  const num = Number(raw);
  if (!Number.isNaN(num)) {
    const unit = String(entity.attributes?.unit_of_measurement ?? '').trim().toLowerCase();
    let minutes = num;
    if (unit === 's' || unit === 'sec' || unit === 'secs' || unit === 'second' || unit === 'seconds') {
      minutes = num / 60;
    } else if (unit === 'h' || unit === 'hr' || unit === 'hrs' || unit === 'hour' || unit === 'hours') {
      minutes = num * 60;
    }
    return formatMinutesDuration(minutes);
  }

  // ISO 8601 finish timestamp (e.g. "2026-12-27T21:16:00+00:00" or device_class: timestamp)
  if (
    entity.attributes?.device_class === 'timestamp' ||
    /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(raw)
  ) {
    const targetMs = Date.parse(raw);
    if (!Number.isNaN(targetMs)) {
      const diffMs = targetMs - Date.now();
      if (diffMs <= 0) return '';
      return formatMinutesDuration(Math.ceil(diffMs / 60_000));
    }
  }

  // HH:MM or HH:MM:SS duration string
  const hms = raw.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (hms) {
    const totalMins = Number(hms[1]) * 60 + Number(hms[2]) + (hms[3] ? Math.round(Number(hms[3]) / 60) : 0);
    return formatMinutesDuration(totalMins);
  }

  return raw;
}

export function defineCustomElement(
  tag: string,
  ctor: CustomElementConstructor,
): void {
  if (!customElements.get(tag)) {
    customElements.define(tag, ctor);
  }
}

/**
 * Guard for Lit `shouldUpdate(changedProps)` that skips re-renders when only
 * `hass` changed and none of the card's watched entities (or themes/locale)
 * changed reference.
 */
export function shouldUpdateForHass(
  changedProps: PropertyValues,
  newHass: HomeAssistant | undefined,
  entityIds: Iterable<string | undefined | null>,
): boolean {
  if (changedProps.size > 1 || !changedProps.has('hass')) {
    return true;
  }
  const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
  if (!oldHass || !newHass) return true;
  if (oldHass.themes !== newHass.themes || oldHass.locale !== newHass.locale) {
    return true;
  }
  const oldStates = oldHass.states;
  const newStates = newHass.states;
  if (!oldStates || !newStates) return true;

  for (const rawId of entityIds) {
    if (typeof rawId !== 'string') continue;
    const id = rawId.trim();
    if (!id) continue;
    if (oldStates[id] !== newStates[id]) return true;
  }
  return false;
}
