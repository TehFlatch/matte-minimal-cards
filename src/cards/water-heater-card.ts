import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  labeledPillSectionStyles,
  powerButtonStyles,
  scheduleDialogStyles,
  temperatureSliderStyles,
} from "../styles/shared";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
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
  OptimisticToggleController,
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";
import {
  getAutoScheduleIds,
  ScheduleTimerController,
} from "../utils/schedule";
import {
  defineCustomElement,
  isEntityUnavailable,
  shouldUpdateForHass,
} from "../utils/entities";
import { formatTimeLeft, formatTimeRemainingEntity } from "../utils/time";
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from "../utils/editor";

export interface MatteWaterHeaterCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: string;
  min_temp?: number;
  max_temp?: number;
  step?: number;
  show_modes?: boolean;
  show_power?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  show_steppers?: boolean;
  power_entity?: string;
  time_left_entity?: string;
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
const WH_FEATURE_ON_OFF = 8;
const TEMP_DEBOUNCE_MS = 250;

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

  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _optimistic = new OptimisticToggleController(this);
  private _lastEntityRef: any = null;
  private _clearDraftTimer: number | null = null;
  private _tempDebounceTimer: number | null = null;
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
    return isEntityUnavailable(this.hass?.states[this._config?.entity ?? ""]);
  }

  constructor() {
    super();
    this._draftTemp = null;
  }

  static styles = [
    matteTokens,
    powerButtonStyles,
    temperatureSliderStyles,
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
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
      .mode-pill {
        appearance: none;
        font-family: inherit;
        min-height: 32px;
        padding: 6px 12px;
        border-radius: var(--mm-radius-pill);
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
      @media (hover: hover) and (pointer: fine) {
        .mode-pill:hover {
          color: var(--mm-text);
        }
      }
      .mode-pill:active {
        transform: scale(0.95);
      }
      .card.read-only input[type="range"],
      .card.read-only .sw-tile,
      .card.read-only .mode-pill,
      .card.read-only .power-btn,
      .card.read-only .stepper-btn {
        cursor: default;
        pointer-events: none;
      }
      .card.read-only .mode-pill:disabled,
      .card.read-only .power-btn:disabled,
      .card.read-only .stepper-btn:disabled {
        opacity: 1;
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
    if (this._tempDebounceTimer !== null) {
      window.clearTimeout(this._tempDebounceTimer);
      this._tempDebounceTimer = null;
    }
    this._ticker.clear();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass") && this._config?.entity) {
      this._optimistic.reconcile(this.hass?.states[this._config.entity]);
    }
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
      this._config?.power_entity,
      this._config?.time_left_entity,
      ...(this._config?.switches ?? []),
    ]);
  }

  updated(changed: Map<string, unknown>) {
    if (
      changed.has("hass") &&
      this._draftTemp !== null &&
      !this._isDragging &&
      this._tempDebounceTimer === null
    ) {
      const entity = this.hass?.states[this._config?.entity ?? ""];
      if (entity && entity !== this._lastEntityRef) {
        this._draftTemp = null;
        if (this._clearDraftTimer !== null) {
          window.clearTimeout(this._clearDraftTimer);
          this._clearDraftTimer = null;
        }
      }
    }
    this._schedule.syncSelects(this.shadowRoot);
    this._schedule.syncHaTimer(this.hass, this._config?.entity);
  }

  setConfig(config: MatteWaterHeaterCardConfig) {
    if (!config.entity) {
      throw new Error("Water heater entity is required");
    }
    this._config = { ...config };
    this._ticker.sync(this._config.secondary_info);
  }

  public getCardSize(): number {
    return 4;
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
        gridRow(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ),
        expandableSection("Controls", "mdi:tune-variant", [
          gridRow(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } },
          ),
          gridRow(
            { name: "show_modes", selector: { boolean: {} } },
            { name: "show_steppers", selector: { boolean: {} } },
          ),
          { name: "read_only", selector: { boolean: {} } },
          gridRow(
            {
              name: "power_entity",
              selector: { entity: { domain: "sensor", device_class: "power" } },
            },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } },
            },
          ),
          {
            name: "switches",
            selector: { entity: { domain: ["switch", "input_boolean"], multiple: true } },
          },
        ]),
        expandableSection("Temperature Range & Colors", "mdi:thermometer-lines", [
          gridRow(
            {
              name: "min_temp",
              selector: { number: { min: 10, max: 160, step: 0.5, mode: "box" } },
            },
            {
              name: "max_temp",
              selector: { number: { min: 30, max: 200, step: 0.5, mode: "box" } },
            },
          ),
          {
            name: "step",
            selector: { number: { min: 0.5, max: 5, step: 0.5, mode: "box" } },
          },
          gridRow(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } },
          ),
        ]),
        expandableSection("Appearance", "mdi:palette-outline", [
          gridRow(
            {
              name: "accent",
              selector: {
                select: {
                  options: ACCENT_OPTIONS,
                  mode: "dropdown",
                },
              },
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: SECONDARY_INFO_OPTIONS,
                  mode: "dropdown",
                },
              },
            },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: "Water Heater Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        switches: "Nested Switches",
        cold_color: "Cold Color",
        hot_color: "Hot Color",
      }),
      computeHelper: makeHelperComputer({
        switches: "Displayed in a 2×2 switch grid below the slider.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum.",
      }),
    };
  }

  private _onInput(e: Event) {
    if (this._config?.read_only) return;
    this._isDragging = true;
    this._draftTemp = Number((e.target as HTMLInputElement).value);
  }

  private _commitTemp(val: number, haptic: "light" | "selection" = "light") {
    this._isDragging = false;
    this._draftTemp = val;
    this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    fireHaptic(this, haptic);
    if (this._tempDebounceTimer !== null) {
      window.clearTimeout(this._tempDebounceTimer);
    }
    this._tempDebounceTimer = window.setTimeout(() => {
      this._tempDebounceTimer = null;
      this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;
      if (this._clearDraftTimer !== null) {
        window.clearTimeout(this._clearDraftTimer);
      }
      this._clearDraftTimer = window.setTimeout(() => {
        this._draftTemp = null;
        this._clearDraftTimer = null;
      }, 1500);
      const res = this.hass.callService(
        "water_heater",
        "set_temperature",
        { temperature: val },
        { entity_id: this._config.entity },
      );
      if (res && typeof (res as Promise<any>).catch === "function") {
        (res as Promise<any>).catch(() => {
          this._draftTemp = null;
        });
      }
      this._feedback.track(res);
    }, TEMP_DEBOUNCE_MS);
  }

  private _onChange(e: Event) {
    if (this._config?.read_only) return;
    const val = Number((e.target as HTMLInputElement).value);
    this._commitTemp(val, "light");
  }

  private _stepTemp(currentTarget: number, delta: number, min: number, max: number, step: number) {
    if (this._config?.read_only) return;
    const raw = Math.min(max, Math.max(min, currentTarget + delta));
    const snapped = Number((min + Math.round((raw - min) / step) * step).toFixed(2));
    const clamped = Math.min(max, Math.max(min, snapped));
    if (clamped === currentTarget) return;
    this._commitTemp(clamped, "selection");
  }

  private _setOperationMode(mode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "water_heater",
      "set_operation_mode",
      { operation_mode: mode },
      "selection",
      { entity_id: this._config.entity },
    );
  }

  private _togglePower(isOff: boolean) {
    if (this._config?.read_only) return;
    const entity = this.hass?.states[this._config.entity];
    this._optimistic.callService(
      isOff,
      entity,
      this._feedback,
      this.hass,
      "water_heater",
      isOff ? "turn_on" : "turn_off",
      {},
      "medium",
      { entity_id: this._config.entity },
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const parseAttrNum = (v: unknown): number | null => {
      if (v === null || v === undefined || v === "") return null;
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    };

    const hassUnit = this.hass?.config?.unit_system?.temperature;
    const attrMin = parseAttrNum(entity.attributes.min_temp);
    const attrMax = parseAttrNum(entity.attributes.max_temp);
    const attrStep = parseAttrNum(entity.attributes.target_temp_step);
    const isFahrenheit =
      hassUnit === "°F" ||
      (!hassUnit &&
        ((attrMax !== null && attrMax > 100) ||
          (this._config.max_temp !== undefined && this._config.max_temp > 100)));
    const tempUnit = hassUnit || (isFahrenheit ? "°F" : "°C");

    const min =
      this._config.min_temp ??
      (attrMin !== null ? attrMin : isFahrenheit ? 100 : 40);
    const max =
      this._config.max_temp ??
      (attrMax !== null ? attrMax : isFahrenheit ? 165 : 75);
    const step =
      this._config.step ??
      (attrStep !== null && attrStep > 0 ? attrStep : 1);

    const rawTarget = entity.attributes.temperature;
    const hasTargetTemp =
      rawTarget !== null &&
      rawTarget !== undefined &&
      rawTarget !== "" &&
      !Number.isNaN(Number(rawTarget));

    const isUnavailable =
      entity.state === "unavailable" || entity.state === "unknown";
    const rawIsOff = entity.state === "off" || isUnavailable;
    const isOff = isUnavailable
      ? true
      : this._optimistic.value !== null
        ? !this._optimistic.value
        : rawIsOff;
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

    const accentKey = this._config.accent || "amber";
    const accentDef = ACCENTS[accentKey];
    const accentRgb = parseRgb(
      accentDef ? accentDef.hex : accentKey,
      parseRgb(ACCENTS.amber.hex, DEFAULT_HOT_RGB),
    );
    const accentHex = accentDef ? accentDef.hex : rgbToHex(accentRgb);

    const iconStyle = isOff ? "" : activeIconStyle(accentRgb, accentHex);

    const fillStyle = showTempSetting
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${coldHex} 0%, ${activeHex} 100%);`
      : "width:0%;opacity:0;";

    const powerState = this._config.power_entity
      ? this.hass.states[this._config.power_entity]
      : undefined;
    const rawPower =
      powerState &&
      powerState.state !== "unavailable" &&
      powerState.state !== "unknown" &&
      powerState.state !== ""
        ? Number(powerState.state)
        : NaN;
    const hasPowerVal = Number.isFinite(rawPower);
    const powerVal = hasPowerVal ? rawPower : 0;

    const statusLabel = isOff
      ? entity.state === "off"
        ? "Off"
        : formatStateLabel(entity.state)
      : "On";
    const roundedPower = Math.round(powerVal);
    const powerDetail = hasPowerVal
      ? powerVal > 10
        ? `Heating · ${roundedPower} W`
        : `${roundedPower} W standby`
      : !isOff && entity.state !== "on"
        ? formatStateLabel(entity.state)
        : "";

    const timeLeftEntity = this._config.time_left_entity
      ? this.hass.states[this._config.time_left_entity]
      : undefined;
    const timeLeftText = formatTimeLeft(formatTimeRemainingEntity(timeLeftEntity));

    const detailLabel = [powerDetail, timeLeftText].filter(Boolean).join(" · ");

    const rawSf = entity.attributes.supported_features;
    const hasSf = rawSf !== undefined && rawSf !== null && rawSf !== "" && !Number.isNaN(Number(rawSf));
    const sf = hasSf ? Number(rawSf) : 0;
    const showPower =
      this._config.show_power === true ||
      (this._config.show_power !== false && (!hasSf || (sf & WH_FEATURE_ON_OFF) !== 0));

    const operationList: string[] = Array.isArray(entity.attributes.operation_list)
      ? entity.attributes.operation_list
      : [];
    const currentOperation: string =
      entity.attributes.operation_mode ?? entity.state;
    const showModes = this._config.show_modes !== false && operationList.length > 0;
    const showSteppers = Boolean(this._config.show_steppers) && showTempSetting;

    const secMode = this._config.secondary_info;
    const stateFallback = detailLabel
      ? `${statusLabel} · ${detailLabel}`
      : statusLabel;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateFallback);
    const isTimeMode =
      (secMode === "last-changed" || secMode === "last-updated") &&
      secondaryText !== stateFallback;

    const readOnly = Boolean(this._config.read_only);
    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? "unavailable" : ""} ${readOnly ? "read-only" : ""} ${this._feedback.stateClass}">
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
            ${(() => {
              const scheduleSubBadge = this._config.show_schedule
                ? this._schedule.renderSubtitleBadge({
                    disabled: readOnly || isUnavailable,
                    hass: this.hass,
                    targetEntityId: this._config.entity,
                    hasPrefix: Boolean(secondaryText),
                    onOpen: () => {
                      const opModes: string[] = Array.isArray(entity.attributes.operation_list)
                        ? entity.attributes.operation_list
                        : [];
                      this._schedule.openDialog({
                        minutes: 30,
                        action: isOff ? "turn_on" : "turn_off",
                        mode: String(entity.attributes.operation_mode || opModes[0] || ""),
                        temperature: hasTargetTemp ? Number(rawTarget) : clamped,
                      });
                    },
                  })
                : nothing;
              if (!secondaryText && scheduleSubBadge === nothing) return "";
              return isTimeMode || !secondaryText
                ? html`<div class="sub">${secondaryText}${scheduleSubBadge}</div>`
                : html`
                    <div class="sub">
                      <span
                        style="color:${isOff
                          ? "var(--mm-subtle)"
                          : accentTextColor(ACCENTS.green.hex)};font-weight:600;"
                        >${statusLabel}</span
                      >${detailLabel ? ` · ${detailLabel}` : ""}${scheduleSubBadge}
                    </div>
                  `;
            })()}
          </div>
          ${curr !== null || showPower || this._config.show_schedule
            ? html`
                <div class="header-right">
                  ${curr !== null
                    ? html`<div class="big-temp">${curr.toFixed(1)}${tempUnit}</div>`
                    : ""}
                  ${showPower
                    ? html`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${readOnly || isUnavailable}
                          tabindex=${readOnly ? "-1" : nothing}
                          aria-label=${isOff ? "Turn on" : "Turn off"}
                          aria-pressed=${isOff ? "false" : "true"}
                          style=${!isOff
                            ? `background:${rgba(activeRgb, 0.18)};border-color:${rgba(activeRgb, 0.45)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(activeRgb, 0.25)};`
                            : ""}
                          @pointerdown=${(e: Event) => e.stopPropagation()}
                          @pointerup=${(e: Event) => e.stopPropagation()}
                          @contextmenu=${(e: Event) => e.stopPropagation()}
                          @keydown=${(e: Event) => e.stopPropagation()}
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            if (!readOnly && !isUnavailable) {
                              this._togglePower(isOff);
                            }
                          }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      `
                    : nothing}
                  ${this._config.show_schedule
                    ? this._schedule.renderButton({
                        disabled: readOnly || isUnavailable,
                        hass: this.hass,
                        targetEntityId: this._config.entity,
                        feedback: this._feedback,
                        onOpen: () => {
                          const opModes: string[] = Array.isArray(entity.attributes.operation_list)
                            ? entity.attributes.operation_list
                            : [];
                          this._schedule.openDialog({
                            minutes: 30,
                            action: isOff ? "turn_on" : "turn_off",
                            mode: String(entity.attributes.operation_mode || opModes[0] || ""),
                            temperature: hasTargetTemp ? Number(rawTarget) : clamped,
                          });
                        },
                      })
                    : nothing}
                </div>
              `
            : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${showTempSetting ? "" : "collapsed"}">
          <div class="slider-row">
            ${showSteppers
              ? html`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${readOnly || isUnavailable || clamped <= min}
                    tabindex=${readOnly ? "-1" : nothing}
                    @click=${readOnly
                      ? nothing
                      : () => this._stepTemp(clamped, -step, min, max, step)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                `
              : nothing}
            <div class="slider-main">
              <div
                class="bubble ${showTempSetting ? "" : "hidden"}"
                style="left:${sliderThumbPos(pct)};color:${accentTextColor(activeHex)};text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
              >
                ${showTempSetting
                  ? `${step < 1 ? target.toFixed(1) : Math.round(target)}${tempUnit}`
                  : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${fillStyle}></div>
                  ${currPct !== null && currRgb !== null
                    ? html`
                        <div
                          class="curr-marker"
                          title=${`Current: ${curr!.toFixed(1)}${tempUnit}`}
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
                  aria-valuetext=${`${step < 1 ? target.toFixed(1) : Math.round(target)}${tempUnit}`}
                  style="--thumb-color:${activeHex};--thumb-glow:${rgba(activeRgb, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${showSteppers
              ? html`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${readOnly || isUnavailable || clamped >= max}
                    tabindex=${readOnly ? "-1" : nothing}
                    @click=${readOnly
                      ? nothing
                      : () => this._stepTemp(clamped, step, min, max, step)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                `
              : nothing}
          </div>
          <div class="range-labels">
            <span>${min}${tempUnit}</span>
            <span>${max}${tempUnit}</span>
          </div>
        </div>

        ${showModes
          ? html`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${operationList.map((mode) => {
                    const active = currentOperation === mode;
                    const modeIsOff = mode.toLowerCase() === "off";
                    const activeStyle = modeIsOff
                      ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);"
                      : `background:${rgba(activeRgb, 0.18)};border-color:${rgba(activeRgb, 0.45)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(activeRgb, 0.25)};`;
                    return html`
                      <button
                        type="button"
                        class="mode-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly || isUnavailable}
                        aria-disabled=${readOnly ? "true" : nothing}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active ? activeStyle : ""}
                        @click=${readOnly ? nothing : () => this._setOperationMode(mode)}
                      >
                        ${formatStateLabel(mode)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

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
                      const swDomain = swId.split(".")[0] || "switch";
                      this._feedback.run(() =>
                        this.hass.callService(swDomain, "toggle", {}, {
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
                          .icon=${sw.attributes.icon || (on ? "mdi:toggle-switch" : "mdi:toggle-switch-off-outline")}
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
      ${this._config.show_schedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: this._config.entity,
            title: `Schedule ${this._config.name || entity.attributes.friendly_name || this._config.entity}`,
            actions: [
              { value: "turn_off", label: "Turn Off" },
              { value: "turn_on", label: "Turn On" },
              { value: "set_mode", label: "Set Mode / Temperature" },
            ],
            modeLabel: "Operation Mode",
            modes: Array.isArray(entity.attributes.operation_list)
              ? entity.attributes.operation_list
              : [],
            showModeForActions: ["turn_on", "set_mode"],
            tempLabel: `Temperature (${tempUnit})`,
            tempMin: min,
            tempMax: max,
            tempStep: step,
            showTempForActions: ["turn_on", "set_mode"],
            onSubmit: ({ minutes, action, mode, temperature }) => {
              const label =
                action === "turn_off"
                  ? "Turn off"
                  : action === "set_mode"
                    ? `${mode || "Set"} ${temperature}${tempUnit}`
                    : `Turn on ${temperature}${tempUnit}`;
              const steps: Array<{
                action: string;
                target?: Record<string, any>;
                data?: Record<string, any>;
              }> = [];
              if (action === "turn_off") {
                steps.push({
                  action: "water_heater.turn_off",
                  target: { entity_id: this._config.entity },
                });
              } else {
                if (action === "turn_on") {
                  steps.push({
                    action: "water_heater.turn_on",
                    target: { entity_id: this._config.entity },
                  });
                }
                if (mode) {
                  steps.push({
                    action: "water_heater.set_operation_mode",
                    target: { entity_id: this._config.entity },
                    data: { operation_mode: mode },
                  });
                }
                if (!Number.isNaN(temperature)) {
                  steps.push({
                    action: "water_heater.set_temperature",
                    target: { entity_id: this._config.entity },
                    data: { temperature },
                  });
                }
              }
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: this._config.entity,
                aliasName:
                  this._config.name || entity.attributes.friendly_name || this._config.entity,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps,
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement("matte-water-heater-card", MatteWaterHeaterCard);
