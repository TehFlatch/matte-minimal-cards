import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  formatDurationMs,
  formatDurationSeconds,
  formatElapsed,
  formatMinutes,
  formatTimeLeft,
  formatTimeRemainingEntity,
  formatTimeSince,
} from '../../src/utils/time';

describe('time formatting helpers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-01T12:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('formatMinutes uses compact spaced format', () => {
    expect(formatMinutes(0)).toBe('');
    expect(formatMinutes(-10)).toBe('');
    expect(formatMinutes(Number.NaN)).toBe('');
    expect(formatMinutes(22)).toBe('22m');
    expect(formatMinutes(60)).toBe('1h');
    expect(formatMinutes(90)).toBe('1h 30m');
    expect(formatMinutes(320)).toBe('5h 20m');
  });

  it('formatDurationMs uses compact spaced format and clamps <= 0 to 0s', () => {
    expect(formatDurationMs(0)).toBe('0s');
    expect(formatDurationMs(-5000)).toBe('0s');
    expect(formatDurationMs(Number.NaN)).toBe('0s');
    expect(formatDurationMs(45_000)).toBe('45s');
    expect(formatDurationMs(120_000)).toBe('2m');
    expect(formatDurationMs(3_600_000)).toBe('1h');
    expect(formatDurationMs(5_400_000)).toBe('1h 30m');
    expect(formatDurationMs(19_200_000)).toBe('5h 20m');
  });

  it('formatDurationSeconds delegates consistently to compact spaced format', () => {
    expect(formatDurationSeconds(0)).toBe('0s');
    expect(formatDurationSeconds(-3)).toBe('0s');
    expect(formatDurationSeconds(30)).toBe('30s');
    expect(formatDurationSeconds(120)).toBe('2m');
    expect(formatDurationSeconds(5400)).toBe('1h 30m');
  });

  it('formatTimeLeft appends lowercase left suffix only for formatted durations', () => {
    expect(formatTimeLeft('')).toBe('');
    expect(formatTimeLeft('   ')).toBe('');
    expect(formatTimeLeft('45s')).toBe('45s left');
    expect(formatTimeLeft('22m')).toBe('22m left');
    expect(formatTimeLeft('1h')).toBe('1h left');
    expect(formatTimeLeft('1h 30m')).toBe('1h 30m left');
    expect(formatTimeLeft('5h 20m')).toBe('5h 20m left');
    expect(formatTimeLeft('active')).toBe('active');
    expect(formatTimeLeft('Finishing soon')).toBe('Finishing soon');
  });

  it('formatElapsed and formatTimeSince format relative past times consistently', () => {
    expect(formatElapsed(Number.NaN)).toBe('');
    expect(formatElapsed(0)).toBe('Just now');
    expect(formatElapsed(9)).toBe('Just now');
    expect(formatElapsed(25)).toBe('25s ago');
    expect(formatElapsed(300)).toBe('5m ago');
    expect(formatElapsed(3 * 3600)).toBe('3h ago');
    expect(formatElapsed(4 * 86400)).toBe('4d ago');

    const now = Date.now();
    expect(formatTimeSince()).toBe('');
    expect(formatTimeSince('invalid')).toBe('');
    expect(formatTimeSince(new Date(now - 3_000).toISOString())).toBe('Just now');
    expect(formatTimeSince(new Date(now - 5 * 60_000).toISOString())).toBe('5m ago');
  });

  it('formatTimeRemainingEntity normalizes numeric, timestamp, HH:MM:SS, and text durations', () => {
    expect(formatTimeRemainingEntity(undefined)).toBe('');
    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: 'unavailable', attributes: {} }),
    ).toBe('');
    expect(
      formatTimeRemainingEntity({
        entity_id: 's.a',
        state: '90',
        attributes: { unit_of_measurement: 'min' },
      }),
    ).toBe('1h 30m');
    expect(
      formatTimeRemainingEntity({
        entity_id: 's.a',
        state: '3600',
        attributes: { unit_of_measurement: 's' },
      }),
    ).toBe('1h');
    expect(
      formatTimeRemainingEntity({
        entity_id: 's.a',
        state: '1.5',
        attributes: { unit_of_measurement: 'h' },
      }),
    ).toBe('1h 30m');

    const finishIso = new Date(Date.now() + 80 * 60_000).toISOString();
    expect(
      formatTimeRemainingEntity({
        entity_id: 's.a',
        state: finishIso,
        attributes: { device_class: 'timestamp' },
      }),
    ).toBe('1h 20m');

    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: '01:30:00', attributes: {} }),
    ).toBe('1h 30m');
    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: '5h20m', attributes: {} }),
    ).toBe('5h 20m');
    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: '22 min', attributes: {} }),
    ).toBe('22m');
    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: '1h 30min left', attributes: {} }),
    ).toBe('1h 30m');
    expect(
      formatTimeRemainingEntity({ entity_id: 's.a', state: 'Spinning soon', attributes: {} }),
    ).toBe('Spinning soon');
  });
});
