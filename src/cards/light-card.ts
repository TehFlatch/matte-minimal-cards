import { LitElement, html, css, PropertyValues, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeCardStyle,
  HomeAssistant,
  interpolateRgb,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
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
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface MatteLightCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  dimmable?: boolean;
  color_support?: boolean;
  color_temp?: boolean;
  collapse_when_off?: boolean;
  show_effects?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  accent?: string;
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
    _modeTab: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteLightCardConfig;
  declare private _draftPct: number | null;
  declare private _draftRgb: [number, number, number] | null;
  declare private _draftKelvin: number | null;
  declare private _modeTab: 'color' | 'white' | null;

  private _isDragging = false;
  private _isDraggingKelvin = false;
  private _lastEntityRef: unknown = null;
  private _lastKelvinEntityRef: unknown = null;
  private _clearDraftTimer: number | null = null;
  private _clearKelvinDraftTimer: number | null = null;
  private _relativeTimer: number | null = null;
  private _feedback = new ServiceFeedbackController(this);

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
    this._modeTab = null;
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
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
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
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
      .bubble {
        position: absolute;
        top: -20px;
        transform: translateX(-50%);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
        transition:
          left var(--mm-dur) var(--mm-ease),
          color var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur) var(--mm-ease),
          text-shadow var(--mm-dur-glow) ease;
      }
      .bubble.hidden {
        opacity: 0;
        transform: translateX(-50%) translateY(4px) scale(0.85);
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
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .bubble,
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
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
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
        width: 24px;
        height: 24px;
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
      .swatch:hover {
        transform: scale(1.1);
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
      .color-picker-wrap:hover {
        transform: scale(1.08);
        color: var(--mm-text);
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
        border-radius: 999px;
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
        border-radius: 999px;
        cursor: pointer;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease);
      }
      .mode-btn:hover {
        color: var(--mm-text);
      }
      .mode-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
      }
      .card.unavailable .mode-toggle,
      .card.unavailable .kelvin-presets,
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
      .effects-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .effects-label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        --mdc-icon-size: 14px;
      }
      .effects-pills {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        flex: 1;
        min-width: 0;
      }
      .chip-btn {
        appearance: none;
        font-family: inherit;
        min-height: 28px;
        padding: 4px 10px;
        border-radius: 999px;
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
      @media (hover: hover) {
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
    this._syncRelativeTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    if (this._clearKelvinDraftTimer !== null) {
      window.clearTimeout(this._clearKelvinDraftTimer);
      this._clearKelvinDraftTimer = null;
    }
    if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  private _syncRelativeTimer() {
    const mode = this._config?.secondary_info;
    const needsTicker = mode === 'last-changed' || mode === 'last-updated';
    if (needsTicker && this.isConnected) {
      if (this._relativeTimer === null) {
        this._relativeTimer = window.setInterval(() => this.requestUpdate(), 30_000);
      }
    } else if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (
      !this._isDragging &&
      this._draftPct !== null &&
      changedProps.has('hass') &&
      this._config?.entity &&
      this.hass?.states[this._config.entity] !== this._lastEntityRef
    ) {
      this._draftPct = null;
    }
    if (
      !this._isDraggingKelvin &&
      this._draftKelvin !== null &&
      changedProps.has('hass') &&
      this._config?.entity &&
      this.hass?.states[this._config.entity] !== this._lastKelvinEntityRef
    ) {
      this._draftKelvin = null;
    }
  }

  setConfig(config: MatteLightCardConfig) {
    if (!config.entity) throw new Error('Light entity is required');
    this._config = {
      ...config,
      secondary_info: config.secondary_info || 'state',
      accent: config.accent || 'amber',
    };
    this._syncRelativeTimer();
  }

  getGridOptions() {
    const compact =
      this._config?.dimmable === false &&
      this._config?.color_support === false &&
      this._config?.color_temp === false &&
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

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'light' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Controls & Features', 'mdi:tune-variant', [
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
      ],
      computeLabel: makeLabelComputer({
        entity: 'Light Entity',
        dimmable: 'Dimmable',
        color_support: 'Color Support',
        color_temp: 'Color Temperature',
        collapse_when_off: 'Collapse Controls When Off',
        show_effects: 'Show Light Effects',
      }),
      computeHelper: makeHelperComputer({
        dimmable: 'Auto-detected from supported_color_modes if omitted.',
        color_support: 'Auto-detected from supported_color_modes if omitted.',
        color_temp: 'Auto-detected from supported_color_modes if omitted.',
        collapse_when_off: 'Hides sliders, swatches, and effects when the light is off.',
        show_effects: 'Shown when the light exposes an effect_list.',
      }),
    };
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
        ? this.hass.callService('light', 'turn_off', {
            entity_id: this._config.entity,
          })
        : this.hass.callService('light', 'turn_on', {
            entity_id: this._config.entity,
            brightness_pct: pct,
          });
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
    const res = this.hass.callService('light', 'turn_on', {
      entity_id: this._config.entity,
      color_temp_kelvin: kelvin,
    });
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftKelvin = null;
      });
    }
    this._feedback.track(res);
  }

  private _setEffect(effect: string) {
    fireHaptic(this, 'selection');
    this._feedback.run(() =>
      this.hass.callService('light', 'turn_on', {
        entity_id: this._config.entity,
        effect,
      }),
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
    fireHaptic(this, 'selection');
    this._feedback.run(() =>
      this.hass.callService('light', 'turn_on', {
        entity_id: this._config.entity,
        rgb_color: rgb,
      }),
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

    const isOn = entity.state === 'on';
    const isUnavailable = entity.state === 'unavailable' || entity.state === 'unknown';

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
    const showCardGlow = isOn || this._draftRgb !== null;

    const cardStyle = showCardGlow ? activeCardStyle(activeRgb, activeHex) : '';
    const iconStyle = showCardGlow
      ? `background:${rgba(activeRgb, 0.18)};color:${activeHex};box-shadow:0 0 14px ${rgba(activeRgb, 0.34)};`
      : '';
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

    const collapsed =
      Boolean(this._config.collapse_when_off) &&
      !isOn &&
      this._draftPct === null &&
      this._draftRgb === null &&
      this._draftKelvin === null;

    const compact = collapsed || (!dimmable && !colorSupport && !colorTemp && effectList.length === 0);
    const showBrightness = !collapsed && dimmable;
    const showTabs = !collapsed && bothColorModes;
    const showColorPanel = !collapsed && colorSupport && (!bothColorModes || activeTab === 'color');
    const showKelvinPanel = !collapsed && colorTemp && (!bothColorModes || activeTab === 'white');
    const showEffects = !collapsed && effectList.length > 0;

    const headerInteractive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    return html`
      <div
        class="card ${compact ? 'compact' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
        style=${cardStyle}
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
            ${secondaryText
              ? html`<div
                  class="sub"
                  style=${`${isOn ? `color:${accentTextColor(activeHex)};` : ''}${isRelativeSec ? 'text-transform:none;' : ''}`}
                >
                  ${secondaryText}
                </div>`
              : ''}
          </div>
          ${dimmable && showSliderFill
            ? html`<div class="right-pct" style="color:${accentTextColor(activeHex)};">
                ${pct}%
              </div>`
            : ''}
        </div>

        ${showBrightness
          ? html`
              <div class="slider-wrap ${this._isDragging ? 'dragging' : ''}">
                <div
                  class="bubble ${this._isDragging && showSliderFill ? '' : 'hidden'}"
                  style="left:${sliderThumbPos(pct)};color:${accentTextColor(activeHex)};text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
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
                  tabindex=${isUnavailable ? '-1' : nothing}
                  aria-selected=${activeTab === 'color' ? 'true' : 'false'}
                  class="mode-btn ${activeTab === 'color' ? 'active' : ''}"
                  @click=${() => this._setModeTab('color')}
                >
                  Color
                </button>
                <button
                  type="button"
                  role="tab"
                  ?disabled=${isUnavailable}
                  tabindex=${isUnavailable ? '-1' : nothing}
                  aria-selected=${activeTab === 'white' ? 'true' : 'false'}
                  class="mode-btn ${activeTab === 'white' ? 'active' : ''}"
                  @click=${() => this._setModeTab('white')}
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
                  style=${showCardGlow && liveRgb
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
                    class="bubble ${this._isDraggingKelvin && showKelvinFill ? '' : 'hidden'}"
                    style="left:${sliderThumbPos(kelvinPct)};color:${accentTextColor(kelvinHex)};text-shadow:0 0 10px ${rgba(kelvinRgb, 0.45)};"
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
        ${showEffects
          ? html`
              <div class="effects-row" role="group" aria-label="Light effects">
                <span class="effects-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills">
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
    `;
  }
}

if (!customElements.get('matte-light-card')) {
  customElements.define('matte-light-card', MatteLightCard);
}
