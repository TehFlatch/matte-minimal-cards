import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeCardStyle,
  ColorValue,
  fireMoreInfo,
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

export interface MatteWaterHeaterCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  min_temp?: number;
  max_temp?: number;
  step?: number;
  power_entity?: string;
  switches?: string[];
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

function formatStateLabel(state: string): string {
  return state.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

export class MatteWaterHeaterCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftTemp: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteWaterHeaterCardConfig;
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
        z-index: 1;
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
          background var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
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
        z-index: 3;
        cursor: pointer;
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
        margin-top: 4px;
        font-size: 12px;
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
      }
      .switches {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .sw-tile {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px;
        border-radius: var(--mm-radius-tile);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        user-select: none;
        min-width: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .sw-tile:active {
        transform: scale(0.97);
      }
      .sw-tile.on {
        border-color: rgba(56, 189, 248, 0.45);
        background: color-mix(in srgb, #38bdf8 10%, var(--mm-bg-inner));
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.18);
      }
      .sw-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .sw-tile.on .sw-icon {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.35);
      }
      .sw-info {
        min-width: 0;
        flex: 1;
      }
      .sw-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sw-state {
        font-size: 11px;
        color: var(--mm-muted);
        text-transform: capitalize;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .sw-tile.on .sw-state {
        color: color-mix(in srgb, #38bdf8 82%, var(--mm-text));
      }
      .card.read-only input[type="range"],
      .card.read-only .sw-tile {
        cursor: default;
        pointer-events: none;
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

  setConfig(config: MatteWaterHeaterCardConfig) {
    if (!config.entity) {
      throw new Error("Water heater entity is required");
    }
    this._config = { ...config };
    this._syncSecondaryTicker();
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 12 };
  }

  static getStubConfig(): MatteWaterHeaterCardConfig {
    return {
      type: "custom:matte-water-heater-card",
      entity: "water_heater.electric_water_heater",
      name: "Water Heater",
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: true,
          selector: { entity: { domain: "water_heater" } },
        },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        {
          name: "min_temp",
          selector: { number: { min: 10, max: 70, mode: "box" } },
        },
        {
          name: "max_temp",
          selector: { number: { min: 30, max: 95, mode: "box" } },
        },
        {
          name: "step",
          selector: { number: { min: 0.5, max: 5, step: 0.5, mode: "box" } },
        },
        {
          name: "power_entity",
          selector: { entity: { domain: "sensor", device_class: "power" } },
        },
        {
          name: "switches",
          selector: { entity: { domain: "switch", multiple: true } },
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
          entity: "Water Heater Entity",
          power_entity: "Optional Power Sensor",
          switches: "Optional Nested Switches (2×2 Grid)",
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
    const res = this.hass.callService("water_heater", "set_temperature", {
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

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const min = this._config.min_temp ?? 40;
    const max = this._config.max_temp ?? 75;
    const step = this._config.step ?? 1;

    const rawTarget = entity.attributes.temperature;
    const hasTargetTemp =
      rawTarget !== null &&
      rawTarget !== undefined &&
      rawTarget !== "" &&
      !Number.isNaN(Number(rawTarget));

    const isUnavailable =
      entity.state === "unavailable" || entity.state === "unknown";
    const isOff = entity.state === "off" || isUnavailable;
    const showTempSetting = !isOff && (this._draftTemp !== null || hasTargetTemp);

    const target = this._draftTemp ?? (hasTargetTemp ? Number(rawTarget) : min);
    const clamped = Math.min(max, Math.max(min, target));
    const span = max - min || 1;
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
    const activeRgb = interpolateRgb(coldRgb, hotRgb, pct / 100);
    const activeHex = rgbToHex(activeRgb);

    const currRgb =
      currPct !== null ? interpolateRgb(coldRgb, hotRgb, currPct / 100) : null;
    const currHex = currRgb !== null ? rgbToHex(currRgb) : "";

    const iconStyle = isOff
      ? "background:var(--mm-icon-bg);color:var(--mm-icon-color);box-shadow:none;"
      : `background:linear-gradient(135deg, ${rgba(coldRgb, 0.22)}, ${rgba(hotRgb, 0.22)});color:${activeHex};box-shadow:0 0 14px ${rgba(activeRgb, 0.32)};`;

    const fillStyle = showTempSetting
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${coldHex} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(activeRgb, 0.6)}, 0 0 24px ${rgba(activeRgb, 0.3)};`
      : "width:0%;opacity:0;box-shadow:none;";

    const rawPower = this._config.power_entity
      ? Number(this.hass.states[this._config.power_entity]?.state)
      : NaN;
    const powerVal = Number.isFinite(rawPower) ? rawPower : 0;
    const hasPowerEntity = Boolean(
      this._config.power_entity && this.hass.states[this._config.power_entity],
    );

    const statusLabel = isOff
      ? entity.state === "off"
        ? "Off"
        : formatStateLabel(entity.state)
      : "On";
    const detailLabel = hasPowerEntity
      ? powerVal > 10
        ? `Heating · ${Math.round(powerVal)} W`
        : "0 W standby"
      : !isOff && entity.state !== "on"
        ? formatStateLabel(entity.state)
        : "";

    const secMode = this._config.secondary_info;
    const stateFallback = detailLabel
      ? `${statusLabel} · ${detailLabel}`
      : statusLabel;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateFallback);
    const isTimeMode =
      (secMode === "last-changed" || secMode === "last-updated") &&
      secondaryText !== stateFallback;

    const cardStyle = !isOff ? activeCardStyle(activeRgb, activeHex) : "";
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
          <div class="icon-circle" style=${iconStyle}>
            <ha-icon
              .icon=${this._config.icon ||
              entity.attributes.icon ||
              "mdi:water-boiler"}
            ></ha-icon>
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
                          : accentTextColor(ACCENTS.green.hex)};font-weight:600;"
                        >${statusLabel}</span
                      >${detailLabel ? ` · ${detailLabel}` : ""}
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
            style="left:${sliderThumbPos(pct)};color:${activeHex};text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
          >
            ${showTempSetting
              ? `${step < 1 ? target.toFixed(1) : Math.round(target)}°C`
              : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${fillStyle}></div>
              ${currPct !== null && currRgb !== null
                ? html`
                    <div
                      class="curr-marker"
                      title=${`Current: ${curr!.toFixed(1)}°C`}
                      style="left:${sliderThumbPos(currPct)};background:${currHex};box-shadow:0 0 8px ${rgba(currRgb, 0.75)};"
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

        ${this._config.switches?.length
          ? html`
              <div class="switches">
                ${this._config.switches.map((swId) => {
                  const sw = this.hass.states[swId];
                  if (!sw) return "";
                  const swUnavailable = sw.state === "unavailable";
                  const on = !swUnavailable && sw.state === "on";
                  const shortName = (
                    sw.attributes.friendly_name || swId
                  ).replace(/^(?:Electric\s+)?Water Heater\s+/i, "");
                  const toggleSw = () => {
                    if (this._config?.read_only) return;
                    if (swUnavailable) {
                      fireHaptic(this, "light");
                      fireMoreInfo(this, swId);
                    } else {
                      fireHaptic(this, "selection");
                      this._feedback.run(() =>
                        this.hass.callService("switch", "toggle", {
                          entity_id: swId,
                        }),
                      );
                    }
                  };
                  return html`
                    <div
                      class="sw-tile ${on ? "on" : ""} ${swUnavailable ? "unavailable" : ""}"
                      role=${readOnly ? nothing : "button"}
                      tabindex=${readOnly ? nothing : "0"}
                      aria-pressed=${on ? "true" : "false"}
                      aria-label=${`${shortName}: ${sw.state}`}
                      @click=${readOnly ? nothing : toggleSw}
                      @keydown=${readOnly
                        ? nothing
                        : (e: KeyboardEvent) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggleSw();
                            }
                          }}
                      @contextmenu=${readOnly
                        ? nothing
                        : (e: Event) => {
                            if (this._config?.read_only) return;
                            e.preventDefault();
                            fireHaptic(this, "light");
                            fireMoreInfo(this, swId);
                          }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${sw.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${shortName}</div>
                        <div class="sw-state">${sw.state}</div>
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : ""}
      </div>
    `;
  }
}

if (!customElements.get("matte-water-heater-card")) {
  customElements.define("matte-water-heater-card", MatteWaterHeaterCard);
}
