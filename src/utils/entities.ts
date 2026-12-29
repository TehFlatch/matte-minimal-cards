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

const DYNAMIC_LOCK_ICONS = new Set([
  'mdi:lock',
  'mdi:lock-open',
  'mdi:lock-open-variant',
  'mdi:lock-open-outline',
  'mdi:lock-outline',
  'mdi:lock-alert',
  'mdi:lock-clock',
]);

export function getLockIcon(state: string | undefined): string {
  const s = String(state ?? '').toLowerCase();
  switch (s) {
    case 'locked':
      return 'mdi:lock';
    case 'jammed':
      return 'mdi:lock-alert';
    case 'locking':
    case 'unlocking':
    case 'opening':
      return 'mdi:lock-clock';
    default:
      return 'mdi:lock-open-variant';
  }
}

export function getLockAccentKey(state: string | undefined): 'green' | 'amber' | 'red' {
  const s = String(state ?? '').toLowerCase();
  if (s === 'locked') return 'green';
  if (s === 'locking' || s === 'unlocking' || s === 'opening') return 'amber';
  return 'red';
}

const OPENING_ICON_PAIRS: Record<string, { open: string; closed: string }> = {
  door: { open: 'mdi:door-open', closed: 'mdi:door-closed' },
  opening: { open: 'mdi:door-open', closed: 'mdi:door-closed' },
  garage_door: { open: 'mdi:garage-open', closed: 'mdi:garage' },
  garage: { open: 'mdi:garage-open', closed: 'mdi:garage' },
  window: { open: 'mdi:window-open-variant', closed: 'mdi:window-closed-variant' },
  shutter: { open: 'mdi:window-shutter-open', closed: 'mdi:window-shutter' },
};

const DYNAMIC_OPENING_ICONS = new Set([
  ...Object.values(OPENING_ICON_PAIRS).flatMap((p) => [p.open, p.closed]),
  'mdi:door',
  'mdi:window-open',
  'mdi:window-closed',
  'mdi:garage-variant',
  'mdi:garage-open-variant',
]);

export function getOpeningIcon(
  deviceClass: string | undefined,
  state: string | undefined,
): string | null {
  const dc = String(deviceClass ?? '').toLowerCase();
  const pair = OPENING_ICON_PAIRS[dc];
  if (!pair) return null;
  const s = String(state ?? '').toLowerCase();
  return s === 'on' || s === 'open' || s === 'opening' ? pair.open : pair.closed;
}

export function resolveEntityIcon(
  entityId: string | undefined,
  state: string | undefined,
  configuredIcon: string | undefined,
  fallbackIcon: string,
  deviceClass?: string,
): string {
  const icon = configuredIcon?.trim();
  if (entityId?.startsWith('lock.')) {
    if (!icon || DYNAMIC_LOCK_ICONS.has(icon)) {
      return getLockIcon(state);
    }
    return icon;
  }
  const domain = entityId?.split('.')[0];
  if (domain === 'binary_sensor' || domain === 'cover') {
    const openingIcon = getOpeningIcon(deviceClass, state);
    if (openingIcon && (!icon || DYNAMIC_OPENING_ICONS.has(icon))) {
      return openingIcon;
    }
  }
  return icon || fallbackIcon;
}

export {
  formatMinutes as formatMinutesDuration,
  formatTimeRemainingEntity,
} from './time';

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
