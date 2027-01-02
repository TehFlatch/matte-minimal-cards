import type { HassEntity } from '../types';

const TEXT_DURATION_RE =
  /^(?:(\d+(?:\.\d+)?)\s*(?:d|day|days))?\s*(?:(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours))?\s*(?:(\d+(?:\.\d+)?)\s*(?:m|min|mins|minute|minutes))?\s*(?:(\d+(?:\.\d+)?)\s*(?:s|sec|secs|second|seconds))?\s*(?:left|remaining)?$/i;

function parseTextDurationMinutes(raw: string): number | null {
  const match = raw.match(TEXT_DURATION_RE);
  if (!match) return null;
  const [, daysStr, hoursStr, minsStr, secsStr] = match;
  if (!daysStr && !hoursStr && !minsStr && !secsStr) return null;
  const days = daysStr ? Number(daysStr) : 0;
  const hours = hoursStr ? Number(hoursStr) : 0;
  const mins = minsStr ? Number(minsStr) : 0;
  const secs = secsStr ? Number(secsStr) : 0;
  if (![days, hours, mins, secs].every(Number.isFinite)) return null;
  return days * 1440 + hours * 60 + mins + secs / 60;
}

/**
 * Formats a positive duration in whole minutes using the canonical compact
 * spaced format: `45m`, `1h`, `1h 30m` (returns `''` for non-positive/invalid values).
 */
export function formatMinutes(minutes: number): string {
  if (!Number.isFinite(minutes)) return '';
  const total = Math.round(minutes);
  if (total <= 0) return '';
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

/**
 * Formats a remaining countdown duration in milliseconds using the canonical
 * compact spaced format: `45s`, `2m`, `1h`, `1h 30m` (clamps <= 0 to `0s`).
 */
export function formatDurationMs(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '0s';
  const totalSec = Math.ceil(ms / 1000);
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.ceil(totalSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

/**
 * Formats a remaining countdown duration in seconds using the canonical
 * compact spaced format: `30s`, `2m`, `1h 30m`.
 */
export function formatDurationSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0s';
  return formatDurationMs(seconds * 1000);
}

/**
 * Formats a duration string with a lowercase `left` suffix
 * (e.g. `"1h 30m"` -> `"1h 30m left"`). Passes through empty or non-duration
 * strings unchanged (e.g. `"active"` or custom text).
 */
export function formatTimeLeft(duration: string): string {
  const trimmed = duration.trim();
  if (!trimmed) return '';
  if (/^\d+[dhms](?:\s+\d+[hms])*$/.test(trimmed)) {
    return `${trimmed} left`;
  }
  return trimmed;
}

/**
 * Formats an elapsed duration in seconds as relative past text:
 * `"Just now"`, `"25s ago"`, `"5m ago"`, `"3h ago"`, `"4d ago"`.
 */
export function formatElapsed(seconds: number): string {
  if (!Number.isFinite(seconds)) return '';
  const diffSec = Math.max(0, Math.floor(seconds));
  if (diffSec < 10) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

/**
 * Formats an ISO timestamp as relative time since then:
 * `"Just now"`, `"25s ago"`, `"5m ago"`, `"3h ago"`, `"4d ago"`.
 */
export function formatTimeSince(iso?: string): string {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  return formatElapsed((Date.now() - ts) / 1000);
}

/**
 * Formats a Home Assistant remaining-time / completion-time entity into the
 * canonical compact spaced format (e.g. `"1h 20m"`, `"45m"`, `"1h"`).
 * Supports numeric durations (min/s/h), ISO 8601 finish timestamps, `HH:MM(:SS)`
 * strings, and common human text durations (e.g. `"5h20m"`, `"22 min"`, `"1h 30min"`).
 */
export function formatTimeRemainingEntity(entity: HassEntity | undefined): string {
  if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return '';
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
    return formatMinutes(minutes);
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
      return formatMinutes(Math.ceil(diffMs / 60_000));
    }
  }

  // HH:MM or HH:MM:SS duration string
  const hms = raw.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (hms) {
    const totalMins =
      Number(hms[1]) * 60 + Number(hms[2]) + (hms[3] ? Math.round(Number(hms[3]) / 60) : 0);
    return formatMinutes(totalMins);
  }

  const textMins = parseTextDurationMinutes(raw);
  if (textMins !== null) {
    return formatMinutes(textMins);
  }

  return raw;
}

/**
 * Formats the estimated local completion clock time (`HH:MM`, 24-hour) for a
 * Home Assistant remaining-time or completion-timestamp entity. Returns `''`
 * when unavailable, invalid, or already elapsed.
 */
export function formatFinishTime(entity: HassEntity | undefined): string {
  if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return '';
  const raw = entity.state.trim();
  if (!raw) return '';

  const formatClock = (date: Date): string => {
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  };

  if (
    entity.attributes?.device_class === 'timestamp' ||
    /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(raw)
  ) {
    const targetMs = Date.parse(raw);
    if (!Number.isNaN(targetMs) && targetMs > Date.now()) {
      return formatClock(new Date(targetMs));
    }
    return '';
  }

  let minutes: number | null = null;
  const num = Number(raw);
  if (!Number.isNaN(num)) {
    const unit = String(entity.attributes?.unit_of_measurement ?? '').trim().toLowerCase();
    if (unit === 's' || unit === 'sec' || unit === 'secs' || unit === 'second' || unit === 'seconds') {
      minutes = num / 60;
    } else if (unit === 'h' || unit === 'hr' || unit === 'hrs' || unit === 'hour' || unit === 'hours') {
      minutes = num * 60;
    } else {
      minutes = num;
    }
  } else {
    const hms = raw.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
    if (hms) {
      minutes =
        Number(hms[1]) * 60 + Number(hms[2]) + (hms[3] ? Math.round(Number(hms[3]) / 60) : 0);
    } else {
      minutes = parseTextDurationMinutes(raw);
    }
  }

  if (minutes === null || !Number.isFinite(minutes) || minutes <= 0) return '';
  return formatClock(new Date(Date.now() + Math.round(minutes) * 60_000));
}

