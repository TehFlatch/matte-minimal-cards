export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed?: string;
  last_updated?: string;
}

export type HapticType =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'selection'
  | 'success'
  | 'warning'
  | 'failure';

export interface ActionConfig {
  action:
    | 'more-info'
    | 'toggle'
    | 'navigate'
    | 'url'
    | 'call-service'
    | 'perform-action'
    | 'none';
  entity?: string;
  navigation_path?: string;
  url_path?: string;
  service?: string;
  perform_action?: string;
  service_data?: Record<string, any>;
  data?: Record<string, any>;
  target?: Record<string, any>;
  confirmation?: { text?: string } | boolean;
}

export type SecondaryInfoMode =
  | 'state'
  | 'last-changed'
  | 'last-updated'
  | 'none';

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  /** Ephemeral (changes on device re-add in HA). Use only for read-only runtime lookup — never store in config, editors, service calls, or triggers. */
  device_id?: string | null;
  name?: string | null;
  area_id?: string | null;
  entity_category?: 'config' | 'diagnostic' | null;
  hidden?: boolean | null;
  disabled?: boolean | null;
}

export interface HassDeviceRegistryEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  area_id?: string | null;
}

export interface HassAreaRegistryEntry {
  area_id: string;
  name: string;
  icon?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  devices?: Record<string, HassDeviceRegistryEntry>;
  areas?: Record<string, HassAreaRegistryEntry>;
  config?: {
    version?: string;
    unit_system?: {
      temperature?: string;
    };
  };
  user?: {
    is_admin?: boolean;
  };
  themes?: Record<string, any>;
  locale?: Record<string, any>;
  callService: (
    domain: string,
    service: string,
    data?: Record<string, any>,
    target?: Record<string, any>,
  ) => Promise<void>;
  callWS: <T = any>(msg: Record<string, any>) => Promise<T>;
  callApi?: <T = any>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    path: string,
    parameters?: Record<string, any>,
  ) => Promise<T>;
}

export function fireMoreInfo(node: HTMLElement, entityId: string) {
  node.dispatchEvent(
    new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId },
    }),
  );
}

export function navigateTo(target?: string) {
  const clean = target?.trim();
  if (!clean) return;
  let path = clean;
  if (!path.startsWith('/')) {
    const base = window.location.pathname.split('/').filter(Boolean)[0] || 'lovelace';
    path = `/${base}/${path}`;
  }
  history.pushState(null, '', path);
  window.dispatchEvent(new CustomEvent('location-changed', { bubbles: true, composed: true }));
}

export const ACCENTS: Record<string, { hex: string; bg: string; border: string }> = {
  amber: { hex: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)', border: 'rgba(245, 158, 11, 0.40)' },
  blue: { hex: '#60A5FA', bg: 'rgba(96, 165, 250, 0.18)', border: 'rgba(96, 165, 250, 0.45)' },
  cyan: { hex: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)', border: 'rgba(56, 189, 248, 0.45)' },
  green: { hex: '#34D399', bg: 'rgba(52, 211, 153, 0.16)', border: 'rgba(52, 211, 153, 0.40)' },
  red: { hex: '#F87171', bg: 'rgba(248, 113, 113, 0.18)', border: 'rgba(248, 113, 113, 0.45)' },
};

export type ColorValue = string | [number, number, number];

function clampChannel(n: number): number {
  return Math.min(255, Math.max(0, Math.round(n)));
}

/** Parse an RGB tuple, hex string (#RGB/#RRGGBB), or rgb(...) string into [r, g, b]. */
export function parseRgb(
  color: ColorValue | undefined,
  fallback: [number, number, number],
): [number, number, number] {
  if (Array.isArray(color) && color.length >= 3) {
    const [r, g, b] = color.map(Number);
    if (![r, g, b].some(Number.isNaN)) {
      return [clampChannel(r), clampChannel(g), clampChannel(b)];
    }
  }
  if (typeof color === 'string') {
    const s = color.trim();
    const hex3 = /^#([0-9a-f]{3})$/i.exec(s);
    if (hex3) {
      const [r, g, b] = hex3[1].split('').map((c) => parseInt(c + c, 16));
      return [r, g, b];
    }
    const hex6 = /^#([0-9a-f]{6})$/i.exec(s);
    if (hex6) {
      const h = hex6[1];
      return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16),
      ];
    }
    const rgbMatch = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(s);
    if (rgbMatch) {
      return [
        clampChannel(Number(rgbMatch[1])),
        clampChannel(Number(rgbMatch[2])),
        clampChannel(Number(rgbMatch[3])),
      ];
    }
  }
  return fallback;
}

/** Convert an [r, g, b] tuple to a #RRGGBB hex string. */
export function rgbToHex([r, g, b]: [number, number, number]): string {
  const toHex = (v: number) => clampChannel(v).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Format an [r, g, b] tuple with alpha as an rgba() CSS string. */
export function rgba([r, g, b]: [number, number, number], alpha: number): string {
  return `rgba(${clampChannel(r)}, ${clampChannel(g)}, ${clampChannel(b)}, ${alpha})`;
}

/** Linearly interpolate between two [r, g, b] tuples by t clamped to [0, 1]. */
export function interpolateRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  const k = Math.min(1, Math.max(0, t));
  return [
    clampChannel(a[0] + (b[0] - a[0]) * k),
    clampChannel(a[1] + (b[1] - a[1]) * k),
    clampChannel(a[2] + (b[2] - a[2]) * k),
  ];
}

/** Compute the exact horizontal center of an <input type="range"> thumb (default 16px wide). */
export function sliderThumbPos(pct: number, thumbSize = 16): string {
  const p = Math.min(100, Math.max(0, pct));
  const half = thumbSize / 2;
  const offset = half - (thumbSize * p) / 100;
  return offset >= 0
    ? `calc(${p.toFixed(2)}% + ${offset.toFixed(2)}px)`
    : `calc(${p.toFixed(2)}% - ${Math.abs(offset).toFixed(2)}px)`;
}

/** CSS vars for an edge-clamped drag tooltip anchored proportionally along [0%, 100%]. */
export function sliderBubbleVars(pct: number): string {
  const p = Math.min(100, Math.max(0, pct));
  return `--mm-bubble-left:${p.toFixed(2)}%;--mm-bubble-x:-${p.toFixed(2)}%;`;
}

/** Unified active card border, subtle background wash, and soft glow for device control cards. */
export function activeCardStyle(
  rgb: [number, number, number],
  hex?: string,
): string {
  const h = hex || rgbToHex(rgb);
  return `border-color:${rgba(rgb, 0.42)};background:color-mix(in srgb, ${h} 6%, var(--mm-bg));box-shadow:0 0 18px ${rgba(rgb, 0.16)};`;
}

/**
 * Canonical active circular icon style: solid 18% tint, matching accent outline,
 * and uniform 14px glow (35% opacity).
 */
export function activeIconStyle(
  rgb: [number, number, number],
  colorHex?: string,
): string {
  const hex = colorHex || rgbToHex(rgb);
  return `background:${rgba(rgb, 0.18)};color:${hex};border-color:${hex};box-shadow:0 0 14px ${rgba(rgb, 0.35)};`;
}

/** Theme-adaptive accent text color that stays vibrant on dark themes and readable on light themes. */
export function accentTextColor(hex: string): string {
  return `color-mix(in srgb, ${hex} 82%, var(--mm-text))`;
}