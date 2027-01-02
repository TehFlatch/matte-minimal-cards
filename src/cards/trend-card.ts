import { LitElement, html, svg, css, nothing, type PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ActionConfig,
  ColorValue,
  HomeAssistant,
  rgba,
  rgbToHex,
} from '../types';
import { ActionGestureController, executeAction, fireHaptic, hasAction } from '../utils/actions';
import { renderMissingEntity, ServiceFeedbackController } from '../utils/feedback';
import { defineCustomElement, shouldUpdateForHass } from '../utils/entities';
import { fetchEntityHistory } from '../utils/history';
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
} from '../utils/editor';
import { resolveColorRgb } from '../utils/thresholds';

export interface MatteTrendCardConfig {
  type: string;
  primary_entity: string;
  primary_label?: string;
  primary_color?: ColorValue;
  secondary_entity?: string;
  secondary_label?: string;
  secondary_color?: ColorValue;
  hours?: number;
  decimals?: number;
  show_extrema?: boolean;
  show_range_selector?: boolean;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface TrendPoint {
  t: number;
  v: number;
}

interface PlotPoint extends TrendPoint {
  x: number;
  y: number;
}

interface SeriesGeometry {
  path: string;
  areaPath: string;
  pts: PlotPoint[];
  min: number;
  max: number;
}

const DEFAULT_PRIMARY_RGB: [number, number, number] = [245, 158, 11];
const DEFAULT_SECONDARY_RGB: [number, number, number] = [96, 165, 250];
const MAX_SAMPLES = 48;
const VIEW_W = 300;
const VIEW_H = 72;

const RANGE_OPTIONS = [
  { label: '6h', hours: 6 },
  { label: '24h', hours: 24 },
  { label: '72h', hours: 72 },
  { label: '7d', hours: 168 },
] as const;

function formatRangeAxis(hours: number): string {
  if (hours >= 168 && hours % 24 === 0) return `${Math.round(hours / 24)}d ago`;
  return `${hours}h ago`;
}

function formatScrubTime(ms: number, spanHours: number): string {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  if (spanHours > 24) {
    const day = d.toLocaleDateString(undefined, { weekday: 'short' });
    return `${day} ${hh}:${mm}`;
  }
  return `${hh}:${mm}`;
}

export class MatteTrendCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _seriesA: { state: true },
    _seriesB: { state: true },
    _windowStart: { state: true },
    _windowEnd: { state: true },
    _activeHours: { state: true },
    _scrubX: { state: true },
    _loading: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTrendCardConfig;
  declare private _seriesA: TrendPoint[];
  declare private _seriesB: TrendPoint[];
  declare private _windowStart: number;
  declare private _windowEnd: number;
  declare private _activeHours: number | null;
  declare private _scrubX: number | null;
  declare private _loading: boolean;
  declare private _error: boolean;

  private _lastFetch = 0;
  private _fetchId = 0;
  private _touchPending = false;
  private _touchScrubbing = false;
  private _didScrubDrag = false;
  private _touchStartX = 0;
  private _touchStartY = 0;
  private _feedback = new ServiceFeedbackController(this);

