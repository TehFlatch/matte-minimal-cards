import type {
  HassAreaRegistryEntry,
  HassDeviceRegistryEntry,
  HassEntity,
  HassEntityRegistryDisplayEntry,
  HomeAssistant,
} from '../../src/types';

export const INLINE_AVATAR_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>
      <rect width="64" height="64" rx="32" fill="url(#g)"/>
      <circle cx="32" cy="24" r="11" fill="#f8fafc"/>
      <path d="M12 56c2-11 10-18 20-18s18 7 20 18" fill="#f8fafc"/>
    </svg>`,
  );

export const INLINE_ALBUM_ART_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="50%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
      <rect width="200" height="200" fill="url(#a)"/>
      <circle cx="100" cy="100" r="56" fill="rgba(15,23,42,0.45)"/>
      <circle cx="100" cy="100" r="16" fill="#f8fafc"/>
    </svg>`,
  );

export const INLINE_VACUUM_MAP_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#111827"/>
      <rect x="20" y="20" width="130" height="90" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <rect x="160" y="20" width="140" height="160" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
      <rect x="20" y="120" width="130" height="60" rx="6" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
      <path d="M40 40 H130 V60 H40 V80 H130" fill="none" stroke="rgba(56,189,248,0.65)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="130" cy="80" r="7" fill="#38bdf8"/>
      <circle cx="40" cy="150" r="6" fill="#34d399"/>
    </svg>`,
  );

export interface RecordedServiceCall {
  domain: string;
  service: string;
  data?: Record<string, any>;
  target?: Record<string, any>;
}

export interface MockWSOverrides {
  emptyHistory?: boolean;
  failHistory?: boolean;
  failForecast?: boolean;
  historySeries?: Record<string, Array<{ s?: string; state?: string; lu?: number }>>;
  forecasts?: Record<string, Record<string, any[]>>;
}

export interface MockHassOptions {
  states?: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  devices?: Record<string, HassDeviceRegistryEntry>;
  areas?: Record<string, HassAreaRegistryEntry>;
  temperatureUnit?: string;
  version?: string;
  user?: { is_admin?: boolean };
  rejectService?: boolean;
  wsOverrides?: MockWSOverrides;
  callApi?: HomeAssistant['callApi'];
  callWS?: HomeAssistant['callWS'];
  onServiceCall?: (call: RecordedServiceCall) => void;
  onWSCall?: (msg: Record<string, any>) => void;
}

export interface MockHass extends HomeAssistant {
  serviceCalls: RecordedServiceCall[];
  wsCalls: Array<Record<string, any>>;
}

function buildDeterministicHistory(
  entityId: string,
  count = 24,
  startIso?: string,
  endIso?: string,
): Array<{ s: string; lu: number }> {
  const baseTime = Date.UTC(2026, 0, 15, 12, 0, 0) / 1000;
  const startMs = startIso ? Date.parse(startIso) : NaN;
  const endMs = endIso ? Date.parse(endIso) : NaN;
  const hasWindow = Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs;
  const startSec = hasWindow ? startMs / 1000 : baseTime - (count - 1) * 3600;
  const endSec = hasWindow ? endMs / 1000 : baseTime;
  const seed = entityId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const points: Array<{ s: string; lu: number }> = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const baseVal = entityId.includes('humidity')
      ? 45
      : entityId.includes('power')
        ? 1.4
        : entityId.includes('co2')
          ? 650
          : 21.5;
    const amp = entityId.includes('humidity')
      ? 8
      : entityId.includes('power')
        ? 0.9
        : entityId.includes('co2')
          ? 180
          : 2.4;
    const val = baseVal + Math.sin(t * Math.PI * 2 + seed * 0.1) * amp + (t - 0.5) * amp * 0.35;
    points.push({
      s: val.toFixed(entityId.includes('co2') || entityId.includes('humidity') ? 0 : 1),
      lu: Math.floor(startSec + t * (endSec - startSec)),
    });
  }
  return points;
}

function buildDailyForecast() {
  return [
    { datetime: '2026-01-16T12:00:00Z', condition: 'sunny', temperature: 21, templow: 12, precipitation_probability: 5 },
    { datetime: '2026-01-17T12:00:00Z', condition: 'partlycloudy', temperature: 19, templow: 11, precipitation_probability: 15 },
    { datetime: '2026-01-18T12:00:00Z', condition: 'rainy', temperature: 15, templow: 9, precipitation_probability: 80 },
    { datetime: '2026-01-19T12:00:00Z', condition: 'cloudy', temperature: 16, templow: 10, precipitation_probability: 35 },
    { datetime: '2026-01-20T12:00:00Z', condition: 'sunny', temperature: 22, templow: 13, precipitation_probability: 0 },
  ];
}

function buildHourlyForecast() {
  return [
    { datetime: '2026-01-15T13:00:00Z', condition: 'rainy', temperature: 14, precipitation_probability: 75 },
    { datetime: '2026-01-15T14:00:00Z', condition: 'pouring', temperature: 13, precipitation_probability: 90 },
    { datetime: '2026-01-15T15:00:00Z', condition: 'rainy', temperature: 13, precipitation_probability: 70 },
    { datetime: '2026-01-15T16:00:00Z', condition: 'cloudy', temperature: 14, precipitation_probability: 40 },
    { datetime: '2026-01-15T17:00:00Z', condition: 'partlycloudy', temperature: 15, precipitation_probability: 20 },
  ];
}

function buildTwiceDailyForecast() {
  return [
    { datetime: '2026-01-15T12:00:00Z', is_daytime: true, condition: 'partlycloudy', temperature: 18, precipitation_probability: 10 },
    { datetime: '2026-01-15T20:00:00Z', is_daytime: false, condition: 'clear-night', temperature: 10, precipitation_probability: 0 },
    { datetime: '2026-01-16T12:00:00Z', is_daytime: true, condition: 'rainy', temperature: 15, precipitation_probability: 75, precipitation: 3.2 },
    { datetime: '2026-01-16T20:00:00Z', is_daytime: false, condition: 'cloudy', temperature: 9, precipitation_probability: 30 },
    { datetime: '2026-01-17T12:00:00Z', is_daytime: true, condition: 'sunny', temperature: 20, precipitation_probability: 0 },
  ];
}

export function createMockHass(options: MockHassOptions = {}): MockHass {
  const serviceCalls: RecordedServiceCall[] = [];
  const wsCalls: Array<Record<string, any>> = [];
  const wsOverrides = options.wsOverrides || {};

  const cloneStates: Record<string, HassEntity> = {};
  for (const [key, val] of Object.entries(options.states || {})) {
    cloneStates[key] = {
      ...val,
      attributes: { ...(val.attributes || {}) },
    };
  }

  return {
    states: cloneStates,
    entities: options.entities ? { ...options.entities } : undefined,
    devices: options.devices ? { ...options.devices } : undefined,
    areas: options.areas ? { ...options.areas } : undefined,
    config: {
      ...(options.version ? { version: options.version } : {}),
      unit_system: {
        temperature: options.temperatureUnit ?? '°C',
      },
    },
    ...(options.user ? { user: options.user } : {}),
    ...(options.callApi ? { callApi: options.callApi } : {}),
    serviceCalls,
    wsCalls,
    async callService(domain, service, data, target) {
      const call: RecordedServiceCall = { domain, service, data, target };
      serviceCalls.push(call);
      options.onServiceCall?.(call);
      if (options.rejectService) {
        throw new Error(`Mock service failure: ${domain}.${service}`);
      }
    },
    callWS:
      options.callWS ??
      (async <T = any>(msg: Record<string, any>): Promise<T> => {
        wsCalls.push(msg);
        options.onWSCall?.(msg);

      if (msg.type === 'history/history_during_period') {
        if (wsOverrides.failHistory) {
          throw new Error('Mock history WS failure');
        }
        const ids: string[] = Array.isArray(msg.entity_ids) ? msg.entity_ids : [];
        const res: Record<string, Array<{ s?: string; state?: string; lu?: number }>> = {};
        if (!wsOverrides.emptyHistory) {
          for (const id of ids) {
            res[id] =
              wsOverrides.historySeries?.[id] ??
              buildDeterministicHistory(id, 24, msg.start_time, msg.end_time);
          }
        }
        return res as T;
      }

      if (
        msg.type === 'call_service' &&
        msg.domain === 'weather' &&
        msg.service === 'get_forecasts'
      ) {
        if (wsOverrides.failForecast) {
          throw new Error('Mock forecast WS failure');
        }
        const entityId: string = msg.target?.entity_id || '';
        const fType: string = msg.service_data?.type || 'daily';
        const forecast =
          wsOverrides.forecasts?.[entityId]?.[fType] ??
          (fType === 'hourly'
            ? buildHourlyForecast()
            : fType === 'twice_daily'
              ? buildTwiceDailyForecast()
              : buildDailyForecast());
        return {
          response: {
            [entityId]: { forecast },
          },
        } as T;
      }

      return {} as T;
    }),
  };
}
