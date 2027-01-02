import { LitElement, html, css, PropertyValues, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import { labeledPillSectionStyles, powerButtonStyles, scheduleDialogStyles } from '../styles/shared';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  ColorValue,
  HomeAssistant,
  interpolateRgb,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
  sliderBubbleVars,
  sliderThumbPos,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  OptimisticToggleController,
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  getAutoScheduleIds,
  ScheduleTimerController,
} from '../utils/schedule';
import { defineCustomElement, shouldUpdateForHass } from '../utils/entities';
import {
  ACCENT_OPTIONS,
  emitConfigChanged,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface MatteLightPresetConfig {
  name?: string;
  icon?: string;
  entity?: string;
  rgb_color?: ColorValue;
  color_temp_kelvin?: number;
  brightness_pct?: number;
  effect?: string;
}

export type LightPresetEntry = string | MatteLightPresetConfig;

export interface MatteLightCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  show_power?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  dimmable?: boolean;
  color_support?: boolean;
  color_temp?: boolean;
  collapse_when_off?: boolean;
  show_effects?: boolean;
  scene_entity?: string;
  pinned_scenes?: string[];
  presets?: LightPresetEntry[];
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  accent?: string;
}

function normalizePinnedScenes(list?: string[]): string[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

function normalizeLightPreset(entry: LightPresetEntry): MatteLightPresetConfig | null {
  if (typeof entry === 'string') {
    const entity = entry.trim();
    return entity ? { entity } : null;
  }
  if (!entry || typeof entry !== 'object') return null;
  const out: MatteLightPresetConfig = {};
  if (typeof entry.entity === 'string' && entry.entity.trim()) out.entity = entry.entity.trim();
  if (typeof entry.name === 'string' && entry.name.trim()) out.name = entry.name.trim();
  if (typeof entry.icon === 'string' && entry.icon.trim()) out.icon = entry.icon.trim();
  if (entry.rgb_color !== undefined) out.rgb_color = entry.rgb_color;
  if (
    entry.color_temp_kelvin !== undefined &&
    entry.color_temp_kelvin !== null &&
    Number.isFinite(Number(entry.color_temp_kelvin))
  ) {
    out.color_temp_kelvin = Math.round(Number(entry.color_temp_kelvin));
  }
  if (
    entry.brightness_pct !== undefined &&
    entry.brightness_pct !== null &&
    Number.isFinite(Number(entry.brightness_pct))
  ) {
    out.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(entry.brightness_pct))));
  }
  if (typeof entry.effect === 'string' && entry.effect.trim()) out.effect = entry.effect.trim();

  if (
    !out.entity &&
    !out.name &&
    out.rgb_color === undefined &&
    out.color_temp_kelvin === undefined &&
    out.brightness_pct === undefined &&
    !out.effect
  ) {
    return null;
  }
  return out;
}

function serializeLightPreset(preset: MatteLightPresetConfig): LightPresetEntry {
  const entity = preset.entity?.trim();
  const name = preset.name?.trim();
  const icon = preset.icon?.trim();
  if (
    entity &&
    !name &&
    !icon &&
    preset.rgb_color === undefined &&
    preset.color_temp_kelvin === undefined &&
    preset.brightness_pct === undefined &&
    !preset.effect
  ) {
    return entity;
  }
  const out: MatteLightPresetConfig = {};
  if (entity) out.entity = entity;
  if (name) out.name = name;
  if (icon) out.icon = icon;
  if (preset.rgb_color !== undefined) out.rgb_color = preset.rgb_color;
  if (preset.color_temp_kelvin !== undefined) out.color_temp_kelvin = preset.color_temp_kelvin;
  if (preset.brightness_pct !== undefined) out.brightness_pct = preset.brightness_pct;
  if (preset.effect) out.effect = preset.effect;
  return out;
}

const KELVIN_PRESETS = [2700, 4000, 5500] as const;
const COLOR_CAPABLE_MODES = new Set(['hs', 'xy', 'rgb', 'rgbw', 'rgbww']);

interface ColorPreset {
  label: string;
  rgb: [number, number, number];
}

const COLOR_PRESETS: ColorPreset[] = [
  { label: 'Warm', rgb: [255, 196, 120] },
  { label: 'Amber', rgb: [245, 158, 11] },
  { label: 'Coral', rgb: [248, 113, 113] },
  { label: 'Rose', rgb: [244, 114, 182] },
  { label: 'Violet', rgb: [167, 139, 250] },
  { label: 'Blue', rgb: [96, 165, 250] },
  { label: 'Cyan', rgb: [56, 189, 248] },
  { label: 'Mint', rgb: [52, 211, 153] },
];

const FALLBACK_AMBER_RGB: [number, number, number] = [245, 158, 11];
const KELVIN_WARM_RGB: [number, number, number] = [255, 179, 71];
const KELVIN_COOL_RGB: [number, number, number] = [207, 232, 255];

function isSameRgb(a: [number, number, number], b: [number, number, number]): boolean {
  return Math.abs(a[0] - b[0]) <= 10 && Math.abs(a[1] - b[1]) <= 10 && Math.abs(a[2] - b[2]) <= 10;
}

