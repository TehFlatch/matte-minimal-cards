import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  accentTextColor,
  ActionConfig,
  activeCardStyle,
  ColorValue,
  HomeAssistant,
  interpolateRgb,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
  sliderThumbPos,
} from "../types";
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from "../utils/actions";
import {
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";

export interface MatteClimateCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  min_temp?: number;
  max_temp?: number;
  step?: number;
  cold_color?: ColorValue;
  hot_color?: ColorValue;
  read_only?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const DEFAULT_COLD_RGB: [number, number, number] = [56, 189, 248];
const DEFAULT_HOT_RGB: [number, number, number] = [245, 158, 11];
const AUTO_RGB: [number, number, number] = [52, 211, 153];
const FAN_RGB: [number, number, number] = [96, 165, 250];

export class MatteClimateCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftTemp: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteClimateCardConfig;
  declare private _draftTemp: number | null;

  private _secTimer: number | null = null;
  private _feedback = new ServiceFeedbackController(this);
  private _lastEntityRef: any = null;
  private _clearDraftTimer: number | null = null;
  private _isDragging = false;
  private _gesture = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: "more-info" }, this._config.entity, "light");
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.entity,
        "medium",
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
        "light",
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  private _isEntityUnavailable(): boolean {
    const st = this.hass?.states[this._config?.entity ?? ""]?.state;
    return st === "unavailable" || st === "unknown";
  }

  constructor() {
    super();
    this._draftTemp = null;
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
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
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
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .big-temp {
        font-size: 24px;
        font-weight: 700;
        color: var(--mm-text);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 22px;
        transition: padding-top var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.collapsed {
        padding-top: 2px;
      }
      .bubble {
        position: absolute;
        top: 0;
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
      .curr-marker {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        border: 2px solid var(--mm-bg);
        box-sizing: border-box;
        pointer-events: none;
        z-index: 2;
        transition:
          left var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          border-color var(--mm-dur) var(--mm-ease),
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
      input[type="range"] {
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
        z-index: 3;
      }
      input[type="range"]:disabled {
        cursor: default;
      }
      input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color, #f59e0b);
        box-shadow:
          0 0 10px var(--thumb-color, #f59e0b),
          0 0 20px var(--thumb-glow, rgba(245, 158, 11, 0.55));
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type="range"]:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type="range"]:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type="range"].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type="range"]::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color, #f59e0b);
        box-shadow:
          0 0 10px var(--thumb-color, #f59e0b),
          0 0 20px var(--thumb-glow, rgba(245, 158, 11, 0.55));
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type="range"].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .range-labels {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-top: 4px;
        font-size: 12px;
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 6px;
      }
      .mode-btn {
        appearance: none;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        min-width: 0;
        min-height: 36px;
        padding: 8px 4px;
        border-radius: 10px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) {
        .mode-btn:hover {
          color: var(--mm-text);
        }
        .fan-pill:hover {
          color: var(--mm-text);
        }
      }
      .mode-btn:active {
        transform: scale(0.96);
      }
      .fan-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .fan-label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        --mdc-icon-size: 14px;
      }
      .fan-pills {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        flex: 1;
        min-width: 0;
      }
      .fan-pill {
        appearance: none;
        font-family: inherit;
        min-height: 32px;
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .fan-pill:active {
        transform: scale(0.95);
      }
      .card.read-only input[type="range"],
      .card.read-only .mode-btn,
      .card.read-only .fan-pill {
        cursor: default;
        pointer-events: none;
      }
      .card.read-only .mode-btn:disabled,
      .card.read-only .fan-pill:disabled {
        opacity: 1;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._syncSecondaryTicker();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    if (this._secTimer !== null) {
      window.clearInterval(this._secTimer);
      this._secTimer = null;
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const entity = this.hass?.states[this._config?.entity ?? ""];
      if (entity && entity !== this._lastEntityRef) {
        this._draftTemp = null;
        if (this._clearDraftTimer !== null) {
          window.clearTimeout(this._clearDraftTimer);
          this._clearDraftTimer = null;
        }
      }
    }
  }

  private _syncSecondaryTicker() {
    const mode = this._config?.secondary_info;
    const needsTicker = mode === "last-changed" || mode === "last-updated";
    if (needsTicker && this.isConnected) {
      if (this._secTimer === null) {
        this._secTimer = window.setInterval(() => this.requestUpdate(), 30_000);
      }
    } else if (this._secTimer !== null) {
      window.clearInterval(this._secTimer);
      this._secTimer = null;
    }
  }

  setConfig(config: MatteClimateCardConfig) {
    if (!config.entity) {
      throw new Error("Climate entity is required");
    }
    this._config = { ...config };
    this._syncSecondaryTicker();
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 12 };
  }

  static getStubConfig(): MatteClimateCardConfig {
    return {
      type: "custom:matte-climate-card",
      entity: "climate.living_room",
      name: "Living Room AC",
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: true,
          selector: { entity: { domain: "climate" } },
        },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        {
          name: "min_temp",
          selector: { number: { min: 5, max: 50, step: 0.5, mode: "box" } },
        },
        {
          name: "max_temp",
          selector: { number: { min: 10, max: 90, step: 0.5, mode: "box" } },
        },
        {
          name: "step",
          selector: { number: { min: 0.5, max: 5, step: 0.5, mode: "box" } },
        },
        {
          name: "cold_color",
          selector: { color_rgb: {} },
        },
        {
          name: "hot_color",
          selector: { color_rgb: {} },
        },
        {
          name: "read_only",
          selector: { boolean: {} },
        },
        {
          name: "secondary_info",
          selector: {
            select: {
              options: [
                { value: "state", label: "State" },
                { value: "last-changed", label: "Last changed" },
                { value: "last-updated", label: "Last updated" },
                { value: "none", label: "None" },
              ],
              mode: "dropdown",
            },
          },
        },
        { name: "tap_action", selector: { ui_action: {} } },
        { name: "hold_action", selector: { ui_action: {} } },
        { name: "double_tap_action", selector: { ui_action: {} } },
      ],
      computeLabel: (s: { name: string }) => {
        const map: Record<string, string> = {
          entity: "Climate Entity",
          name: "Name",
          icon: "Icon",
          min_temp: "Minimum Temperature",
          max_temp: "Maximum Temperature",
          step: "Temperature Step",
          cold_color: "Cold Color (Low Temperature)",
          hot_color: "Hot Color (High Temperature)",
          read_only: "Read-Only (Indication Only)",
          secondary_info: "Secondary Info",
          tap_action: "Tap Action",
          hold_action: "Hold Action",
          double_tap_action: "Double Tap Action",
        };
        return map[s.name] ?? s.name;
      },
    };
  }

  private _onInput(e: Event) {
    if (this._config?.read_only) return;
    this._isDragging = true;
    this._draftTemp = Number((e.target as HTMLInputElement).value);
  }

  private _onChange(e: Event) {
    if (this._config?.read_only) return;
    const val = Number((e.target as HTMLInputElement).value);
    this._isDragging = false;
    this._draftTemp = val;
    this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
    }
    this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null;
      this._clearDraftTimer = null;
    }, 1500);
    fireHaptic(this, "light");
    const res = this.hass.callService("climate", "set_temperature", {
      entity_id: this._config.entity,
      temperature: val,
    });
    if (res && typeof (res as Promise<any>).catch === "function") {
      (res as Promise<any>).catch(() => {
        this._draftTemp = null;
      });
    }
    this._feedback.track(res);
  }

  private _setMode(mode: string) {
    if (this._config?.read_only) return;
    fireHaptic(this, "selection");
    this._feedback.run(() =>
      this.hass.callService("climate", "set_hvac_mode", {
        entity_id: this._config.entity,
        hvac_mode: mode,
      }),
    );
  }

  private _setFanMode(fanMode: string) {
    if (this._config?.read_only) return;
    fireHaptic(this, "selection");
    this._feedback.run(() =>
      this.hass.callService("climate", "set_fan_mode", {
        entity_id: this._config.entity,
        fan_mode: fanMode,
      }),
    );
  }

  private _setPresetMode(presetMode: string) {
    if (this._config?.read_only) return;
    fireHaptic(this, "selection");
    this._feedback.run(() =>
      this.hass.callService("climate", "set_preset_mode", {
        entity_id: this._config.entity,
        preset_mode: presetMode,
      }),
    );
  }

  private _formatOptionLabel(mode: string): string {
    return mode
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const min = this._config.min_temp ?? 18;
    const max = this._config.max_temp ?? 28;
    const step = this._config.step ?? 0.5;
    const span = max - min > 0 ? max - min : 1;

    const rawTarget = entity.attributes.temperature;
    const hasTargetTemp =
      rawTarget !== null &&
      rawTarget !== undefined &&
      rawTarget !== "" &&
      !Number.isNaN(Number(rawTarget));

    const isCool = entity.state === "cool";
    const isFan = entity.state === "fan_only";
    const isAuto = entity.state === "auto" || entity.state === "heat_cool";
    const isUnavailable =
      entity.state === "unavailable" || entity.state === "unknown";
    const isOff = entity.state === "off" || isUnavailable;
    const showTempSetting = !isOff && (this._draftTemp !== null || hasTargetTemp);

    const target = this._draftTemp ?? (hasTargetTemp ? Number(rawTarget) : min);
    const clamped = Math.min(max, Math.max(min, target));
    const pct = ((clamped - min) / span) * 100;

    const rawCurr = entity.attributes.current_temperature;
    const hasCurr =
      rawCurr !== null &&
      rawCurr !== undefined &&
      rawCurr !== "" &&
      !Number.isNaN(Number(rawCurr));
    const curr = hasCurr ? Number(rawCurr) : null;
    const currClamped = curr !== null ? Math.min(max, Math.max(min, curr)) : null;
    const currPct =
      currClamped !== null ? ((currClamped - min) / span) * 100 : null;

    const coldRgb = parseRgb(this._config.cold_color, DEFAULT_COLD_RGB);
    const hotRgb = parseRgb(this._config.hot_color, DEFAULT_HOT_RGB);
    const coldHex = rgbToHex(coldRgb);
    const hotHex = rgbToHex(hotRgb);
    const autoHex = rgbToHex(AUTO_RGB);
    const fanHex = rgbToHex(FAN_RGB);

    const activeRgb = interpolateRgb(coldRgb, hotRgb, pct / 100);
    const activeHex = rgbToHex(activeRgb);

    const currRgb =
      currPct !== null
        ? interpolateRgb(coldRgb, hotRgb, currPct / 100)
        : coldRgb;
    const currHex = rgbToHex(currRgb);

    const accent = isOff
      ? "var(--mm-icon-color)"
      : isCool
        ? coldHex
        : isFan
          ? fanHex
          : isAuto
            ? autoHex
            : hotHex;

    const iconBg = isOff
      ? "var(--mm-icon-bg)"
      : isCool
        ? rgba(coldRgb, 0.18)
        : isFan
          ? rgba(FAN_RGB, 0.18)
          : isAuto
            ? rgba(AUTO_RGB, 0.18)
            : rgba(hotRgb, 0.18);

    const iconGlow = isOff
      ? "none"
      : isCool
        ? `0 0 14px ${rgba(coldRgb, 0.35)}`
        : isFan
          ? `0 0 14px ${rgba(FAN_RGB, 0.35)}`
          : isAuto
            ? `0 0 14px ${rgba(AUTO_RGB, 0.35)}`
            : `0 0 14px ${rgba(hotRgb, 0.35)}`;

    const defaultIcon = isOff
      ? "mdi:thermostat"
      : isCool
        ? "mdi:snowflake"
        : isFan
          ? "mdi:fan"
          : isAuto
            ? "mdi:autorenew"
            : "mdi:fire";

    const fillStyle = showTempSetting
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${coldHex} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(activeRgb, 0.6)}, 0 0 24px ${rgba(activeRgb, 0.3)};`
      : "width:0%;opacity:0;box-shadow:none;";

    const actionLabel = (
      entity.attributes.hvac_action ||
      entity.state ||
      "off"
    )
      .replace(/_/g, " ")
      .replace(/^\w/, (c: string) => c.toUpperCase());

    const availableModes: string[] = Array.isArray(entity.attributes.hvac_modes)
      ? entity.attributes.hvac_modes
      : [];
    const autoMode = availableModes.includes("auto")
      ? "auto"
      : availableModes.includes("heat_cool")
        ? "heat_cool"
        : "auto";

    const modeDefs = [
      {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${hotHex} 85%, var(--mm-text))`,
        bg: rgba(hotRgb, 0.18),
        bdr: rgba(hotRgb, 0.45),
        glow: rgba(hotRgb, 0.28),
      },
      {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${coldHex} 85%, var(--mm-text))`,
        bg: rgba(coldRgb, 0.18),
        bdr: rgba(coldRgb, 0.45),
        glow: rgba(coldRgb, 0.28),
      },
      {
        id: autoMode,
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${autoHex} 85%, var(--mm-text))`,
        bg: rgba(AUTO_RGB, 0.18),
        bdr: rgba(AUTO_RGB, 0.45),
        glow: rgba(AUTO_RGB, 0.28),
      },
      {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${fanHex} 85%, var(--mm-text))`,
        bg: rgba(FAN_RGB, 0.18),
        bdr: rgba(FAN_RGB, 0.45),
        glow: rgba(FAN_RGB, 0.28),
      },
      {
        id: "off",
        label: "Off",
        icon: "mdi:power",
        col: "var(--mm-text)",
        bg: "color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner))",
        bdr: "color-mix(in srgb, var(--mm-text) 28%, transparent)",
        glow: "color-mix(in srgb, var(--mm-text) 14%, transparent)",
      },
    ];

    const fanModes: string[] = Array.isArray(entity.attributes.fan_modes)
      ? entity.attributes.fan_modes
      : [];
    const currentFanMode: string | undefined = entity.attributes.fan_mode;
    const showFanModes = fanModes.length > 0 && !isOff;

    const presetModes: string[] = Array.isArray(entity.attributes.preset_modes)
      ? entity.attributes.preset_modes
      : [];
    const currentPresetMode: string | undefined = entity.attributes.preset_mode;
    const showPresetModes = presetModes.length > 0 && !isOff;

    const modeRgb = isCool
      ? coldRgb
      : isFan
        ? FAN_RGB
        : isAuto
          ? AUTO_RGB
          : hotRgb;
    const modeHex = rgbToHex(modeRgb);

    const secMode = this._config.secondary_info;
    const stateFallback = actionLabel;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateFallback);
    const isTimeMode =
      (secMode === "last-changed" || secMode === "last-updated") &&
      secondaryText !== stateFallback;

    const cardStyle = !isOff ? activeCardStyle(modeRgb, modeHex) : "";
    const readOnly = Boolean(this._config.read_only);
    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? "unavailable" : ""} ${readOnly ? "read-only" : ""} ${this._feedback.stateClass}" style=${cardStyle}>
        ${this._feedback.renderConfirm()}
        <div
          class="header ${hasHeaderAction ? "interactive" : ""}"
          role=${hasHeaderAction ? "button" : nothing}
          tabindex=${hasHeaderAction ? "0" : nothing}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div
            class="icon-circle"
            style="background:${iconBg};color:${accent};box-shadow:${iconGlow};"
          >
            <ha-icon .icon=${this._config.icon || defaultIcon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name ||
              entity.attributes.friendly_name ||
              this._config.entity}
            </div>
            ${secondaryText
              ? isTimeMode
                ? html`<div class="sub">${secondaryText}</div>`
                : html`
                    <div class="sub">
                      <span
                        style="color:${isOff
                          ? "var(--mm-subtle)"
                          : accentTextColor(accent)};font-weight:600;"
                        >${actionLabel}</span
                      >
                    </div>
                  `
              : ""}
          </div>
          ${curr !== null
            ? html`<div class="big-temp">${curr.toFixed(1)}°C</div>`
            : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${showTempSetting ? "" : "collapsed"}">
          <div
            class="bubble ${showTempSetting ? "" : "hidden"}"
            style="left:${sliderThumbPos(pct)};color:color-mix(in srgb, ${activeHex} 88%, var(--mm-text));text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
          >
            ${showTempSetting
              ? `${step < 1 ? target.toFixed(1) : Math.round(target)}°C`
              : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${fillStyle}></div>
              ${currPct !== null
                ? html`
                    <div
                      class="curr-marker"
                      title=${`Current: ${curr!.toFixed(1)}°C`}
                      style="left:${sliderThumbPos(currPct)};background:${currHex};box-shadow:0 0 0 1px ${rgba(currRgb, 0.55)}, 0 0 10px ${rgba(currRgb, 0.75)};"
                    ></div>
                  `
                : ""}
            </div>
            <input
              type="range"
              class=${showTempSetting ? "" : "hidden-thumb"}
              ?disabled=${!showTempSetting || readOnly}
              tabindex=${readOnly ? "-1" : nothing}
              min=${min}
              max=${max}
              step=${step}
              .value=${String(clamped)}
              aria-label="Target temperature"
              aria-valuetext=${`${step < 1 ? target.toFixed(1) : Math.round(target)}°C`}
              style="--thumb-color:${activeHex};--thumb-glow:${rgba(activeRgb, 0.55)};"
              @input=${this._onInput}
              @change=${this._onChange}
            />
          </div>
          <div class="range-labels">
            <span>${min}°C</span>
            <span>${max}°C</span>
          </div>
        </div>

        <div class="modes" role="group" aria-label="HVAC mode">
          ${modeDefs.map((m) => {
            const active =
              m.id === autoMode
                ? isAuto
                : entity.state === m.id;
            return html`
              <button
                type="button"
                class="mode-btn"
                ?disabled=${readOnly}
                aria-disabled=${readOnly ? "true" : nothing}
                aria-pressed=${active ? "true" : "false"}
                style=${active
                  ? `background:${m.bg};border-color:${m.bdr};color:${m.col};box-shadow:0 0 14px ${m.glow};`
                  : ""}
                @click=${readOnly ? nothing : () => this._setMode(m.id)}
              >
                <ha-icon .icon=${m.icon}></ha-icon>
                <span>${m.label}</span>
              </button>
            `;
          })}
        </div>

        ${showFanModes
          ? html`
              <div class="fan-row" role="group" aria-label="Fan mode">
                <span class="fan-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills">
                  ${fanModes.map((fm) => {
                    const active = currentFanMode === fm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly}
                        aria-disabled=${readOnly ? "true" : nothing}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? `background:${rgba(FAN_RGB, 0.18)};border-color:${rgba(FAN_RGB, 0.45)};color:color-mix(in srgb, ${fanHex} 85%, var(--mm-text));box-shadow:0 0 10px ${rgba(FAN_RGB, 0.25)};`
                          : ""}
                        @click=${readOnly ? nothing : () => this._setFanMode(fm)}
                      >
                        ${this._formatOptionLabel(fm)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showPresetModes
          ? html`
              <div class="fan-row" role="group" aria-label="Preset mode">
                <span class="fan-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills">
                  ${presetModes.map((pm) => {
                    const active = currentPresetMode === pm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly}
                        aria-disabled=${readOnly ? "true" : nothing}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? `background:${rgba(modeRgb, 0.18)};border-color:${rgba(modeRgb, 0.45)};color:color-mix(in srgb, ${modeHex} 85%, var(--mm-text));box-shadow:0 0 10px ${rgba(modeRgb, 0.25)};`
                          : ""}
                        @click=${readOnly ? nothing : () => this._setPresetMode(pm)}
                      >
                        ${this._formatOptionLabel(pm)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}
      </div>
    `;
  }
}

if (!customElements.get("matte-climate-card")) {
  customElements.define("matte-climate-card", MatteClimateCard);
}
