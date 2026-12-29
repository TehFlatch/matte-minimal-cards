import { describe, expect, it } from 'vitest';
import {
  buildSmoothSvgPath,
  resolveColorRgb,
  resolveSensorSeverity,
} from '../../src/utils/thresholds';

describe('thresholds utilities', () => {
  it('resolveColorRgb resolves named accents, hex strings, and fallbacks', () => {
    expect(resolveColorRgb('amber')).toEqual([245, 158, 11]);
    expect(resolveColorRgb(' GREEN ')).toEqual([52, 211, 153]);
    expect(resolveColorRgb('#ff0000')).toEqual([255, 0, 0]);
    expect(resolveColorRgb('unknown-color', [10, 20, 30])).toEqual([10, 20, 30]);
  });

  it('resolveSensorSeverity handles custom sorted thresholds', () => {
    const entity = { entity_id: 'sensor.custom', state: '55', attributes: {} };
    const thresholds = [
      { value: 80, color: '#f87171' },
      { value: 0, color: 'green' },
      { value: 50, color: '#f59e0b' },
    ];
    expect(resolveSensorSeverity(entity, thresholds)?.level).toBe('warning');
    expect(resolveSensorSeverity({ ...entity, state: '85' }, thresholds)?.level).toBe('critical');
    expect(resolveSensorSeverity({ ...entity, state: '20' }, thresholds)?.level).toBe('normal');
  });

  it('resolveSensorSeverity returns null for missing, unavailable, unknown, non-numeric, or autoColor=false', () => {
    expect(resolveSensorSeverity(undefined)).toBeNull();
    expect(resolveSensorSeverity({ entity_id: 'sensor.x', state: 'unavailable', attributes: {} })).toBeNull();
    expect(resolveSensorSeverity({ entity_id: 'sensor.x', state: 'unknown', attributes: {} })).toBeNull();
    expect(resolveSensorSeverity({ entity_id: 'sensor.x', state: 'idle', attributes: {} })).toBeNull();
    expect(
      resolveSensorSeverity({ entity_id: 'sensor.bat', state: '10', attributes: { device_class: 'battery' } }, undefined, false),
    ).toBeNull();
  });

  it('resolveSensorSeverity covers all built-in device_class defaults', () => {
    expect(resolveSensorSeverity({ entity_id: 'sensor.b', state: '15', attributes: { device_class: 'battery' } })?.level).toBe('critical');
    expect(resolveSensorSeverity({ entity_id: 'sensor.b', state: '35', attributes: { device_class: 'battery' } })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.b', state: '80', attributes: { device_class: 'battery' } })?.level).toBe('normal');

    expect(resolveSensorSeverity({ entity_id: 'sensor.co2', state: '1400', attributes: {} })?.level).toBe('critical');
    expect(resolveSensorSeverity({ entity_id: 'sensor.co2', state: '900', attributes: {} })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.co2', state: '500', attributes: {} })?.level).toBe('normal');

    expect(resolveSensorSeverity({ entity_id: 'sensor.pm25', state: '40', attributes: {} })?.level).toBe('critical');
    expect(resolveSensorSeverity({ entity_id: 'sensor.pm25', state: '20', attributes: {} })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.pm25', state: '5', attributes: {} })?.level).toBe('normal');

    expect(resolveSensorSeverity({ entity_id: 'sensor.tvoc', state: '600', attributes: {} })?.level).toBe('critical');
    expect(resolveSensorSeverity({ entity_id: 'sensor.tvoc', state: '300', attributes: {} })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.tvoc', state: '100', attributes: {} })?.level).toBe('normal');

    expect(resolveSensorSeverity({ entity_id: 'sensor.t', state: '16', attributes: { device_class: 'temperature' } })?.level).toBe('cool');
    expect(resolveSensorSeverity({ entity_id: 'sensor.t', state: '21', attributes: { device_class: 'temperature' } })?.level).toBe('normal');
    expect(resolveSensorSeverity({ entity_id: 'sensor.t', state: '25', attributes: { device_class: 'temperature' } })?.level).toBe('warm');
    expect(resolveSensorSeverity({ entity_id: 'sensor.t', state: '30', attributes: { device_class: 'temperature' } })?.level).toBe('critical');

    expect(resolveSensorSeverity({ entity_id: 'sensor.h', state: '25', attributes: { device_class: 'humidity' } })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.h', state: '75', attributes: { device_class: 'humidity' } })?.level).toBe('warning');
    expect(resolveSensorSeverity({ entity_id: 'sensor.h', state: '48', attributes: { device_class: 'humidity' } })?.level).toBe('normal');

    expect(resolveSensorSeverity({ entity_id: 'sensor.other', state: '42', attributes: {} })).toBeNull();
  });

  it('buildSmoothSvgPath generates empty string for < 2 points and smooth quadratic path otherwise', () => {
    expect(buildSmoothSvgPath([], 100, 40)).toBe('');
    expect(buildSmoothSvgPath([10], 100, 40)).toBe('');

    const path = buildSmoothSvgPath([10, 20, 15, 25], 100, 40, 4);
    expect(path.startsWith('M 0.0 ')).toBe(true);
    expect(path).toContain(' Q ');
    expect(path).toContain(' T 100.0 ');

    // Flat series avoids divide-by-zero
    const flat = buildSmoothSvgPath([5, 5, 5], 100, 40);
    expect(flat).not.toContain('NaN');
  });
});
