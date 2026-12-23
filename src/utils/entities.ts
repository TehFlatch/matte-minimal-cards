import type { HassEntity } from '../types';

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

export function defineCustomElement(
  tag: string,
  ctor: CustomElementConstructor,
): void {
  if (!customElements.get(tag)) {
    customElements.define(tag, ctor);
  }
}