  private _isPrimaryUnavailable(): boolean {
    const st = this.hass?.states?.[this._config?.primary_entity ?? '']?.state;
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
          this._config.primary_entity,
          'light',
          this._feedback.actionCallbacks,
        );
      } else if (this._isPrimaryUnavailable()) {
        executeAction(this, this.hass, { action: 'more-info' }, this._config.primary_entity, 'light');
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.primary_entity,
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
        this._config.primary_entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isPrimaryUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._seriesA = [];
    this._seriesB = [];
    this._windowStart = 0;
    this._windowEnd = 0;
    this._activeHours = null;
    this._scrubX = null;
    this._loading = false;
    this._error = false;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 6px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        box-sizing: border-box;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.interactive:active {
        transform: scale(0.99);
      }
      .card.interactive:focus-visible {
        box-shadow: var(--mm-focus-ring);
      }
      .top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .legend {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px 14px;
        font-size: 12px;
        color: var(--mm-muted);
        min-width: 0;
        flex: 1;
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        min-width: 0;
        white-space: nowrap;
      }
      .dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 6px;
        flex-shrink: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .val {
        color: var(--mm-text);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        margin-left: 3px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .scrub-time {
        font-size: 11px;
        font-weight: 600;
        color: var(--mm-text);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-pill);
        padding: 2px 8px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .range-pills {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        flex-shrink: 0;
      }
      .range-btn {
        appearance: none;
        font-family: inherit;
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        padding: 4px 7px;
        border-radius: var(--mm-radius-pill);
        cursor: pointer;
        font-variant-numeric: tabular-nums;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .range-btn:hover {
          color: var(--mm-text);
        }
      }
      .range-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
      }
      .range-btn:active {
        transform: scale(0.97);
      }
      .chart-wrap {
        position: relative;
        width: 100%;
        height: 76px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .chart-empty {
        height: 76px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: 100%;
        height: 76px;
        display: block;
        overflow: visible;
      }
      svg path {
        transition:
          opacity var(--mm-dur-glow) var(--mm-ease),
          stroke var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .scrub-line {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: color-mix(in srgb, var(--mm-text) 28%, transparent);
        pointer-events: none;
        transform: translateX(-0.5px);
      }
      .scrub-dot {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid var(--mm-bg);
        box-sizing: border-box;
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .extrema-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px 14px;
        font-size: 11px;
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
      }
      .extrema-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }
      .extrema-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--mm-subtle);
      }
    `,
  ];

  setConfig(config: MatteTrendCardConfig) {
    if (!config.primary_entity) throw new Error('Primary entity is required');
    const prev = this._config;
    const nextHours = config.hours ?? 24;
    const entityChanged =
      !prev ||
      prev.primary_entity !== config.primary_entity ||
      prev.secondary_entity !== config.secondary_entity ||
      (prev.hours ?? 24) !== nextHours;

    this._config = { hours: nextHours, ...config };
    if (entityChanged) {
      this._fetchId += 1;
      this._seriesA = [];
      this._seriesB = [];
      this._windowStart = 0;
      this._windowEnd = 0;
      this._activeHours = null;
      this._scrubX = null;
      this._lastFetch = 0;
      this._error = false;
    }
  }

  getCardSize() {
    const hasExtraRows = Boolean(
      this._config?.show_extrema || this._config?.show_range_selector,
    );
    return hasExtraRows ? 3 : 2;
  }

  getGridOptions() {
    const hasExtraRows = Boolean(
      this._config?.show_extrema || this._config?.show_range_selector,
    );
    return hasExtraRows
      ? { columns: 12, rows: 'auto' as const, min_columns: 12, min_rows: 2 }
      : { columns: 12, rows: 2, min_columns: 12, min_rows: 2 };
  }

  static getStubConfig(): MatteTrendCardConfig {
    return {
      type: 'custom:matte-trend-card',
      primary_entity: 'sensor.living_room_temperature',
      secondary_entity: 'sensor.living_room_humidity',
      hours: 24,
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'primary_entity', required: true, selector: { entity: { domain: 'sensor' } } },
        gridRow(
          { name: 'primary_label', selector: { text: {} } },
          { name: 'primary_color', selector: { color_rgb: {} } },
        ),
        { name: 'secondary_entity', selector: { entity: { domain: 'sensor' } } },
        gridRow(
          { name: 'secondary_label', selector: { text: {} } },
          { name: 'secondary_color', selector: { color_rgb: {} } },
        ),
        expandableSection('Chart Options', 'mdi:chart-areaspline', [
          gridRow(
            { name: 'hours', selector: { number: { min: 1, max: 168, mode: 'box' } } },
            { name: 'decimals', selector: { number: { min: 0, max: 4, step: 1, mode: 'box' } } },
          ),
          gridRow(
            { name: 'show_extrema', selector: { boolean: {} } },
            { name: 'show_range_selector', selector: { boolean: {} } },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        primary_entity: 'Primary Entity',
        primary_label: 'Primary Label',
        primary_color: 'Primary Line Color',
        secondary_entity: 'Secondary Entity',
        secondary_label: 'Secondary Label',
        secondary_color: 'Secondary Line Color',
        hours: 'Lookback Hours',
        decimals: 'Decimal Places',
        show_extrema: 'Show Min / Max Summary',
        show_range_selector: 'Show Timeframe Switcher',
      }),
      computeHelper: makeHelperComputer({
        hours: 'Default window (1–168 hours; uses statistics beyond 48h).',
        show_range_selector: 'Adds compact 6h / 24h / 72h / 7d pills above the chart.',
      }),
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return shouldUpdateForHass(changedProps, this.hass, [
      this._config?.primary_entity,
      this._config?.secondary_entity,
    ]);
  }

  updated() {
    if (this.hass && this._config && Date.now() - this._lastFetch > 300_000) {
      this._lastFetch = Date.now();
      queueMicrotask(() => {
        if (this.isConnected && this.hass && this._config) {
          void this._fetchHistory();
        }
      });
    }
  }

  private _effectiveHours(): number {
    return this._activeHours ?? this._config?.hours ?? 24;
  }

  private _selectRange(hours: number, e: Event) {
    e.stopPropagation();
    if (hours === this._effectiveHours()) return;
    fireHaptic(this, 'selection');
    this._activeHours = hours;
    this._scrubX = null;
    this._fetchHistory(true);
  }

  private _extractSeries(
    rawList: Array<{ s?: string; state?: string; lu?: number; lc?: number; last_updated?: string; last_changed?: string }> | undefined,
    entityId: string | undefined,
    startMs: number,
    endMs: number,
  ): TrendPoint[] {
    if (!entityId) return [];

    const parsed: Array<{ t: number | null; v: number }> = [];
    for (const p of rawList ?? []) {
      const v = Number(p.s ?? p.state);
      if (Number.isNaN(v)) continue;
      const rawTs = p.lu ?? p.lc ?? p.last_updated ?? p.last_changed;
      let t: number | null = null;
      if (typeof rawTs === 'number' && Number.isFinite(rawTs)) {
        t = rawTs < 1e12 ? rawTs * 1000 : rawTs;
      } else if (typeof rawTs === 'string') {
        const ms = Date.parse(rawTs);
        if (!Number.isNaN(ms)) t = ms;
      }
      parsed.push({ t, v });
    }

    const pts: TrendPoint[] = [];
    const span = Math.max(1, endMs - startMs);
    parsed.forEach((p, idx) => {
      const fallbackT =
        parsed.length > 1 ? startMs + (idx / (parsed.length - 1)) * span : startMs;
      const clampedT = Math.min(endMs, Math.max(startMs, p.t ?? fallbackT));
      pts.push({ t: clampedT, v: p.v });
    });

    pts.sort((a, b) => a.t - b.t);

    // Append current live value at "Now" (endMs)
    const liveEntity = this.hass?.states?.[entityId];
    const liveNum =
      liveEntity &&
      liveEntity.state !== 'unavailable' &&
      liveEntity.state !== 'unknown' &&
      liveEntity.state !== ''
        ? Number(liveEntity.state)
        : NaN;
    const nowVal = !Number.isNaN(liveNum)
      ? liveNum
      : pts.length > 0
        ? pts[pts.length - 1].v
        : NaN;

    if (!Number.isNaN(nowVal)) {
      if (pts.length === 0) {
        pts.push({ t: startMs, v: nowVal }, { t: endMs, v: nowVal });
      } else if (pts[pts.length - 1].t < endMs) {
        pts.push({ t: endMs, v: nowVal });
      } else {
        pts[pts.length - 1] = { t: endMs, v: nowVal };
      }
    }

    if (pts.length === 1) {
      pts.unshift({ t: startMs, v: pts[0].v });
      if (pts[1].t < endMs) {
        pts.push({ t: endMs, v: pts[1].v });
      }
    }

    if (pts.length <= MAX_SAMPLES) return pts;

    // Timestamp-preserving uniform resampling from first point to endMs ("Now")
    const firstT = pts[0].t;
    const lastT = pts[pts.length - 1].t;
    const rangeT = Math.max(1, lastT - firstT);
    const out: TrendPoint[] = [];
    let cursor = 0;

    for (let i = 0; i < MAX_SAMPLES; i++) {
      const targetT =
        i === 0
          ? firstT
          : i === MAX_SAMPLES - 1
            ? lastT
            : firstT + (i / (MAX_SAMPLES - 1)) * rangeT;

      while (cursor < pts.length - 2 && pts[cursor + 1].t <= targetT) {
        cursor += 1;
      }

      const p0 = pts[cursor];
      const p1 = pts[cursor + 1];
      if (!p1 || p1.t <= p0.t || targetT <= p0.t) {
        out.push({ t: targetT, v: p0.v });
      } else if (targetT >= p1.t) {
        out.push({ t: targetT, v: p1.v });
      } else {
        const ratio = (targetT - p0.t) / (p1.t - p0.t);
        out.push({ t: targetT, v: p0.v + (p1.v - p0.v) * ratio });
      }
    }

    return out;
  }

  private async _fetchHistory(forceLoading = false) {
    const fetchId = ++this._fetchId;
    this._lastFetch = Date.now();
    this._loading = forceLoading || (this._seriesA.length === 0 && this._seriesB.length === 0);
    this._error = false;
    const hours = this._effectiveHours();
    const end = new Date();
    const start = new Date(end.getTime() - hours * 3600 * 1000);
    const startMs = start.getTime();
    const endMs = end.getTime();
    const ids = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean) as string[];

    try {
      const res = await fetchEntityHistory(this.hass, ids, start, end);

      if (fetchId !== this._fetchId) return;

      this._windowStart = startMs;
      this._windowEnd = endMs;
      this._seriesA = this._extractSeries(res?.[this._config.primary_entity], this._config.primary_entity, startMs, endMs);
      this._seriesB = this._extractSeries(
        this._config.secondary_entity ? res?.[this._config.secondary_entity] : undefined,
        this._config.secondary_entity,
        startMs,
        endMs,
      );
    } catch {
      if (fetchId !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      if (fetchId === this._fetchId) {
        this._loading = false;
      }
    }
  }

  private _buildGeometry(
    points: TrendPoint[],
    startMs: number,
    endMs: number,
    yMinOffset: number,
    yMaxOffset: number,
  ): SeriesGeometry | null {
    if (points.length < 2) return null;
    const vals = points.map((p) => p.v);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const isFlat = max === min;
    const spanT = Math.max(1, endMs - startMs);
    const midY = (yMinOffset + yMaxOffset) / 2;

    const pts: PlotPoint[] = points.map((p) => {
      const ratioX = Math.min(1, Math.max(0, (p.t - startMs) / spanT));
      const x = ratioX * VIEW_W;
      const y = isFlat
        ? midY
        : yMaxOffset - ((p.v - min) / (max - min)) * (yMaxOffset - yMinOffset);
      return { ...p, x, y };
    });

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midYpt = (pts[i].y + pts[i + 1].y) / 2;
      d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midYpt.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    const path = `${d} T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    const areaPath = `${path} L ${last.x.toFixed(1)} ${VIEW_H} L ${pts[0].x.toFixed(1)} ${VIEW_H} Z`;
    return { path, areaPath, pts, min, max };
  }

  private _sampleAtTime(geom: SeriesGeometry | null, targetT: number): PlotPoint | null {
    if (!geom || geom.pts.length === 0) return null;
    const pts = geom.pts;
    if (targetT < pts[0].t - 1000) return null;
    if (targetT <= pts[0].t) return pts[0];
    if (targetT >= pts[pts.length - 1].t) return pts[pts.length - 1];

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (targetT >= a.t && targetT <= b.t) {
        const dt = b.t - a.t;
        const k = dt > 0 ? (targetT - a.t) / dt : 0;
        return {
          t: targetT,
          v: a.v + (b.v - a.v) * k,
          x: a.x + (b.x - a.x) * k,
          y: a.y + (b.y - a.y) * k,
        };
      }
    }
    return pts[pts.length - 1];
  }

  private _updateScrubFromEvent(e: PointerEvent) {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    this._scrubX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  }

  private _onChartPointerDown(e: PointerEvent) {
    this._didScrubDrag = false;
    this._touchStartX = e.clientX;
    this._touchStartY = e.clientY;
    if (e.pointerType === 'mouse') {
      e.stopPropagation();
      this._touchScrubbing = true;
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
      this._updateScrubFromEvent(e);
    } else {
      this._touchPending = true;
    }
  }

  private _onChartPointerMove(e: PointerEvent) {
    if (this._touchPending) {
      const dx = Math.abs(e.clientX - this._touchStartX);
      const dy = Math.abs(e.clientY - this._touchStartY);
      if (dx >= 6 && dx >= dy) {
        this._touchPending = false;
        this._touchScrubbing = true;
        this._didScrubDrag = true;
        e.stopPropagation();
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unsupported
        }
        this._updateScrubFromEvent(e);
      } else if (dy > 8 && dy > dx) {
        this._touchPending = false;
      }
      return;
    }

    if (e.pointerType === 'mouse' || this._touchScrubbing) {
      if (this._touchScrubbing) {
        e.stopPropagation();
        if (Math.abs(e.clientX - this._touchStartX) >= 4) {
          this._didScrubDrag = true;
        }
      }
      this._updateScrubFromEvent(e);
    }
  }

  private _onChartPointerUp(e: PointerEvent) {
    this._touchPending = false;
    if (this._touchScrubbing) {
      e.stopPropagation();
      this._touchScrubbing = false;
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      if (e.pointerType !== 'mouse') {
        this._scrubX = null;
      }
    }
  }

  private _onChartPointerLeave(e: PointerEvent) {
    if (e.pointerType === 'mouse') {
      this._touchPending = false;
      this._touchScrubbing = false;
      this._scrubX = null;
    }
  }

  private _formatValue(val: number, unit: string, isSecondary: boolean): string {
    const rawDec = this._config.decimals;
    if (rawDec !== undefined && rawDec !== null && String(rawDec) !== '') {
      const numDec = Number(rawDec);
      if (Number.isFinite(numDec)) {
        const dec = Math.min(4, Math.max(0, Math.round(numDec)));
        return `${val.toFixed(dec)}${unit}`;
      }
    }
    if (isSecondary && unit === '%') {
      return `${Math.round(val)}${unit}`;
    }
    return `${val.toFixed(1)}${unit}`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const eA = this.hass.states[this._config.primary_entity];
    const eB = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : undefined;
    if (!eA && !eB) return renderMissingEntity(this._config.primary_entity);

    const aUnavail = !eA || eA.state === 'unavailable' || eA.state === 'unknown';
    const bUnavail = this._config.secondary_entity
      ? !eB || eB.state === 'unavailable' || eB.state === 'unknown'
      : true;
    const isUnavailable = aUnavail && bUnavail;

    const rgbA = resolveColorRgb(this._config.primary_color, DEFAULT_PRIMARY_RGB);
    const rgbB = resolveColorRgb(this._config.secondary_color, DEFAULT_SECONDARY_RGB);
    const hexA = rgbToHex(rgbA);
    const hexB = rgbToHex(rgbB);

    const hasA = this._seriesA.length >= 2;
    const hasB = this._seriesB.length >= 2;
    const dual = hasA && hasB;

    const geomA = hasA
      ? this._buildGeometry(
          this._seriesA,
          this._windowStart,
          this._windowEnd,
          dual ? 6 : 6,
          dual ? 40 : 66,
        )
      : null;
    const geomB = hasB
      ? this._buildGeometry(
          this._seriesB,
          this._windowStart,
          this._windowEnd,
          dual ? 32 : 6,
          66,
        )
      : null;

    const hasChartData = Boolean(geomA || geomB);
    const activeHours = this._effectiveHours();

    const isScrubbing = this._scrubX !== null && hasChartData && this._windowEnd > this._windowStart;
    const scrubTimeMs = isScrubbing
      ? this._windowStart + this._scrubX! * (this._windowEnd - this._windowStart)
      : null;
    const sampleA = isScrubbing && scrubTimeMs !== null ? this._sampleAtTime(geomA, scrubTimeMs) : null;
    const sampleB = isScrubbing && scrubTimeMs !== null ? this._sampleAtTime(geomB, scrubTimeMs) : null;

    const labelA =
      this._config.primary_label || eA?.attributes.friendly_name || this._config.primary_entity;
    const labelB =
      this._config.secondary_label || eB?.attributes.friendly_name || this._config.secondary_entity || '';
    const unitA = eA?.attributes.unit_of_measurement || '';
    const unitB = eB?.attributes.unit_of_measurement || '';

    const displayValA = sampleA
      ? this._formatValue(sampleA.v, unitA, false)
      : aUnavail || !eA || Number.isNaN(Number(eA.state))
        ? 'Unavailable'
        : this._formatValue(Number(eA.state), unitA, false);

    const displayValB = sampleB
      ? this._formatValue(sampleB.v, unitB, true)
      : !eB || eB.state === 'unavailable' || eB.state === 'unknown' || Number.isNaN(Number(eB.state))
        ? 'Unavailable'
        : this._formatValue(Number(eB.state), unitB, true);

    const isInteractive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    const lineFilterA = `drop-shadow(0 0 4px ${rgba(rgbA, 0.55)}) drop-shadow(0 0 10px ${rgba(rgbA, 0.28)})`;
    const lineFilterB = `drop-shadow(0 0 4px ${rgba(rgbB, 0.55)}) drop-shadow(0 0 10px ${rgba(rgbB, 0.28)})`;

    return html`
      <div
        class="card ${isInteractive ? 'interactive' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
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
        ${this._feedback.renderConfirm()}
        <div class="top-bar">
          <div class="legend">
            ${eA
              ? html`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${hexA};box-shadow:0 0 8px ${rgba(rgbA, 0.55)};"
                  ></span>
                  ${labelA} ·<span
                    class="val"
                    style=${sampleA ? `color:${accentTextColor(hexA)};` : ''}
                    >${displayValA}</span
                  >
                </span>`
              : ''}
            ${eB
              ? html`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${hexB};box-shadow:0 0 8px ${rgba(rgbB, 0.55)};"
                  ></span>
                  ${labelB} ·<span
                    class="val"
                    style=${sampleB ? `color:${accentTextColor(hexB)};` : ''}
                    >${displayValB}</span
                  >
                </span>`
              : ''}
          </div>
          ${isScrubbing && scrubTimeMs !== null
            ? html`<span class="scrub-time">${formatScrubTime(scrubTimeMs, activeHours)}</span>`
            : this._config.show_range_selector
              ? html`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(e: Event) => e.stopPropagation()}
                    @pointerup=${(e: Event) => e.stopPropagation()}
                    @keydown=${(e: Event) => e.stopPropagation()}
                    @click=${(e: Event) => e.stopPropagation()}
                  >
                    ${RANGE_OPTIONS.map(
                      (opt) => html`
                        <button
                          type="button"
                          class="range-btn ${activeHours === opt.hours ? 'active' : ''}"
                          aria-pressed=${activeHours === opt.hours ? 'true' : 'false'}
                          @click=${(e: Event) => this._selectRange(opt.hours, e)}
                        >
                          ${opt.label}
                        </button>
                      `,
                    )}
                  </div>
                `
              : nothing}
        </div>

        ${hasChartData
          ? html`
              <div
                class="chart-wrap"
                @pointerdown=${this._onChartPointerDown}
                @pointermove=${this._onChartPointerMove}
                @pointerup=${this._onChartPointerUp}
                @pointercancel=${this._onChartPointerUp}
                @pointerleave=${this._onChartPointerLeave}
                @click=${(e: Event) => {
                  if (this._didScrubDrag) {
                    e.stopPropagation();
                    this._didScrubDrag = false;
                  }
                }}
              >
                <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${hexA} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${hexA} stop-opacity="0" />
                    </linearGradient>
                    <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${hexB} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${hexB} stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  ${geomA
                    ? svg`
                        <path d=${geomA.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${geomA.path}
                          fill="none"
                          stroke=${hexA}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${lineFilterA};"
                        ></path>
                      `
                    : ''}
                  ${geomB
                    ? svg`
                        <path d=${geomB.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${geomB.path}
                          fill="none"
                          stroke=${hexB}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${lineFilterB};"
                        ></path>
                      `
                    : ''}
                </svg>
                ${isScrubbing
                  ? html`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX! * 100).toFixed(2)}%;"
                      ></div>
                      ${sampleA
                        ? html`
                            <div
                              class="scrub-dot"
                              style="left:${((sampleA.x / VIEW_W) * 100).toFixed(2)}%;top:${((sampleA.y / VIEW_H) * 100).toFixed(2)}%;background:${hexA};box-shadow:0 0 10px ${rgba(rgbA, 0.85)};"
                            ></div>
                          `
                        : nothing}
                      ${sampleB
                        ? html`
                            <div
                              class="scrub-dot"
                              style="left:${((sampleB.x / VIEW_W) * 100).toFixed(2)}%;top:${((sampleB.y / VIEW_H) * 100).toFixed(2)}%;background:${hexB};box-shadow:0 0 10px ${rgba(rgbB, 0.85)};"
                            ></div>
                          `
                        : nothing}
                    `
                  : nothing}
              </div>
            `
          : this._loading
            ? html`<div class="chart-empty"><div class="mm-shimmer" style="width:100%;height:52px;"></div></div>`
            : html`<div class="chart-empty">
                <span class="mm-inline-msg ${this._error ? 'error' : ''}">
                  <ha-icon icon=${this._error ? 'mdi:alert-circle-outline' : 'mdi:chart-line-variant'} style="--mdc-icon-size:15px;"></ha-icon>
                  ${this._error ? 'History unavailable' : 'No history data yet'}
                </span>
              </div>`}

        ${this._config.show_extrema && (geomA || geomB)
          ? html`
              <div class="extrema-row">
                ${geomA
                  ? html`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${hexA};"></span>
                        <span>↓ ${this._formatValue(geomA.min, unitA, false)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(geomA.max, unitA, false)}</span>
                      </span>
                    `
                  : nothing}
                ${geomB
                  ? html`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${hexB};"></span>
                        <span>↓ ${this._formatValue(geomB.min, unitB, true)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(geomB.max, unitB, true)}</span>
                      </span>
                    `
                  : nothing}
              </div>
            `
          : nothing}

        <div class="axis">
          <span>${formatRangeAxis(activeHours)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
}

defineCustomElement('matte-trend-card', MatteTrendCard);