/** Dedicated minimalist matte card for Home Assistant `light` entities. */
export class MatteLightCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftPct: { state: true },
    _draftRgb: { state: true },
    _draftKelvin: { state: true },
    _draftScene: { state: true },
    _modeTab: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteLightCardConfig;
  declare private _draftPct: number | null;
  declare private _draftRgb: [number, number, number] | null;
  declare private _draftKelvin: number | null;
  declare private _draftScene: string | null;
  declare private _modeTab: 'color' | 'white' | null;

  private _isDragging = false;
  private _isDraggingKelvin = false;
  private _lastEntityRef: unknown = null;
  private _lastRgbEntityRef: unknown = null;
  private _lastKelvinEntityRef: unknown = null;
  private _lastSceneRef: unknown = null;
  private _clearDraftTimer: number | null = null;
  private _clearRgbDraftTimer: number | null = null;
  private _clearKelvinDraftTimer: number | null = null;
  private _clearSceneTimer: number | null = null;
  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _optimistic = new OptimisticToggleController(this);

  private _isEntityUnavailable(): boolean {
    const state = this.hass?.states?.[this._config?.entity ?? '']?.state;
    return state === 'unavailable' || state === 'unknown';
  }

  private _effectiveTapAction(): ActionConfig | undefined {
    if (!this._config) return undefined;
    if (this._config.tap_action !== undefined) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: 'more-info' };
    return { action: 'toggle' };
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      const tap = this._effectiveTapAction();
      if (!this.hass || !this._config || !hasAction(tap)) return;
      executeAction(
        this,
        this.hass,
        tap,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    onHold: () => {
      if (!this.hass || !this._config || !hasAction(this._config.hold_action)) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.entity,
        'medium',
        this._feedback.actionCallbacks,
      );
    },
    onDoubleTap: () => {
      if (!this.hass || !this._config || !hasAction(this._config.double_tap_action)) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._effectiveTapAction()),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._draftPct = null;
    this._draftRgb = null;
    this._draftKelvin = null;
    this._draftScene = null;
    this._modeTab = null;
  }

  static styles = [
    matteTokens,
    powerButtonStyles,
    labeledPillSectionStyles,
    scheduleDialogStyles,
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
      .card.compact {
        min-height: 56px;
        padding: 7px 16px;
        justify-content: center;
        gap: 0;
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
      .header.interactive:active .icon-circle {
        transform: scale(0.93);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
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
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .card.compact .title {
        font-size: 14px;
        line-height: 1.2;
      }
      .card.compact .sub {
        font-size: 12px;
        line-height: 1.2;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
          transform: scale(1.12);
        }
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .color-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding-top: 2px;
      }
      .swatches {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 1;
        min-width: 0;
        flex-wrap: wrap;
        gap: 6px;
      }
      .swatch {
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--mm-border);
        cursor: pointer;
        flex-shrink: 0;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .swatch:hover {
          transform: scale(1.1);
        }
      }
      .swatch:active {
        transform: scale(0.92);
      }
      .color-picker-wrap {
        position: relative;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        flex-shrink: 0;
        overflow: hidden;
        cursor: pointer;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .color-picker-wrap:hover {
          transform: scale(1.08);
          color: var(--mm-text);
        }
      }
      .color-picker-wrap input[type='color'] {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        padding: 0;
        border: none;
        cursor: pointer;
      }
      .mode-toggle {
        display: inline-flex;
        align-self: flex-start;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
      }
      .mode-btn {
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        padding: 5px 12px;
        border-radius: var(--mm-radius-pill);
        cursor: pointer;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .mode-btn:hover {
          color: var(--mm-text);
        }
      }
      .mode-btn:active {
        transform: scale(0.97);
      }
      .mode-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
      }
      .card.unavailable .mode-toggle,
      .card.unavailable .kelvin-presets,
      .card.unavailable .presets-row,
      .card.unavailable .effects-row {
        pointer-events: none;
      }
      .kelvin-panel {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .kelvin-presets {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .preset-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        --mdc-icon-size: 14px;
      }
      .preset-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.22);
        box-sizing: border-box;
      }
      .chip-btn {
        appearance: none;
        font-family: inherit;
        min-height: 32px;
        padding: 4px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .chip-btn:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .chip-btn:not(:disabled):active {
        transform: scale(0.95);
      }
      .chip-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._ticker.sync(this._config?.secondary_info);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    this._schedule.clear();
    this._optimistic.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    if (this._clearRgbDraftTimer !== null) {
      window.clearTimeout(this._clearRgbDraftTimer);
      this._clearRgbDraftTimer = null;
    }
    if (this._clearKelvinDraftTimer !== null) {
      window.clearTimeout(this._clearKelvinDraftTimer);
      this._clearKelvinDraftTimer = null;
    }
    if (this._clearSceneTimer !== null) {
      window.clearTimeout(this._clearSceneTimer);
      this._clearSceneTimer = null;
    }
    this._ticker.clear();
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (changedProps.has('hass') && this._config?.entity) {
      const entity = this.hass?.states[this._config.entity];
      this._optimistic.reconcile(entity);
      if (!this._isDragging && this._draftPct !== null && entity !== this._lastEntityRef) {
        this._draftPct = null;
      }
      if (this._draftRgb !== null && entity !== this._lastRgbEntityRef) {
        this._draftRgb = null;
      }
      if (!this._isDraggingKelvin && this._draftKelvin !== null && entity !== this._lastKelvinEntityRef) {
        this._draftKelvin = null;
      }
    }
    if (
      changedProps.has('hass') &&
      this._draftScene !== null &&
      this._config?.scene_entity &&
      this.hass?.states[this._config.scene_entity] !== this._lastSceneRef
    ) {
      this._draftScene = null;
    }
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    const presetEntities = (this._config?.presets ?? []).map((p) =>
      typeof p === 'string' ? p : p?.entity,
    );
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
      this._config?.scene_entity,
      ...presetEntities,
    ]);
  }

  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    this._schedule.syncHaTimer(this.hass, this._config?.entity);
  }

  setConfig(config: MatteLightCardConfig) {
    if (!config.entity) throw new Error('Light entity is required');
    this._config = {
      ...config,
      secondary_info: config.secondary_info || 'state',
      accent: config.accent || 'amber',
    };
    this._ticker.sync(this._config.secondary_info);
  }

  public getCardSize(): number {
    const hasPresets =
      (Boolean(this._config?.scene_entity) && normalizePinnedScenes(this._config?.pinned_scenes).length > 0) ||
      (Array.isArray(this._config?.presets) && this._config.presets.length > 0);
    const compact =
      this._config?.dimmable === false &&
      this._config?.color_support === false &&
      this._config?.color_temp === false &&
      !hasPresets &&
      !this._config?.show_effects;
    return compact ? 1 : 3;
  }

  getGridOptions() {
    const hasPresets =
      (Boolean(this._config?.scene_entity) && normalizePinnedScenes(this._config?.pinned_scenes).length > 0) ||
      (Array.isArray(this._config?.presets) && this._config.presets.length > 0);
    const compact =
      this._config?.dimmable === false &&
      this._config?.color_support === false &&
      this._config?.color_temp === false &&
      !hasPresets &&
      !this._config?.show_effects;
    return compact
      ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 }
      : { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteLightCardConfig {
    return {
      type: 'custom:matte-light-card',
      entity: 'light.living_room',
      name: 'Living Room Light',
      icon: 'mdi:lightbulb',
      secondary_info: 'state',
      accent: 'amber',
    };
  }

  static getConfigElement() {
    return document.createElement('matte-light-card-editor');
  }

  private _togglePower(currentlyOn: boolean) {
    const entity = this.hass?.states[this._config.entity];
    this._optimistic.callService(
      !currentlyOn,
      entity,
      this._feedback,
      this.hass,
      'light',
      'toggle',
      {},
      'light',
      { entity_id: this._config.entity },
    );
  }

  private _selectSceneOption(sceneEntityId: string, option: string) {
    this._draftScene = option;
    this._lastSceneRef = this.hass?.states[sceneEntityId] ?? null;
    if (this._clearSceneTimer !== null) {
      window.clearTimeout(this._clearSceneTimer);
    }
    this._clearSceneTimer = window.setTimeout(() => {
      this._draftScene = null;
      this._clearSceneTimer = null;
    }, 1500);

    fireHaptic(this, 'selection');
    const res = this.hass.callService(
      'select',
      'select_option',
      { option },
      { entity_id: sceneEntityId },
    );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftScene = null;
      });
    }
    this._feedback.track(res);
  }

  private _activatePreset(preset: MatteLightPresetConfig) {
    fireHaptic(this, 'selection');
    if (preset.entity) {
      const domain = preset.entity.includes('.') ? preset.entity.split('.')[0] : 'scene';
      this._feedback.run(() =>
        this.hass.callService(domain, 'turn_on', {}, { entity_id: preset.entity }),
      );
      return;
    }

    const entity = this.hass?.states[this._config.entity];
    const data: Record<string, any> = {};
    let setRgb = false;
    let setKelvin = false;
    let setPct = false;

    if (preset.rgb_color !== undefined) {
      const rgb = parseRgb(preset.rgb_color, FALLBACK_AMBER_RGB);
      data.rgb_color = rgb;
      this._draftRgb = rgb;
      this._lastRgbEntityRef = entity ?? null;
      setRgb = true;
      if (this._clearRgbDraftTimer !== null) window.clearTimeout(this._clearRgbDraftTimer);
      this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null;
        this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (preset.color_temp_kelvin !== undefined) {
      const kelvin = Math.round(Number(preset.color_temp_kelvin));
      data.color_temp_kelvin = kelvin;
      this._draftKelvin = kelvin;
      this._lastKelvinEntityRef = entity ?? null;
      setKelvin = true;
      if (this._clearKelvinDraftTimer !== null) window.clearTimeout(this._clearKelvinDraftTimer);
      this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null;
        this._clearKelvinDraftTimer = null;
      }, 1500);
    }

    if (preset.brightness_pct !== undefined) {
      const pct = Math.min(100, Math.max(1, Math.round(Number(preset.brightness_pct))));
      data.brightness_pct = pct;
      this._draftPct = pct;
      this._lastEntityRef = entity ?? null;
      setPct = true;
      if (this._clearDraftTimer !== null) window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null;
        this._clearDraftTimer = null;
      }, 1500);
    }

    if (preset.effect) {
      data.effect = preset.effect;
    }

    this._optimistic.run(true, entity, this._feedback, () => {
      const res = this.hass.callService('light', 'turn_on', data, {
        entity_id: this._config.entity,
      });
      if (res && typeof (res as Promise<any>).catch === 'function') {
        (res as Promise<any>).catch(() => {
          if (setRgb) this._draftRgb = null;
          if (setKelvin) this._draftKelvin = null;
          if (setPct) this._draftPct = null;
        });
      }
      return res;
    });
  }

  private _onBrightnessInput(e: Event) {
    this._isDragging = true;
    this._draftPct = Number((e.target as HTMLInputElement).value);
  }

  private _onBrightnessChange(e: Event) {
    const pct = Math.min(100, Math.max(0, Math.round(Number((e.target as HTMLInputElement).value))));
    this._isDragging = false;
    this._draftPct = pct;
    this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;

    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
    }
    this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null;
      this._clearDraftTimer = null;
    }, 1500);

    fireHaptic(this, 'light');
    const res =
      pct === 0
        ? this.hass.callService('light', 'turn_off', {}, { entity_id: this._config.entity })
        : this.hass.callService(
            'light',
            'turn_on',
            { brightness_pct: pct },
            { entity_id: this._config.entity },
          );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftPct = null;
      });
    }
    this._feedback.track(res);
  }

  private _setKelvin(kelvin: number, haptic: 'light' | 'selection' = 'selection') {
    this._isDraggingKelvin = false;
    this._draftKelvin = kelvin;
    this._lastKelvinEntityRef = this.hass?.states[this._config.entity] ?? null;

    if (this._clearKelvinDraftTimer !== null) {
      window.clearTimeout(this._clearKelvinDraftTimer);
    }
    this._clearKelvinDraftTimer = window.setTimeout(() => {
      this._draftKelvin = null;
      this._clearKelvinDraftTimer = null;
    }, 1500);

    fireHaptic(this, haptic);
    const res = this.hass.callService(
      'light',
      'turn_on',
      { color_temp_kelvin: kelvin },
      { entity_id: this._config.entity },
    );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftKelvin = null;
      });
    }
    this._feedback.track(res);
  }

  private _setEffect(effect: string) {
    this._feedback.callService(
      this.hass,
      'light',
      'turn_on',
      { effect },
      'selection',
      { entity_id: this._config.entity },
    );
  }

  private _onKelvinInput(e: Event) {
    this._isDraggingKelvin = true;
    this._draftKelvin = Number((e.target as HTMLInputElement).value);
  }

  private _onKelvinChange(e: Event, minK: number, maxK: number) {
    const kelvin = Math.min(
      maxK,
      Math.max(minK, Math.round(Number((e.target as HTMLInputElement).value))),
    );
    this._setKelvin(kelvin, 'light');
  }

  private _setModeTab(tab: 'color' | 'white') {
    this._modeTab = tab;
    fireHaptic(this, 'selection');
  }

  private _setRgbColor(rgb: [number, number, number]) {
    this._draftRgb = null;
    this._feedback.callService(
      this.hass,
      'light',
      'turn_on',
      { rgb_color: rgb },
      'selection',
      { entity_id: this._config.entity },
    );
  }

  private _onColorInput(e: Event, fallback: [number, number, number]) {
    const hex = (e.target as HTMLInputElement).value;
    this._draftRgb = parseRgb(hex, fallback);
  }

  private _onColorChange(e: Event, fallback: [number, number, number]) {
    const hex = (e.target as HTMLInputElement).value;
    const rgb = parseRgb(hex, fallback);
    this._setRgbColor(rgb);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const rawIsOn = entity.state === 'on';
    const isUnavailable = entity.state === 'unavailable' || entity.state === 'unknown';
    const isOn = isUnavailable ? false : (this._optimistic.value ?? rawIsOn);
    const showPower = this._config.show_power !== false;

    const supportedModes: string[] = Array.isArray(entity.attributes.supported_color_modes)
      ? entity.attributes.supported_color_modes.map((m: unknown) => String(m).toLowerCase())
      : [];
    const hasModesAttr = supportedModes.length > 0;

    const dimmable =
      this._config.dimmable !== undefined
        ? Boolean(this._config.dimmable)
        : hasModesAttr
          ? supportedModes.some((m) => m !== 'onoff' && m !== 'unknown')
          : true;
    const colorSupport =
      this._config.color_support !== undefined
        ? Boolean(this._config.color_support)
        : hasModesAttr
          ? supportedModes.some((m) => COLOR_CAPABLE_MODES.has(m))
          : false;
    const colorTemp =
      this._config.color_temp !== undefined
        ? Boolean(this._config.color_temp)
        : hasModesAttr
          ? supportedModes.includes('color_temp')
          : false;

    const bothColorModes = colorSupport && colorTemp;
    const activeTab: 'color' | 'white' = bothColorModes
      ? (this._modeTab ?? (entity.attributes.color_mode === 'color_temp' ? 'white' : 'color'))
      : colorTemp
        ? 'white'
        : 'color';

    const accentObj = ACCENTS[this._config.accent || 'amber'] || ACCENTS.amber;
    const accentRgb = parseRgb(accentObj.hex, FALLBACK_AMBER_RGB);

    const rawRgb = entity.attributes.rgb_color;
    const hasLiveRgb =
      isOn &&
      Array.isArray(rawRgb) &&
      rawRgb.length >= 3 &&
      !rawRgb.slice(0, 3).some((v) => Number.isNaN(Number(v)));
    const liveRgb = hasLiveRgb
      ? parseRgb(rawRgb as [number, number, number], accentRgb)
      : null;

    const activeRgb = this._draftRgb ?? liveRgb ?? accentRgb;
    const activeHex = rgbToHex(activeRgb);

    const rawBrightness = entity.attributes.brightness;
    const hasBrightness =
      rawBrightness !== null &&
      rawBrightness !== undefined &&
      rawBrightness !== '' &&
      !Number.isNaN(Number(rawBrightness));
    const entityPct = hasBrightness
      ? Math.min(100, Math.max(0, Math.round((Number(rawBrightness) / 255) * 100)))
      : isOn
        ? 100
        : 0;
    const pct = Math.min(100, Math.max(0, this._draftPct ?? entityPct));

    const rawMinK = Number(entity.attributes.min_color_temp_kelvin ?? 2000);
    const rawMaxK = Number(entity.attributes.max_color_temp_kelvin ?? 6500);
    const minK = !Number.isNaN(rawMinK) && rawMinK > 0 ? rawMinK : 2000;
    const maxK = !Number.isNaN(rawMaxK) && rawMaxK > minK ? rawMaxK : Math.max(minK + 500, 6500);
    const rawKelvin = entity.attributes.color_temp_kelvin;
    const hasKelvin =
      rawKelvin !== null &&
      rawKelvin !== undefined &&
      rawKelvin !== '' &&
      !Number.isNaN(Number(rawKelvin));
    const entityKelvin = hasKelvin
      ? Math.min(maxK, Math.max(minK, Math.round(Number(rawKelvin))))
      : Math.round((minK + maxK) / 2);
    const kelvin = Math.min(maxK, Math.max(minK, Math.round(this._draftKelvin ?? entityKelvin)));
    const kelvinPct = maxK > minK ? Math.min(100, Math.max(0, ((kelvin - minK) / (maxK - minK)) * 100)) : 0;
    const kelvinRgb = interpolateRgb(KELVIN_WARM_RGB, KELVIN_COOL_RGB, kelvinPct / 100);
    const kelvinHex = rgbToHex(kelvinRgb);

    const showSliderFill = !isUnavailable && (isOn || this._draftPct !== null);
    const showKelvinFill = !isUnavailable && (isOn || this._draftKelvin !== null);
    const showActiveAccent = isOn || this._draftRgb !== null;

    const iconStyle = showActiveAccent ? activeIconStyle(activeRgb, activeHex) : '';
    const fillStyle = showSliderFill
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${rgba(activeRgb, 0.65)} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(activeRgb, 0.55)}, 0 0 24px ${rgba(activeRgb, 0.28)};`
      : 'width:0%;opacity:0;box-shadow:none;';
    const kelvinFillStyle = showKelvinFill
      ? `width:${sliderThumbPos(kelvinPct)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${kelvinHex} 100%);box-shadow:0 0 12px ${rgba(kelvinRgb, 0.55)}, 0 0 24px ${rgba(kelvinRgb, 0.28)};`
      : 'width:0%;opacity:0;box-shadow:none;';
    const kelvinTrackStyle = showKelvinFill
      ? 'background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));'
      : '';

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const icon =
      this._config.icon || entity.attributes.icon || 'mdi:lightbulb';
    const stateLabel = isUnavailable
      ? entity.state
      : isOn
        ? dimmable && hasBrightness
          ? `On · ${pct}%`
          : 'On'
        : 'Off';
    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isRelativeSec = secMode === 'last-changed' || secMode === 'last-updated';

    const effectList: string[] =
      this._config.show_effects && Array.isArray(entity.attributes.effect_list)
        ? entity.attributes.effect_list.filter((ef: unknown): ef is string => typeof ef === 'string' && ef.trim() !== '')
        : [];
    const currentEffect: string | undefined = entity.attributes.effect;
    const kelvinPresets = KELVIN_PRESETS.filter((k) => k >= minK && k <= maxK);

    const sceneEntityId = typeof this._config.scene_entity === 'string' && this._config.scene_entity.trim()
      ? this._config.scene_entity.trim()
      : '';
    const pinnedScenes = sceneEntityId ? normalizePinnedScenes(this._config.pinned_scenes) : [];
    const sceneState = sceneEntityId ? this.hass.states[sceneEntityId] : undefined;
    const sceneUnavailable =
      !sceneState || sceneState.state === 'unavailable' || sceneState.state === 'unknown';
    const currentSceneOption = this._draftScene ?? sceneState?.state ?? '';

    const presets = Array.isArray(this._config.presets)
      ? this._config.presets
          .map(normalizeLightPreset)
          .filter((p): p is MatteLightPresetConfig => Boolean(p))
      : [];
    const hasPresetsRow = pinnedScenes.length > 0 || presets.length > 0;

    const collapsed =
      Boolean(this._config.collapse_when_off) &&
      !isOn &&
      this._draftPct === null &&
      this._draftRgb === null &&
      this._draftKelvin === null;

    const compact =
      collapsed ||
      (!dimmable && !colorSupport && !colorTemp && !hasPresetsRow && effectList.length === 0);
    const showBrightness = !collapsed && dimmable;
    const showTabs = !collapsed && bothColorModes;
    const showColorPanel = !collapsed && colorSupport && (!bothColorModes || activeTab === 'color');
    const showKelvinPanel = !collapsed && colorTemp && (!bothColorModes || activeTab === 'white');
    const showPresets = !collapsed && hasPresetsRow;
    const showEffects = !collapsed && effectList.length > 0;

    const headerInteractive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    return html`
      <div
        class="card ${compact ? 'compact' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${headerInteractive ? 'interactive' : ''}"
          role=${headerInteractive ? 'button' : nothing}
          tabindex=${headerInteractive ? '0' : nothing}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${iconStyle}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${(() => {
              const scheduleSubBadge = this._config.show_schedule
                ? this._schedule.renderSubtitleBadge({
                    disabled: isUnavailable,
                    hass: this.hass,
                    targetEntityId: this._config.entity,
                    hasPrefix: Boolean(secondaryText),
                    onOpen: () =>
                      this._schedule.openDialog({
                        minutes: 30,
                        action: isOn ? 'turn_off' : 'turn_on',
                        level: pct > 0 ? pct : 100,
                      }),
                  })
                : nothing;
              return secondaryText || scheduleSubBadge !== nothing
                ? html`<div
                    class="sub"
                    style=${`${isOn ? `color:${accentTextColor(activeHex)};` : ''}${isRelativeSec ? 'text-transform:none;' : ''}`}
                  >
                    ${secondaryText}${scheduleSubBadge}
                  </div>`
                : '';
            })()}
          </div>
          ${(dimmable && showSliderFill) || showPower || this._config.show_schedule
            ? html`
                <div class="header-right">
                  ${dimmable && showSliderFill
                    ? html`<div class="right-pct" style="color:${accentTextColor(activeHex)};">
                        ${pct}%
                      </div>`
                    : nothing}
                  ${showPower
                    ? html`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${isUnavailable}
                          aria-label=${isOn ? 'Turn off' : 'Turn on'}
                          aria-pressed=${isOn ? 'true' : 'false'}
                          style=${isOn
                            ? `background:${rgba(activeRgb, 0.18)};border-color:${rgba(activeRgb, 0.45)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(activeRgb, 0.25)};`
                            : ''}
                          @pointerdown=${(e: Event) => e.stopPropagation()}
                          @pointerup=${(e: Event) => e.stopPropagation()}
                          @contextmenu=${(e: Event) => e.stopPropagation()}
                          @keydown=${(e: Event) => e.stopPropagation()}
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            if (!isUnavailable) this._togglePower(isOn);
                          }}
                        >
                          <ha-icon .icon=${'mdi:power'}></ha-icon>
                        </button>
                      `
                    : nothing}
                  ${this._config.show_schedule
                    ? this._schedule.renderButton({
                        disabled: isUnavailable,
                        hass: this.hass,
                        targetEntityId: this._config.entity,
                        feedback: this._feedback,
                        onOpen: () =>
                          this._schedule.openDialog({
                            minutes: 30,
                            action: isOn ? 'turn_off' : 'turn_on',
                            level: pct > 0 ? pct : 100,
                          }),
                      })
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        ${showBrightness
          ? html`
              <div class="slider-wrap ${this._isDragging ? 'dragging' : ''}">
                <div
                  class="mm-drag-bubble ${this._isDragging && showSliderFill ? '' : 'hidden'}"
                  style="${sliderBubbleVars(pct)}color:${accentTextColor(activeHex)};--mm-bubble-border:${rgba(activeRgb, 0.48)};--mm-bubble-glow:0 0 12px ${rgba(activeRgb, 0.22)};"
                >
                  ${this._isDragging && showSliderFill ? `${pct}%` : ''}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${fillStyle}></div>
                  </div>
                  <input
                    type="range"
                    class=${showSliderFill ? '' : 'hidden-thumb'}
                    ?disabled=${isUnavailable}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(pct)}
                    aria-label="Brightness"
                    aria-valuetext=${`${pct}%`}
                    style="--thumb-color:${activeHex};--thumb-glow:${rgba(activeRgb, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            `
          : ''}
        ${showTabs
          ? html`
              <div class="mode-toggle" role="tablist" aria-label="Light mode">
                <button
                  type="button"
                  role="tab"
                  ?disabled=${isUnavailable}
                  tabindex=${isUnavailable ? '-1' : activeTab === 'color' ? '0' : '-1'}
                  aria-selected=${activeTab === 'color' ? 'true' : 'false'}
                  class="mode-btn ${activeTab === 'color' ? 'active' : ''}"
                  @click=${() => this._setModeTab('color')}
                  @keydown=${(e: KeyboardEvent) => {
                    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
                      e.preventDefault();
                      const next = e.key === 'Home' ? 'color' : e.key === 'End' ? 'white' : 'white';
                      this._setModeTab(next);
                      this.updateComplete.then(() => {
                        const btns = this.shadowRoot?.querySelectorAll<HTMLElement>('.mode-toggle [role="tab"]');
                        btns?.[next === 'color' ? 0 : 1]?.focus();
                      });
                    }
                  }}
                >
                  Color
                </button>
                <button
                  type="button"
                  role="tab"
                  ?disabled=${isUnavailable}
                  tabindex=${isUnavailable ? '-1' : activeTab === 'white' ? '0' : '-1'}
                  aria-selected=${activeTab === 'white' ? 'true' : 'false'}
                  class="mode-btn ${activeTab === 'white' ? 'active' : ''}"
                  @click=${() => this._setModeTab('white')}
                  @keydown=${(e: KeyboardEvent) => {
                    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
                      e.preventDefault();
                      const next = e.key === 'Home' ? 'color' : e.key === 'End' ? 'white' : 'color';
                      this._setModeTab(next);
                      this.updateComplete.then(() => {
                        const btns = this.shadowRoot?.querySelectorAll<HTMLElement>('.mode-toggle [role="tab"]');
                        btns?.[next === 'color' ? 0 : 1]?.focus();
                      });
                    }
                  }}
                >
                  White
                </button>
              </div>
            `
          : ''}
        ${showColorPanel
          ? html`
              <div class="color-row">
                <div class="swatches">
                  ${COLOR_PRESETS.map((preset) => {
                    const presetHex = rgbToHex(preset.rgb);
                    const selected =
                      isOn && liveRgb !== null && isSameRgb(liveRgb, preset.rgb);
                    const swatchStyle = selected
                      ? `background:${presetHex};border-color:${presetHex};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${presetHex}, 0 0 12px ${rgba(preset.rgb, 0.45)};`
                      : `background:${presetHex};`;
                    return html`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${isUnavailable}
                        tabindex=${isUnavailable ? '-1' : nothing}
                        style=${swatchStyle}
                        title=${preset.label}
                        aria-label=${preset.label}
                        @click=${() => this._setRgbColor(preset.rgb)}
                      ></button>
                    `;
                  })}
                </div>
                <label
                  class="color-picker-wrap"
                  title="Custom color"
                  style=${showActiveAccent && liveRgb
                    ? `border-color:${rgba(activeRgb, 0.6)};box-shadow:0 0 10px ${rgba(activeRgb, 0.3)};color:${activeHex};`
                    : ''}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${isUnavailable}
                    tabindex=${isUnavailable ? '-1' : nothing}
                    aria-label="Custom color"
                    .value=${activeHex}
                    @input=${(e: Event) => this._onColorInput(e, activeRgb)}
                    @change=${(e: Event) => this._onColorChange(e, activeRgb)}
                  />
                </label>
              </div>
            `
          : ''}
        ${showKelvinPanel
          ? html`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? 'dragging' : ''}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && showKelvinFill ? '' : 'hidden'}"
                    style="${sliderBubbleVars(kelvinPct)}color:${accentTextColor(kelvinHex)};--mm-bubble-border:${rgba(kelvinRgb, 0.48)};--mm-bubble-glow:0 0 12px ${rgba(kelvinRgb, 0.22)};"
                  >
                    ${this._isDraggingKelvin && showKelvinFill ? `${kelvin}K` : ''}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${kelvinTrackStyle}>
                      <div class="slider-fill" style=${kelvinFillStyle}></div>
                    </div>
                    <input
                      type="range"
                      class=${showKelvinFill ? '' : 'hidden-thumb'}
                      ?disabled=${isUnavailable}
                      min=${String(minK)}
                      max=${String(maxK)}
                      step="1"
                      .value=${String(kelvin)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${kelvin}K`}
                      style="--thumb-color:${kelvinHex};--thumb-glow:${rgba(kelvinRgb, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(e: Event) => this._onKelvinChange(e, minK, maxK)}
                    />
                  </div>
                </div>
                ${kelvinPresets.length > 0
                  ? html`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${kelvinPresets.map((kVal) => {
                          const pPct = maxK > minK ? (kVal - minK) / (maxK - minK) : 0;
                          const pRgb = interpolateRgb(KELVIN_WARM_RGB, KELVIN_COOL_RGB, pPct);
                          const pHex = rgbToHex(pRgb);
                          const active =
                            (isOn || this._draftKelvin !== null) &&
                            (hasKelvin || this._draftKelvin !== null) &&
                            Math.abs(kelvin - kVal) <= 100 &&
                            (!colorSupport ||
                              entity.attributes.color_mode === 'color_temp' ||
                              this._draftKelvin !== null);
                          return html`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${isUnavailable}
                              tabindex=${isUnavailable ? '-1' : nothing}
                              aria-pressed=${active ? 'true' : 'false'}
                              style=${active
                                ? `background:${rgba(pRgb, 0.18)};border-color:${rgba(pRgb, 0.48)};color:${accentTextColor(pHex)};box-shadow:0 0 10px ${rgba(pRgb, 0.25)};`
                                : ''}
                              @click=${() => this._setKelvin(kVal)}
                            >
                              ${kVal}K
                            </button>
                          `;
                        })}
                      </div>
                    `
                  : nothing}
              </div>
            `
          : ''}
        ${showPresets
          ? html`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${'mdi:palette-outline'}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${pinnedScenes.map((opt) => {
                    const active = isOn && currentSceneOption === opt;
                    return html`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${isUnavailable || sceneUnavailable}
                        tabindex=${isUnavailable || sceneUnavailable ? '-1' : nothing}
                        aria-pressed=${active ? 'true' : 'false'}
                        style=${active
                          ? `background:${rgba(activeRgb, 0.18)};border-color:${rgba(activeRgb, 0.48)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(activeRgb, 0.25)};`
                          : ''}
                        @click=${() => this._selectSceneOption(sceneEntityId, opt)}
                      >
                        <span>${opt}</span>
                      </button>
                    `;
                  })}
                  ${presets.map((preset) => {
                    if (preset.entity) {
                      const targetState = this.hass.states[preset.entity];
                      const pLabel =
                        preset.name || targetState?.attributes?.friendly_name || preset.entity;
                      const pIcon =
                        preset.icon || targetState?.attributes?.icon || 'mdi:palette-outline';
                      return html`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${isUnavailable}
                          tabindex=${isUnavailable ? '-1' : nothing}
                          @click=${() => this._activatePreset(preset)}
                        >
                          <ha-icon .icon=${pIcon}></ha-icon>
                          <span>${pLabel}</span>
                        </button>
                      `;
                    }

                    const hasRgbPreset = preset.rgb_color !== undefined;
                    const pRgb = hasRgbPreset
                      ? parseRgb(preset.rgb_color, FALLBACK_AMBER_RGB)
                      : preset.color_temp_kelvin !== undefined
                        ? interpolateRgb(
                            KELVIN_WARM_RGB,
                            KELVIN_COOL_RGB,
                            maxK > minK
                              ? Math.min(1, Math.max(0, (preset.color_temp_kelvin - minK) / (maxK - minK)))
                              : 0.5,
                          )
                        : activeRgb;
                    const pHex = rgbToHex(pRgb);
                    const pLabel =
                      preset.name ||
                      (preset.color_temp_kelvin !== undefined
                        ? `${preset.color_temp_kelvin}K`
                        : preset.brightness_pct !== undefined
                          ? `${preset.brightness_pct}%`
                          : 'Preset');

                    const hasCriteria =
                      hasRgbPreset ||
                      preset.color_temp_kelvin !== undefined ||
                      preset.brightness_pct !== undefined ||
                      Boolean(preset.effect);
                    const matchesRgb =
                      !hasRgbPreset || (liveRgb !== null && isSameRgb(this._draftRgb ?? liveRgb, pRgb));
                    const matchesKelvin =
                      preset.color_temp_kelvin === undefined ||
                      ((hasKelvin || this._draftKelvin !== null) &&
                        Math.abs(kelvin - preset.color_temp_kelvin) <= 100 &&
                        (!colorSupport ||
                          entity.attributes.color_mode === 'color_temp' ||
                          this._draftKelvin !== null));
                    const matchesPct =
                      preset.brightness_pct === undefined ||
                      ((hasBrightness || this._draftPct !== null) &&
                        Math.abs(pct - preset.brightness_pct) <= 3);
                    const matchesEffect = !preset.effect || currentEffect === preset.effect;
                    const active =
                      isOn &&
                      hasCriteria &&
                      matchesRgb &&
                      matchesKelvin &&
                      matchesPct &&
                      matchesEffect;

                    return html`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${isUnavailable}
                        tabindex=${isUnavailable ? '-1' : nothing}
                        aria-pressed=${active ? 'true' : 'false'}
                        style=${active
                          ? `background:${rgba(pRgb, 0.18)};border-color:${rgba(pRgb, 0.48)};color:${accentTextColor(pHex)};box-shadow:0 0 10px ${rgba(pRgb, 0.25)};`
                          : ''}
                        @click=${() => this._activatePreset(preset)}
                      >
                        ${preset.icon
                          ? html`<ha-icon .icon=${preset.icon}></ha-icon>`
                          : hasRgbPreset || preset.color_temp_kelvin !== undefined
                            ? html`<span
                                class="preset-dot"
                                style="background:${pHex};box-shadow:0 0 6px ${rgba(pRgb, 0.5)};"
                              ></span>`
                            : nothing}
                        <span>${pLabel}</span>
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : nothing}
        ${showEffects
          ? html`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${effectList.map((eff) => {
                    const active = isOn && currentEffect === eff;
                    return html`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${isUnavailable}
                        tabindex=${isUnavailable ? '-1' : nothing}
                        aria-pressed=${active ? 'true' : 'false'}
                        style=${active
                          ? `background:${rgba(activeRgb, 0.18)};border-color:${rgba(activeRgb, 0.48)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(activeRgb, 0.25)};`
                          : ''}
                        @click=${() => this._setEffect(eff)}
                      >
                        ${eff}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ''}
      </div>
      ${this._config.show_schedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: this._config.entity,
            title: `Schedule ${name}`,
            actions: [
              { value: 'turn_off', label: 'Turn Off' },
              { value: 'turn_on', label: 'Turn On' },
            ],
            levelLabel: dimmable ? 'Brightness (%)' : undefined,
            levelMin: 1,
            levelMax: 100,
            levelStep: 1,
            showLevelForActions: ['turn_on'],
            onSubmit: ({ minutes, action, level }) => {
              const domain = this._config.entity.split('.')[0] === 'scene' ? 'scene' : 'light';
              const label = action === 'turn_on' ? (dimmable ? `On ${Math.round(level)}%` : 'Turn on') : 'Turn off';
              const data: Record<string, any> = {};
              if (action === 'turn_on' && domain === 'light' && dimmable && level > 0) {
                data.brightness_pct = Math.min(100, Math.max(1, Math.round(level)));
              }
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: this._config.entity,
                aliasName: name,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps: [
                  {
                    action: `${domain}.${action === 'turn_off' ? 'turn_off' : 'turn_on'}`,
                    target: { entity_id: this._config.entity },
                    ...(Object.keys(data).length > 0 ? { data } : {}),
                  },
                ],
              });
            },
          })
        : nothing}
    `;
  }
}

const LIGHT_TOP_KEYS: Array<keyof MatteLightCardConfig> = [
  'entity',
  'name',
  'icon',
  'show_power',
  'show_schedule',
  'dimmable',
  'color_support',
  'color_temp',
  'show_effects',
  'collapse_when_off',
];

const LIGHT_BOTTOM_KEYS: Array<keyof MatteLightCardConfig> = [
  'accent',
  'secondary_info',
  'tap_action',
  'hold_action',
  'double_tap_action',
];

const LIGHT_TOP_SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { domain: 'light' } },
  },
  gridRow(
    { name: 'name', selector: { text: {} } },
    { name: 'icon', selector: { icon: {} } },
  ),
  expandableSection('Controls', 'mdi:tune-variant', [
    gridRow(
      { name: 'show_power', selector: { boolean: {} } },
      { name: 'show_schedule', selector: { boolean: {} } },
    ),
    gridRow(
      { name: 'dimmable', selector: { boolean: {} } },
      { name: 'color_support', selector: { boolean: {} } },
    ),
    gridRow(
      { name: 'color_temp', selector: { boolean: {} } },
      { name: 'show_effects', selector: { boolean: {} } },
    ),
    { name: 'collapse_when_off', selector: { boolean: {} } },
  ]),
];

const LIGHT_BOTTOM_SCHEMA = [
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
            options: SECONDARY_INFO_OPTIONS,
            mode: 'dropdown',
          },
        },
      },
    ),
  ]),
  interactionsSection(),
];

