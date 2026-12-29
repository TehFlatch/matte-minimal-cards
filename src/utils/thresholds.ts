import {
  ACCENTS,
  ColorValue,
  HassEntity,
  parseRgb,
  rgba,
  rgbToHex,
} from '../types';

export interface ThresholdStop {
  value: number;
  color: ColorValue;
}

export interface ResolvedSeverity {
  rgb: [number, number, number];
  hex: string;
  bg: string;
  border: string;
  level: 'normal' | 'warning' | 'critical' | 'cool' | 'warm';
}

const GREEN_RGB: [number, number, number] = [52, 211, 153];
const AMBER_RGB: [number, number, number] = [245, 158, 11];
const RED_RGB: [number, number, number] = [248, 113, 113];
const BLUE_RGB: [number, number, number] = [96, 165, 250];
const CYAN_RGB: [number, number, number] = [56, 189, 248];

export function resolveColorRgb(
  color: ColorValue | undefined,
  fallback: [number, number, number] = CYAN_RGB,
): [number, number, number] {
  if (typeof color === 'string') {
    const key = color.trim().toLowerCase();
    if (ACCENTS[key]) {
      return parseRgb(ACCENTS[key].hex, fallback);
    }
  }
  return parseRgb(color, fallback);
}

function makeSeverity(
  rgb: [number, number, number],
  level: ResolvedSeverity['level'],
): ResolvedSeverity {
  return {
    rgb,
    hex: rgbToHex(rgb),
    bg: rgba(rgb, 0.18),
    border: rgba(rgb, 0.45),
    level,
  };
}

/**
 * Resolve dynamic sensor color severity from explicit custom thresholds or
 * smart Home Assistant device_class defaults (battery, CO2, PM2.5, TVOC,
 * temperature, humidity).
 */
export function resolveSensorSeverity(
  entity: HassEntity | undefined,
  customThresholds?: ThresholdStop[],
  autoColor = true,
): ResolvedSeverity | null {
  if (!entity) return null;
  if (entity.state === 'unavailable' || entity.state === 'unknown') return null;

  const val = Number(entity.state);
  if (Number.isNaN(val)) return null;

  if (Array.isArray(customThresholds) && customThresholds.length > 0) {
    const sorted = [...customThresholds]
      .filter((t) => typeof t.value === 'number' && !Number.isNaN(t.value))
      .sort((a, b) => a.value - b.value);
    if (sorted.length > 0) {
      let chosen = sorted[0];
      for (const stop of sorted) {
        if (val >= stop.value) chosen = stop;
      }
      const rgb = resolveColorRgb(chosen.color, CYAN_RGB);
      const hex = rgbToHex(rgb).toLowerCase();
      const level: ResolvedSeverity['level'] =
        hex === '#f87171' || hex === '#ef4444'
          ? 'critical'
          : hex === '#f59e0b' || hex === '#fbbf24'
            ? 'warning'
            : 'normal';
      return makeSeverity(rgb, level);
    }
  }

  if (!autoColor) return null;

  const dc = String(entity.attributes?.device_class || '').toLowerCase();
  const id = entity.entity_id.toLowerCase();

  if (dc === 'battery' || id.includes('battery') || id.includes('charge_level')) {
    if (val <= 20) return makeSeverity(RED_RGB, 'critical');
    if (val <= 40) return makeSeverity(AMBER_RGB, 'warning');
    return makeSeverity(GREEN_RGB, 'normal');
  }

  if (dc === 'carbon_dioxide' || id.includes('co2')) {
    if (val >= 1200) return makeSeverity(RED_RGB, 'critical');
    if (val >= 800) return makeSeverity(AMBER_RGB, 'warning');
    return makeSeverity(GREEN_RGB, 'normal');
  }

  if (dc === 'pm25' || id.includes('pm25') || id.includes('pm2_5')) {
    if (val >= 35) return makeSeverity(RED_RGB, 'critical');
    if (val >= 12) return makeSeverity(AMBER_RGB, 'warning');
    return makeSeverity(GREEN_RGB, 'normal');
  }

  if (
    dc === 'volatile_organic_compounds' ||
    dc === 'volatile_organic_compounds_parts' ||
    id.includes('tvoc')
  ) {
    if (val >= 500) return makeSeverity(RED_RGB, 'critical');
    if (val >= 250) return makeSeverity(AMBER_RGB, 'warning');
    return makeSeverity(GREEN_RGB, 'normal');
  }

  if (dc === 'temperature') {
    if (val <= 18) return makeSeverity(BLUE_RGB, 'cool');
    if (val <= 22) return makeSeverity(CYAN_RGB, 'normal');
    if (val <= 26) return makeSeverity(AMBER_RGB, 'warm');
    return makeSeverity(RED_RGB, 'critical');
  }

  if (dc === 'humidity') {
    if (val < 30 || val > 65) return makeSeverity(AMBER_RGB, 'warning');
    return makeSeverity(BLUE_RGB, 'normal');
  }

  return null;
}

/** Build a smooth quadratic Bezier SVG path string for numeric sparklines. */
export function buildSmoothSvgPath(
  values: number[],
  width: number,
  height: number,
  padY = 4,
): string {
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const usableH = Math.max(1, height - padY * 2);
  const pts = values.map((v, i) => ({
    x: (i / (values.length - 1)) * width,
    y: height - padY - ((v - min) / span) * usableH,
  }));

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const midX = (pts[i].x + pts[i + 1].x) / 2;
    const midY = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
}
