import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import { defineCustomElement, shouldUpdateForHass } from '../utils/entities';
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
} from '../utils/editor';

export type WeatherForecastType = 'daily' | 'twice_daily' | 'hourly';
export type WeatherPrecipitationType = 'probability' | 'amount';

export interface MatteWeatherCardConfig {
  type: string;
  entity: string;
  name?: string;
  show_details?: boolean;
  show_forecast?: boolean;
  forecast_type?: WeatherForecastType;
  forecast_count?: number;
  show_forecast_toggle?: boolean;
  show_precipitation?: boolean;
  precipitation_type?: WeatherPrecipitationType;
  accent?: string;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface WeatherForecastItem {
  datetime: string;
  condition?: string;
  is_daytime?: boolean;
  temperature?: number;
  templow?: number;
  precipitation?: number;
  precipitation_probability?: number;
  wind_speed?: number;
  humidity?: number;
}

const WEATHER_FEATURE_FORECAST_DAILY = 1;
const WEATHER_FEATURE_FORECAST_HOURLY = 2;
const WEATHER_FEATURE_FORECAST_TWICE_DAILY = 4;

const FORECAST_TYPE_LABELS: Record<WeatherForecastType, string> = {
  daily: 'Daily',
  twice_daily: 'Day/Night',
  hourly: 'Hourly',
};

interface ConditionMeta {
  icon: string;
  label: string;
  rgb: [number, number, number];
}

const FORECAST_CACHE_MS = 15 * 60 * 1000;
const FORECAST_RETRY_MS = 60 * 1000;

const CONDITION_MAP: Record<string, ConditionMeta> = {
  sunny: { icon: 'mdi:weather-sunny', label: 'Sunny', rgb: [245, 158, 11] },
  'clear-night': { icon: 'mdi:weather-night', label: 'Clear Night', rgb: [129, 140, 248] },
  partlycloudy: { icon: 'mdi:weather-partly-cloudy', label: 'Partly Cloudy', rgb: [245, 158, 11] },
  cloudy: { icon: 'mdi:weather-cloudy', label: 'Cloudy', rgb: [96, 165, 250] },
  fog: { icon: 'mdi:weather-fog', label: 'Fog', rgb: [148, 163, 184] },
  rainy: { icon: 'mdi:weather-rainy', label: 'Rainy', rgb: [56, 189, 248] },
  pouring: { icon: 'mdi:weather-pouring', label: 'Pouring', rgb: [96, 165, 250] },
  snowy: { icon: 'mdi:weather-snowy', label: 'Snowy', rgb: [56, 189, 248] },
  'snowy-rainy': { icon: 'mdi:weather-snowy-rainy', label: 'Snowy & Rainy', rgb: [56, 189, 248] },
  hail: { icon: 'mdi:weather-hail', label: 'Hail', rgb: [56, 189, 248] },
  lightning: { icon: 'mdi:weather-lightning', label: 'Lightning', rgb: [245, 158, 11] },
  'lightning-rainy': { icon: 'mdi:weather-lightning-rainy', label: 'Thunderstorm', rgb: [96, 165, 250] },
  windy: { icon: 'mdi:weather-windy', label: 'Windy', rgb: [56, 189, 248] },
  'windy-variant': { icon: 'mdi:weather-windy-variant', label: 'Windy', rgb: [56, 189, 248] },
  exceptional: { icon: 'mdi:alert-circle-outline', label: 'Exceptional', rgb: [248, 113, 113] },
};

function getConditionMeta(condition: string | undefined, fallbackRgb: [number, number, number]): ConditionMeta {
  if (!condition || condition === 'unavailable' || condition === 'unknown') {
    return {
      icon: 'mdi:cloud-off-outline',
      label: condition === 'unknown' ? 'Unknown' : 'Unavailable',
      rgb: fallbackRgb,
    };
  }
  const hit = CONDITION_MAP[condition];
  if (hit) return hit;
  const formatted = condition
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return { icon: 'mdi:weather-cloudy', label: formatted, rgb: fallbackRgb };
}

function formatTempValue(value: unknown): string {
  const num = Number(value);
  if (value === undefined || value === null || Number.isNaN(num)) return '--';
  return Number.isInteger(num) ? `${num}` : num.toFixed(1);
}

function formatForecastLabel(
  datetime: string,
  type: WeatherForecastType,
  isDaytime?: boolean,
): string {
  const d = new Date(datetime);
  if (Number.isNaN(d.getTime())) return '';
  if (type === 'hourly') {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  const now = new Date();
  const isToday =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (type === 'twice_daily') {
    const isNight =
      isDaytime === false ||
      (isDaytime === undefined && (d.getHours() >= 18 || d.getHours() < 6));
    if (isToday) return isNight ? 'Tonight' : 'Today';
    const day = d.toLocaleDateString([], { weekday: 'short' });
    return isNight ? `${day} Nt` : day;
  }
  if (isToday) return 'Today';
  return d.toLocaleDateString([], { weekday: 'short' });
}

function formatPrecipitation(
  item: WeatherForecastItem,
  mode: WeatherPrecipitationType,
  unit: string,
): string {
  const rawProb = Number(item.precipitation_probability);
  const hasProb =
    item.precipitation_probability !== undefined &&
    item.precipitation_probability !== null &&
    !Number.isNaN(rawProb) &&
    rawProb > 0;
  const rawAmt = Number(item.precipitation);
  const hasAmt =
    item.precipitation !== undefined &&
    item.precipitation !== null &&
    !Number.isNaN(rawAmt) &&
    rawAmt > 0;

  const probText = hasProb ? `${Math.round(rawProb)}%` : '';
  const amtText = hasAmt
    ? `${rawAmt < 10 && !Number.isInteger(rawAmt) ? rawAmt.toFixed(1) : Math.round(rawAmt)} ${unit}`.trim()
    : '';

  if (mode === 'amount') {
    return amtText || probText;
  }
  return probText || amtText;
}

export class MatteWeatherCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _forecasts: { state: true },
    _activeForecastType: { state: true },
    _tick: { state: true },
    _forecastError: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteWeatherCardConfig;
  declare private _forecasts: WeatherForecastItem[];
  declare private _activeForecastType: WeatherForecastType | null;
  declare private _tick: number;
  declare private _forecastError: boolean;

  private _lastFetch = 0;
  private _fetchedKey = '';
  private _fetching = false;
  private _ticker: number | null = null;
  private _feedback = new ServiceFeedbackController(this);

  private _isEntityUnavailable(): boolean {
    const st = this.hass?.states?.[this._config?.entity ?? '']?.state;
    return st === 'unavailable' || st === 'unknown';
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          'light',
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: 'more-info' }, this._config.entity, 'light');
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    onDoubleTap: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._forecasts = [];
    this._activeForecastType = null;
    this._tick = 0;
    this._forecastError = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._syncTicker();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    if (this._ticker !== null) {
      window.clearInterval(this._ticker);
      this._ticker = null;
    }
  }

  private _syncTicker() {
    const mode = this._config?.secondary_info;
    const needsTicker = this.isConnected && (mode === 'last-changed' || mode === 'last-updated');
    if (needsTicker && this._ticker === null) {
      this._ticker = window.setInterval(() => {
        this._tick = Date.now();
      }, 30_000);
    } else if (!needsTicker && this._ticker !== null) {
      window.clearInterval(this._ticker);
      this._ticker = null;
    }
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:focus-visible {
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .condition {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.3;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .temp-readout {
        display: flex;
        align-items: baseline;
        gap: 2px;
        flex-shrink: 0;
        line-height: 1;
      }
      .temp-val {
        font-size: 28px;
        font-weight: 700;
        color: var(--mm-text);
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .temp-unit {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .metrics-strip {
        display: grid;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-tile);
        padding: 10px 4px;
        box-sizing: border-box;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease);
      }
      .metric-cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 2px 6px;
        border-right: 1px solid var(--mm-border);
        min-width: 0;
      }
      .metric-cell:last-child {
        border-right: none;
      }
      .metric-label {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        white-space: nowrap;
      }
      .metric-val {
        font-size: 14px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .forecast-toggle {
        display: inline-flex;
        align-self: flex-start;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
      }
      .forecast-toggle-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
        padding: 5px 10px;
        border-radius: var(--mm-radius-pill);
        cursor: pointer;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .forecast-toggle-btn:hover {
          color: var(--mm-text);
        }
      }
      .forecast-toggle-btn:active {
        transform: scale(0.97);
      }
      .forecast-toggle-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
      }
      .forecast-row {
        display: grid;
        gap: 4px;
        padding-top: 2px;
      }
      .forecast-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 8px 4px;
        border-radius: var(--mm-radius-tile);
        background: var(--mm-bg-inner);
        border: 1px solid transparent;
        min-width: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .forecast-col.is-first {
        border-color: var(--mm-border);
      }
      .forecast-day {
        font-size: 11px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .forecast-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 20px;
        height: 24px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .forecast-temps {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        line-height: 1.2;
      }
      .forecast-high {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
      }
      .forecast-low {
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .forecast-precip {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 11px;
        font-weight: 600;
        line-height: 1.1;
        color: color-mix(in srgb, #38bdf8 82%, var(--mm-text));
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        --mdc-icon-size: 11px;
      }
    `,
  ];

  setConfig(config: MatteWeatherCardConfig) {
    if (!config.entity) throw new Error('Weather entity is required');
    const forecastType: WeatherForecastType =
      config.forecast_type === 'hourly'
        ? 'hourly'
        : config.forecast_type === 'twice_daily'
          ? 'twice_daily'
          : 'daily';
    const rawCount = Number(config.forecast_count ?? 5);
    const forecastCount = Number.isNaN(rawCount)
      ? 5
      : Math.min(7, Math.max(3, Math.round(rawCount)));

    const prevKey = this._config ? `${this._config.entity}:${this._config.forecast_type}` : '';
    const nextKey = `${config.entity}:${forecastType}`;

    this._config = {
      ...config,
      show_details: config.show_details ?? true,
      show_forecast: config.show_forecast ?? true,
      forecast_type: forecastType,
      forecast_count: forecastCount,
      show_forecast_toggle: config.show_forecast_toggle ?? false,
      show_precipitation: config.show_precipitation ?? true,
      precipitation_type: config.precipitation_type === 'amount' ? 'amount' : 'probability',
      accent: config.accent || 'cyan',
    };

    if (prevKey !== nextKey) {
      this._activeForecastType = null;
      this._lastFetch = 0;
      this._fetchedKey = '';
      this._forecasts = [];
    }
    this._syncTicker();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return shouldUpdateForHass(changedProps, this.hass, [this._config?.entity]);
  }

  private _effectiveForecastType(): WeatherForecastType {
    return this._activeForecastType ?? this._config?.forecast_type ?? 'daily';
  }

  private _selectForecastType(nextType: WeatherForecastType) {
    if (nextType === this._effectiveForecastType()) return;
    fireHaptic(this, 'selection');
    this._activeForecastType = nextType;
    this._lastFetch = 0;
    this._fetchedKey = '';
    this._forecasts = [];
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteWeatherCardConfig {
    return {
      type: 'custom:matte-weather-card',
      entity: 'weather.forecast_home',
      show_details: true,
      show_forecast: true,
      forecast_type: 'daily',
      forecast_count: 5,
      accent: 'cyan',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'weather' } },
        },
        { name: 'name', selector: { text: {} } },
        expandableSection('Forecast & Details', 'mdi:weather-partly-cloudy', [
          gridRow(
            { name: 'show_details', selector: { boolean: {} } },
            { name: 'show_forecast', selector: { boolean: {} } },
          ),
          gridRow(
            {
              name: 'forecast_type',
              selector: {
                select: {
                  options: [
                    { value: 'daily', label: 'Daily' },
                    { value: 'twice_daily', label: 'Twice Daily (Day / Night)' },
                    { value: 'hourly', label: 'Hourly' },
                  ],
                  mode: 'dropdown',
                },
              },
            },
            {
              name: 'forecast_count',
              selector: { number: { min: 3, max: 7, step: 1, mode: 'box' } },
            },
          ),
          gridRow(
            { name: 'show_forecast_toggle', selector: { boolean: {} } },
            { name: 'show_precipitation', selector: { boolean: {} } },
          ),
          {
            name: 'precipitation_type',
            selector: {
              select: {
                options: [
                  { value: 'probability', label: 'Probability (%)' },
                  { value: 'amount', label: 'Amount (mm / in)' },
                ],
                mode: 'dropdown',
              },
            },
          },
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          gridRow(
            {
              name: 'accent',
              selector: {
                select: {
                  options: ACCENT_OPTIONS,
                  mode: 'dropdown',
                },
              },
            },
            {
              name: 'secondary_info',
              selector: {
                select: {
                  options: [
                    { value: 'state', label: 'Condition' },
                    { value: 'last-changed', label: 'Last Changed' },
                    { value: 'last-updated', label: 'Last Updated' },
                    { value: 'none', label: 'None' },
                  ],
                  mode: 'dropdown',
                },
              },
            },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Weather Entity',
        show_details: 'Show Details Strip',
        show_forecast: 'Show Forecast',
        forecast_type: 'Forecast Type',
        forecast_count: 'Forecast Count',
        show_forecast_toggle: 'Show Forecast Type Switcher',
        show_precipitation: 'Show Precipitation',
        precipitation_type: 'Precipitation Display',
      }),
      computeHelper: makeHelperComputer({
        forecast_count: 'Number of forecast columns (3–7).',
        show_forecast_toggle: 'Inline segmented toggle to switch Daily / Day-Night / Hourly.',
        show_precipitation: 'Shows a compact rain drop readout when precipitation > 0.',
      }),
    };
  }

  protected updated(_changedProps: PropertyValues) {
    if (!this.hass || !this._config || !this._config.show_forecast) return;
    const entity = this.hass.states[this._config.entity];
    if (!entity || entity.state === 'unavailable') return;

    const forecastType = this._effectiveForecastType();
    const key = `${this._config.entity}:${forecastType}`;
    const cacheExpired = Date.now() - this._lastFetch > FORECAST_CACHE_MS;

    if (!this._fetching && (this._fetchedKey !== key || cacheExpired)) {
      this._fetchForecasts(this._config.entity, forecastType, key);
    }
  }

  private async _fetchForecasts(
    entityId: string,
    forecastType: WeatherForecastType,
    key: string,
  ) {
    this._fetching = true;
    this._forecastError = false;
    this._lastFetch = Date.now();
    try {
      const res = await this.hass.callWS<Record<string, any>>({
        type: 'call_service',
        domain: 'weather',
        service: 'get_forecasts',
        service_data: { type: forecastType },
        target: { entity_id: entityId },
        return_response: true,
      });

      const list = res?.response?.[entityId]?.forecast ?? res?.[entityId]?.forecast;
      if (!this.isConnected) return;
      if (this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== key) return;

      this._fetchedKey = key;
      if (Array.isArray(list)) {
        this._forecasts = list;
      }
    } catch {
      this._fetchedKey = key;
      this._forecastError = true;
      // Allow earlier retry on transient WS errors while falling back to entity.attributes.forecast
      this._lastFetch = Date.now() - (FORECAST_CACHE_MS - FORECAST_RETRY_MS);
    } finally {
      this._fetching = false;
      this.requestUpdate();
    }
  }

  private _renderDetailsStrip(attrs: Record<string, any>) {
    const metrics: Array<{ icon: string; label: string; value: string }> = [];

    if (attrs.humidity !== undefined && attrs.humidity !== null && !Number.isNaN(Number(attrs.humidity))) {
      metrics.push({
        icon: 'mdi:water-percent',
        label: 'Humidity',
        value: `${Math.round(Number(attrs.humidity))}%`,
      });
    }

    if (attrs.wind_speed !== undefined && attrs.wind_speed !== null && !Number.isNaN(Number(attrs.wind_speed))) {
      const speed = Number(attrs.wind_speed);
      const speedStr = Number.isInteger(speed) ? `${speed}` : speed.toFixed(1);
      const unit = attrs.wind_speed_unit || '';
      metrics.push({
        icon: 'mdi:weather-windy',
        label: 'Wind',
        value: unit ? `${speedStr} ${unit}` : speedStr,
      });
    }

    if (attrs.pressure !== undefined && attrs.pressure !== null && !Number.isNaN(Number(attrs.pressure))) {
      const pressure = Number(attrs.pressure);
      const pressureStr = pressure < 100 ? pressure.toFixed(1) : `${Math.round(pressure)}`;
      const unit = attrs.pressure_unit || 'hPa';
      metrics.push({
        icon: 'mdi:gauge',
        label: 'Pressure',
        value: `${pressureStr} ${unit}`,
      });
    } else if (
      attrs.apparent_temperature !== undefined &&
      attrs.apparent_temperature !== null &&
      !Number.isNaN(Number(attrs.apparent_temperature))
    ) {
      const unit = attrs.temperature_unit || '°';
      metrics.push({
        icon: 'mdi:thermometer',
        label: 'Feels like',
        value: `${formatTempValue(attrs.apparent_temperature)}${unit}`,
      });
    }

    if (!metrics.length) return '';

    return html`
      <div
        class="metrics-strip"
        style="grid-template-columns: repeat(${metrics.length}, minmax(0, 1fr));"
      >
        ${metrics.map(
          (m) => html`
            <div class="metric-cell">
              <div class="metric-label">
                <ha-icon .icon=${m.icon}></ha-icon>
                <span>${m.label}</span>
              </div>
              <div class="metric-val">${m.value}</div>
            </div>
          `,
        )}
      </div>
    `;
  }

  private _renderForecastRow(
    forecasts: WeatherForecastItem[],
    forecastType: WeatherForecastType,
    accentHex: string,
    accentRgb: [number, number, number],
    showPrecip: boolean,
    precipMode: WeatherPrecipitationType,
    precipUnit: string,
  ) {
    if (!forecasts.length) {
      if (this._fetching) {
        return html`<div class="mm-shimmer" style="width:100%;height:68px;border-radius:var(--mm-radius-tile);"></div>`;
      }
      if (this._forecastError) {
        return html`
          <div class="mm-inline-msg error" style="justify-content:center;padding:8px 0;">
            <ha-icon icon="mdi:alert-circle-outline" style="--mdc-icon-size:14px;"></ha-icon>
            Forecast unavailable
          </div>
        `;
      }
      return '';
    }

    return html`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${forecasts.length}, minmax(0, 1fr));"
      >
        ${forecasts.map((item, idx) => {
          const cond = getConditionMeta(item.condition, accentRgb);
          const hasHigh = item.temperature !== undefined && item.temperature !== null && !Number.isNaN(Number(item.temperature));
          const hasLow = item.templow !== undefined && item.templow !== null && !Number.isNaN(Number(item.templow));
          const label = formatForecastLabel(item.datetime, forecastType, item.is_daytime);
          const precipText = showPrecip ? formatPrecipitation(item, precipMode, precipUnit) : '';

          return html`
            <div
              class="forecast-col ${idx === 0 ? 'is-first' : ''}"
              style=${idx === 0 ? `border-color: ${rgba(accentRgb, 0.3)};` : ''}
            >
              <div class="forecast-day" style=${idx === 0 ? `color: ${accentTextColor(accentHex)};` : ''}>
                ${label}
              </div>
              <div
                class="forecast-icon"
                style="color: rgb(${cond.rgb.join(',')});"
                title=${cond.label}
              >
                <ha-icon .icon=${cond.icon}></ha-icon>
              </div>
              <div class="forecast-temps">
                <span class="forecast-high">${hasHigh ? `${Math.round(Number(item.temperature))}°` : '--'}</span>
                ${hasLow
                  ? html`<span class="forecast-low">${Math.round(Number(item.templow))}°</span>`
                  : ''}
              </div>
              ${precipText
                ? html`
                    <div class="forecast-precip">
                      <ha-icon .icon=${'mdi:water'}></ha-icon>
                      <span>${precipText}</span>
                    </div>
                  `
                : nothing}
            </div>
          `;
        })}
      </div>
    `;
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);
    const accent = ACCENTS[this._config.accent || 'cyan'] || ACCENTS.cyan;
    const accentRgb = parseRgb(accent.hex, [56, 189, 248]);

    const isUnavailable = entity.state === 'unavailable' || entity.state === 'unknown';
    const attrs = entity?.attributes || {};
    const name = this._config.name || attrs.friendly_name || this._config.entity;
    const cond = getConditionMeta(entity?.state, accentRgb);
    void this._tick;
    const subtitle = formatSecondaryInfo(entity, this._config.secondary_info, cond.label);

    const tempVal = isUnavailable ? '--' : formatTempValue(attrs.temperature);
    const tempUnit = !isUnavailable && tempVal !== '--' ? (attrs.temperature_unit || '°') : '';

    const iconCircleStyle = isUnavailable
      ? ''
      : activeIconStyle(cond.rgb, rgbToHex(cond.rgb));

    const forecastType = this._effectiveForecastType();
    const forecastCount = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5))));
    const rawSf = Number(attrs.supported_features);
    const hasSf = Number.isFinite(rawSf) && rawSf > 0;
    const toggleTypes: WeatherForecastType[] = [];
    if (hasSf) {
      if ((rawSf & WEATHER_FEATURE_FORECAST_DAILY) !== 0) toggleTypes.push('daily');
      if ((rawSf & WEATHER_FEATURE_FORECAST_TWICE_DAILY) !== 0) toggleTypes.push('twice_daily');
      if ((rawSf & WEATHER_FEATURE_FORECAST_HOURLY) !== 0) toggleTypes.push('hourly');
      if (!toggleTypes.includes(forecastType)) toggleTypes.push(forecastType);
    } else {
      toggleTypes.push('daily');
      if (this._config.forecast_type === 'twice_daily' || forecastType === 'twice_daily') {
        toggleTypes.push('twice_daily');
      }
      toggleTypes.push('hourly');
    }
    const showForecastToggle = Boolean(this._config.show_forecast_toggle) && toggleTypes.length > 1;
    const showPrecip = this._config.show_precipitation !== false;
    const precipMode: WeatherPrecipitationType =
      this._config.precipitation_type === 'amount' ? 'amount' : 'probability';
    const precipUnit = typeof attrs.precipitation_unit === 'string' ? attrs.precipitation_unit : 'mm';
    const rawForecasts = this._forecasts.length
      ? this._forecasts
      : Array.isArray(attrs.forecast)
        ? (attrs.forecast as WeatherForecastItem[])
        : [];
    const visibleForecasts = rawForecasts.slice(0, forecastCount);
    const isInteractive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${isInteractive ? 'interactive' : ''}"
          role=${isInteractive ? 'button' : nothing}
          tabindex=${isInteractive ? '0' : nothing}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${iconCircleStyle}>
            <ha-icon .icon=${cond.icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="name">${name}</div>
            ${subtitle ? html`<div class="condition">${subtitle}</div>` : ''}
          </div>
          <div class="temp-readout tabular">
            <span class="temp-val">${tempVal}</span>
            ${tempUnit
              ? html`<span class="temp-unit" style="color:${accentTextColor(accent.hex)};">${tempUnit}</span>`
              : ''}
          </div>
        </div>

        ${this._config.show_details && !isUnavailable
          ? this._renderDetailsStrip(attrs)
          : ''}

        ${this._config.show_forecast && !isUnavailable
          ? html`
              ${showForecastToggle
                ? html`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${toggleTypes.map(
                        (t, idx) => html`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${forecastType === t ? 'active' : ''}"
                            tabindex=${forecastType === t ? '0' : '-1'}
                            aria-selected=${forecastType === t ? 'true' : 'false'}
                            @click=${() => this._selectForecastType(t)}
                            @keydown=${(e: KeyboardEvent) => {
                              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
                              e.preventDefault();
                              let nextIdx = idx;
                              if (e.key === 'ArrowRight') nextIdx = (idx + 1) % toggleTypes.length;
                              else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + toggleTypes.length) % toggleTypes.length;
                              else if (e.key === 'Home') nextIdx = 0;
                              else if (e.key === 'End') nextIdx = toggleTypes.length - 1;
                              this._selectForecastType(toggleTypes[nextIdx]);
                              this.updateComplete.then(() => {
                                const btns = this.shadowRoot?.querySelectorAll<HTMLElement>('.forecast-toggle [role="tab"]');
                                btns?.[nextIdx]?.focus();
                              });
                            }}
                          >
                            ${FORECAST_TYPE_LABELS[t]}
                          </button>
                        `,
                      )}
                    </div>
                  `
                : nothing}
              ${this._renderForecastRow(
                visibleForecasts,
                forecastType,
                accent.hex,
                accentRgb,
                showPrecip,
                precipMode,
                precipUnit,
              )}
            `
          : ''}
      </div>
    `;
  }
}

defineCustomElement('matte-weather-card', MatteWeatherCard);