const SCENE_ENTITY_SCHEMA = [
  {
    name: 'scene_entity',
    selector: { entity: { domain: 'select' } },
  },
];

const MOOD_PRESET_SCHEMA = [
  gridRow(
    { name: 'name', selector: { text: {} } },
    { name: 'icon', selector: { icon: {} } },
  ),
  gridRow(
    { name: 'rgb_color', selector: { color_rgb: {} } },
    {
      name: 'color_temp_kelvin',
      selector: { number: { min: 1500, max: 9000, step: 50, unit_of_measurement: 'K', mode: 'box' } },
    },
  ),
  {
    name: 'brightness_pct',
    selector: { number: { min: 1, max: 100, step: 1, unit_of_measurement: '%', mode: 'slider' } },
  },
];

const HA_SCENE_PRESET_SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { domain: ['scene', 'script'] } },
  },
  gridRow(
    { name: 'name', selector: { text: {} } },
    { name: 'icon', selector: { icon: {} } },
  ),
];

const computeLightEditorLabel = makeLabelComputer({
  entity: 'Light / Scene Entity',
  show_power: 'Show Header Power Toggle',
  show_schedule: 'Show Schedule Button',
  dimmable: 'Dimmable',
  color_support: 'Color Support',
  color_temp: 'Color Temperature',
  collapse_when_off: 'Collapse Controls When Off',
  show_effects: 'Show Light Effects',
  scene_entity: 'Device Scene Selector (select.*)',
  rgb_color: 'RGB Color',
  color_temp_kelvin: 'Color Temp (Kelvin)',
  brightness_pct: 'Brightness (%)',
});

const computeLightEditorHelper = makeHelperComputer({
  dimmable: 'Auto-detected from supported_color_modes if omitted.',
  color_support: 'Auto-detected from supported_color_modes if omitted.',
  color_temp: 'Auto-detected from supported_color_modes if omitted.',
  collapse_when_off: 'Hides sliders, swatches, presets, and effects when off.',
  show_effects: 'Shown when the light exposes an effect_list.',
  scene_entity: 'Optional companion select.* entity (e.g. Govee scenes) to pin favorites.',
});

export class MatteLightCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _presetsExpanded: { state: true },
    _sceneFilter: { state: true },
    _pendingScenes: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteLightCardConfig;
  declare private _presetsExpanded: boolean;
  declare private _sceneFilter: string;
  declare private _pendingScenes: MatteLightPresetConfig[];

  constructor() {
    super();
    this._presetsExpanded = false;
    this._sceneFilter = '';
    this._pendingScenes = [];
  }

  static styles = css`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .accordion {
      border-radius: 6px;
      border: 1px solid var(--outline-color, var(--divider-color, rgba(255, 255, 255, 0.14)));
      background: transparent;
      overflow: hidden;
    }
    .accordion-header {
      appearance: none;
      width: 100%;
      box-sizing: border-box;
      border: none;
      background: transparent;
      color: var(--primary-text-color, #f1f5f9);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .accordion-header:hover {
        background: color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent);
      }
    }
    .accordion-header ha-icon {
      color: var(--secondary-text-color, #94a3b8);
      flex-shrink: 0;
    }
    .accordion-title {
      flex: 1;
      min-width: 0;
    }
    .section-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 12px 12px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    }
    .subsection-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color, #94a3b8);
      padding-top: 4px;
    }
    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
    }
    .scene-tools {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .scene-search {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      background: var(--ha-card-background, var(--card-background-color, transparent));
      color: var(--primary-text-color, #f1f5f9);
      font-family: inherit;
      font-size: 13px;
      outline: none;
    }
    .scene-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
    }
    .link-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 4px;
    }
    .pin-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 200px;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 2px 0;
    }
    .pin-chip {
      appearance: none;
      font-family: inherit;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
    }
    .pin-chip.pinned {
      background: color-mix(in srgb, var(--primary-color, #38bdf8) 18%, transparent);
      border-color: var(--primary-color, #38bdf8);
      color: var(--primary-text-color, #f1f5f9);
    }
    .preset-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: var(--mm-radius-btn);
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .preset-form {
      flex: 1;
      min-width: 0;
    }
    .row-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }
    .icon-btn {
      appearance: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
      transition: background 120ms ease, color 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn:hover:not(:disabled) {
        background: var(--divider-color, rgba(255, 255, 255, 0.08));
        color: var(--primary-text-color, #f1f5f9);
      }
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn.danger:hover:not(:disabled) {
        color: var(--error-color, #f87171);
      }
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .add-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .add-btn {
      appearance: none;
      font-family: inherit;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #38bdf8);
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      --mdc-icon-size: 16px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .add-btn:hover {
        background: color-mix(in srgb, var(--primary-color, #38bdf8) 12%, transparent);
      }
    }
  `;

  setConfig(config: MatteLightCardConfig) {
    this._config = { ...config };
  }

  private _emitConfig(next: MatteLightCardConfig) {
    this._config = next;
    emitConfigChanged(this, next);
  }

  private _getSavedPresets(): MatteLightPresetConfig[] {
    return (this._config?.presets ?? [])
      .map(normalizeLightPreset)
      .filter((p): p is MatteLightPresetConfig => Boolean(p));
  }

  private _emitPresets(presets: MatteLightPresetConfig[]) {
    const next: MatteLightCardConfig = { ...this._config };
    if (presets.length === 0) {
      delete next.presets;
    } else {
      next.presets = presets.map(serializeLightPreset);
    }
    this._emitConfig(next);
  }

  private _pickFormData(keys: Array<keyof MatteLightCardConfig>): Record<string, any> {
    const out: Record<string, any> = {};
    for (const k of keys) {
      if (k === 'show_power' && this._config[k] === undefined) {
        out[k] = true;
      } else if (this._config[k] !== undefined) {
        out[k] = this._config[k];
      }
    }
    return out;
  }

  private _handleSectionChanged(keys: Array<keyof MatteLightCardConfig>, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const next: MatteLightCardConfig = { ...this._config };
    for (const k of keys) {
      const v = val[k];
      if (v === undefined || v === null || v === '') {
        delete next[k];
      } else {
        (next as Record<string, any>)[k] = v;
      }
    }
    this._emitConfig(next);
  }

  private _handleSceneEntityChanged(ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as { scene_entity?: string };
    const nextEntity = typeof val.scene_entity === 'string' ? val.scene_entity.trim() : '';
    const prevEntity = this._config?.scene_entity?.trim() ?? '';
    const next: MatteLightCardConfig = { ...this._config };
    if (!nextEntity) {
      delete next.scene_entity;
      delete next.pinned_scenes;
      this._sceneFilter = '';
    } else {
      next.scene_entity = nextEntity;
      if (nextEntity !== prevEntity) {
        delete next.pinned_scenes;
        this._sceneFilter = '';
      }
    }
    this._emitConfig(next);
  }

  private _togglePinnedScene(option: string) {
    const current = normalizePinnedScenes(this._config?.pinned_scenes);
    const exists = current.includes(option);
    const nextPinned = exists ? current.filter((s) => s !== option) : [...current, option];
    const next: MatteLightCardConfig = { ...this._config };
    if (nextPinned.length === 0) {
      delete next.pinned_scenes;
    } else {
      next.pinned_scenes = nextPinned;
    }
    this._emitConfig(next);
  }

  private _clearPinnedScenes() {
    const next: MatteLightCardConfig = { ...this._config };
    delete next.pinned_scenes;
    this._emitConfig(next);
  }

  private _onMoodPresetChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const presets = this._getSavedPresets();
    const prev = presets[index];
    if (!prev) return;
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const updated: MatteLightPresetConfig = {};
    if (typeof val.name === 'string' && val.name.trim()) updated.name = val.name.trim();
    if (typeof val.icon === 'string' && val.icon.trim()) updated.icon = val.icon.trim();

    const prevRgb = prev.rgb_color !== undefined ? parseRgb(prev.rgb_color, FALLBACK_AMBER_RGB) : null;
    const nextRgb =
      Array.isArray(val.rgb_color) && val.rgb_color.length >= 3
        ? parseRgb(val.rgb_color as [number, number, number], FALLBACK_AMBER_RGB)
        : null;
    const hasNextKelvin =
      val.color_temp_kelvin !== undefined &&
      val.color_temp_kelvin !== null &&
      val.color_temp_kelvin !== '' &&
      Number.isFinite(Number(val.color_temp_kelvin));
    const nextKelvin = hasNextKelvin ? Math.round(Number(val.color_temp_kelvin)) : undefined;

    const rgbChanged =
      nextRgb !== null && JSON.stringify(nextRgb) !== JSON.stringify(prevRgb);
    const kelvinChanged =
      nextKelvin !== undefined && nextKelvin !== prev.color_temp_kelvin;

    if (rgbChanged && nextRgb) {
      updated.rgb_color = nextRgb;
    } else if (kelvinChanged && nextKelvin !== undefined) {
      updated.color_temp_kelvin = nextKelvin;
    } else if (nextRgb !== null) {
      updated.rgb_color = nextRgb;
    } else if (nextKelvin !== undefined) {
      updated.color_temp_kelvin = nextKelvin;
    }

    if (
      val.brightness_pct !== undefined &&
      val.brightness_pct !== null &&
      val.brightness_pct !== '' &&
      Number.isFinite(Number(val.brightness_pct))
    ) {
      updated.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(val.brightness_pct))));
    }
    if (prev.effect) updated.effect = prev.effect;

    presets[index] = updated;
    this._emitPresets(presets);
  }

  private _onHaScenePresetChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const presets = this._getSavedPresets();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const entity = typeof val.entity === 'string' ? val.entity.trim() : '';
    if (!entity) {
      presets.splice(index, 1);
    } else {
      const updated: MatteLightPresetConfig = { entity };
      if (typeof val.name === 'string' && val.name.trim()) updated.name = val.name.trim();
      if (typeof val.icon === 'string' && val.icon.trim()) updated.icon = val.icon.trim();
      presets[index] = updated;
    }
    this._emitPresets(presets);
  }

  private _onPendingSceneChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const entity = typeof val.entity === 'string' ? val.entity.trim() : '';
    const name = typeof val.name === 'string' ? val.name.trim() : '';
    const icon = typeof val.icon === 'string' ? val.icon.trim() : '';
    if (entity) {
      this._pendingScenes = this._pendingScenes.filter((_, i) => i !== index);
      const presets = this._getSavedPresets();
      const nextPreset: MatteLightPresetConfig = { entity };
      if (name) nextPreset.name = name;
      if (icon) nextPreset.icon = icon;
      presets.push(nextPreset);
      this._emitPresets(presets);
    } else {
      this._pendingScenes = this._pendingScenes.map((row, i) =>
        i === index ? { entity: '', ...(name ? { name } : {}), ...(icon ? { icon } : {}) } : row,
      );
    }
  }

  private _movePreset(index: number, delta: -1 | 1) {
    const presets = this._getSavedPresets();
    const target = index + delta;
    if (target < 0 || target >= presets.length) return;
    const next = [...presets];
    [next[index], next[target]] = [next[target], next[index]];
    this._emitPresets(next);
  }

  private _removePreset(index: number) {
    const presets = this._getSavedPresets();
    presets.splice(index, 1);
    this._emitPresets(presets);
  }

  private _addMoodPreset() {
    const presets = this._getSavedPresets();
    presets.push({ name: 'New Preset', rgb_color: [245, 158, 11], brightness_pct: 80 });
    this._emitPresets(presets);
  }

  private _addHaSceneRow() {
    this._pendingScenes = [...this._pendingScenes, { entity: '' }];
  }

  private _removePendingScene(index: number) {
    this._pendingScenes = this._pendingScenes.filter((_, i) => i !== index);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const savedPresets = this._getSavedPresets();
    const sceneEntityId = this._config.scene_entity?.trim() ?? '';
    const pinnedScenes = sceneEntityId ? normalizePinnedScenes(this._config.pinned_scenes) : [];
    const totalCount = pinnedScenes.length + savedPresets.length;

    const rawOptions = sceneEntityId
      ? this.hass.states[sceneEntityId]?.attributes?.options
      : undefined;
    const liveOptions: string[] = Array.isArray(rawOptions)
      ? rawOptions.map((o) => String(o))
      : [];
    const allOptions = Array.from(new Set([...liveOptions, ...pinnedScenes]));
    const filter = this._sceneFilter.trim().toLowerCase();
    const visibleOptions = filter
      ? allOptions.filter((opt) => opt.toLowerCase().includes(filter))
      : allOptions;

    return html`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(LIGHT_TOP_KEYS)}
          .schema=${LIGHT_TOP_SCHEMA}
          .computeLabel=${computeLightEditorLabel}
          .computeHelper=${computeLightEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(LIGHT_TOP_KEYS, ev)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._presetsExpanded ? 'true' : 'false'}
            @click=${() => {
              this._presetsExpanded = !this._presetsExpanded;
            }}
          >
            <ha-icon .icon=${'mdi:palette-swatch-outline'}></ha-icon>
            <span class="accordion-title">
              Presets &amp; Scenes${totalCount > 0 ? ` (${totalCount})` : ''}
            </span>
            <ha-icon
              .icon=${this._presetsExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}
            ></ha-icon>
          </button>

          ${this._presetsExpanded
            ? html`
                <div class="section-body">
                  <div class="subsection-title">Device Scene Selector</div>
                  <ha-form
                    .hass=${this.hass}
                    .data=${{ scene_entity: sceneEntityId }}
                    .schema=${SCENE_ENTITY_SCHEMA}
                    .computeLabel=${computeLightEditorLabel}
                    .computeHelper=${computeLightEditorHelper}
                    @value-changed=${this._handleSceneEntityChanged}
                  ></ha-form>

                  ${sceneEntityId
                    ? html`
                        <div class="scene-tools">
                          <div class="scene-meta">
                            <span>${pinnedScenes.length} of ${allOptions.length} pinned</span>
                            ${pinnedScenes.length > 0
                              ? html`
                                  <button
                                    type="button"
                                    class="link-btn"
                                    @click=${this._clearPinnedScenes}
                                  >
                                    Clear
                                  </button>
                                `
                              : nothing}
                          </div>
                          ${allOptions.length > 8
                            ? html`
                                <input
                                  type="search"
                                  class="scene-search"
                                  placeholder="Filter scenes..."
                                  .value=${this._sceneFilter}
                                  @input=${(e: Event) => {
                                    this._sceneFilter = (e.target as HTMLInputElement).value;
                                  }}
                                />
                              `
                            : nothing}
                          ${visibleOptions.length > 0
                            ? html`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${visibleOptions.map((opt) => {
                                    const pinned = pinnedScenes.includes(opt);
                                    return html`
                                      <button
                                        type="button"
                                        class="pin-chip ${pinned ? 'pinned' : ''}"
                                        aria-pressed=${pinned ? 'true' : 'false'}
                                        @click=${() => this._togglePinnedScene(opt)}
                                      >
                                        ${opt}
                                      </button>
                                    `;
                                  })}
                                </div>
                              `
                            : html`
                                <div class="section-hint">
                                  ${allOptions.length === 0
                                    ? 'No scene options reported by this select entity.'
                                    : 'No scenes match your filter.'}
                                </div>
                              `}
                        </div>
                      `
                    : nothing}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${savedPresets.map(
                    (preset, i) => html`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${preset.entity !== undefined
                            ? {
                                entity: preset.entity,
                                name: preset.name ?? '',
                                icon: preset.icon ?? '',
                              }
                            : {
                                name: preset.name ?? '',
                                icon: preset.icon ?? '',
                                ...(preset.rgb_color !== undefined
                                  ? { rgb_color: parseRgb(preset.rgb_color, FALLBACK_AMBER_RGB) }
                                  : {}),
                                ...(preset.color_temp_kelvin !== undefined
                                  ? { color_temp_kelvin: preset.color_temp_kelvin }
                                  : {}),
                                ...(preset.brightness_pct !== undefined
                                  ? { brightness_pct: preset.brightness_pct }
                                  : {}),
                              }}
                          .schema=${preset.entity !== undefined
                            ? HA_SCENE_PRESET_SCHEMA
                            : MOOD_PRESET_SCHEMA}
                          .computeLabel=${computeLightEditorLabel}
                          .computeHelper=${computeLightEditorHelper}
                          @value-changed=${(ev: CustomEvent) =>
                            preset.entity !== undefined
                              ? this._onHaScenePresetChanged(i, ev)
                              : this._onMoodPresetChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move preset up"
                            ?disabled=${i === 0}
                            @click=${() => this._movePreset(i, -1)}
                          >
                            <ha-icon .icon=${'mdi:arrow-up'}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move preset down"
                            ?disabled=${i === savedPresets.length - 1}
                            @click=${() => this._movePreset(i, 1)}
                          >
                            <ha-icon .icon=${'mdi:arrow-down'}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove preset"
                            @click=${() => this._removePreset(i)}
                          >
                            <ha-icon .icon=${'mdi:delete-outline'}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  ${this._pendingScenes.map(
                    (row, i) => html`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
                            entity: row.entity ?? '',
                            name: row.name ?? '',
                            icon: row.icon ?? '',
                          }}
                          .schema=${HA_SCENE_PRESET_SCHEMA}
                          .computeLabel=${computeLightEditorLabel}
                          .computeHelper=${computeLightEditorHelper}
                          @value-changed=${(ev: CustomEvent) =>
                            this._onPendingSceneChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending scene"
                            @click=${() => this._removePendingScene(i)}
                          >
                            <ha-icon .icon=${'mdi:delete-outline'}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  <div class="add-actions">
                    <button type="button" class="add-btn" @click=${this._addMoodPreset}>
                      <ha-icon .icon=${'mdi:plus'}></ha-icon>
                      <span>Add Mood Preset</span>
                    </button>
                    <button type="button" class="add-btn" @click=${this._addHaSceneRow}>
                      <ha-icon .icon=${'mdi:plus'}></ha-icon>
                      <span>Add HA Scene</span>
                    </button>
                  </div>
                </div>
              `
            : nothing}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(LIGHT_BOTTOM_KEYS)}
          .schema=${LIGHT_BOTTOM_SCHEMA}
          .computeLabel=${computeLightEditorLabel}
          .computeHelper=${computeLightEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(LIGHT_BOTTOM_KEYS, ev)}
        ></ha-form>
      </div>
    `;
  }
}

defineCustomElement('matte-light-card-editor', MatteLightCardEditor);
defineCustomElement('matte-light-card', MatteLightCard);
