import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  labeledPillSectionStyles,
  powerButtonStyles,
  temperatureSliderStyles,
} from "../styles/shared";
import {
  accentTextColor,
  ActionConfig,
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
  OptimisticToggleController,
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";
import {
  capitalizeState,
  defineCustomElement,
  isEntityUnavailable,
} from "../utils/entities";
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from "../utils/editor";

export interface MatteClimateCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  humidity_entity?: string;
  hvac_modes?: string[];
  show_steppers?: boolean;
  show_swing_modes?: boolean;
  show_power?: boolean;
  show_schedule?: boolean;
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
const DRY_RGB: [number, number, number] = [56, 189, 248];

const CLIMATE_FEATURE_TURN_OFF = 128;
const CLIMATE_FEATURE_TURN_ON = 256;

const MODE_ORDER = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"];

export class MatteClimateCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftTemp: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteClimateCardConfig;
  declare private _draftTemp: number | null;
  declare private _scheduleDialogOpen: boolean;
  declare private _scheduleMinutes: number;
  declare private _scheduleHvacMode: string;
  declare private _scheduleTemperature: number;
  declare private _scheduleFanMode: string;

  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _optimistic = new OptimisticToggleController(this);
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
    return isEntityUnavailable(this.hass?.states[this._config?.entity ?? ""]);
  }

  constructor() {
    super();
    this._draftTemp = null;
    this._scheduleDialogOpen = false;
    this._scheduleMinutes = 30;
    this._scheduleHvacMode = "off";
    this._scheduleTemperature = 21;
    this._scheduleFanMode = "auto";
  }

  static styles = [
    matteTokens,
    powerButtonStyles,
    temperatureSliderStyles,
    labeledPillSectionStyles,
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
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .big-metrics {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 3px;
        flex-shrink: 0;
      }
      .range-labels {
        align-items: center;
        gap: 8px;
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
      .big-humidity {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        --mdc-icon-size: 13px;
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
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
      .card.read-only .fan-pill,
      .card.read-only .stepper-btn,
      .card.read-only .power-btn,
      .card.read-only .schedule-btn {
        cursor: default;
        pointer-events: none;
      }
      .card.read-only .mode-btn:disabled,
      .card.read-only .fan-pill:disabled,
      .card.read-only .stepper-btn:disabled,
      .card.read-only .power-btn:disabled,
      .card.read-only .schedule-btn:disabled {
        opacity: 1;
      }
      .schedule-btn {
        width: 36px;
        height: 36px;
        margin-left: 8px;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      .schedule-btn:hover {
        background: rgba(0, 0, 0, 0.1);
      }
      .schedule-btn:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .schedule-dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.2s ease;
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .schedule-dialog {
        background: var(--ha-card-background);
        border-radius: 16px;
        padding: 24px;
        width: 90%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease;
      }
      @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      .schedule-dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }
      .schedule-dialog-title {
        font-size: 20px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin: 0;
      }
      .schedule-dialog-close {
        background: none;
        border: none;
        font-size: 24px;
        color: var(--secondary-text-color);
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        transition: background 0.2s;
      }
      .schedule-dialog-close:hover {
        background: rgba(0, 0, 0, 0.1);
      }
      .schedule-form-group {
        margin-bottom: 20px;
      }
      .schedule-form-label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--secondary-text-color);
        margin-bottom: 8px;
        text-transform: capitalize;
      }
      .schedule-form-input,
      .schedule-form-select {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        font-size: 16px;
        background: var(--ha-card-background);
        color: var(--primary-text-color);
        transition: border-color 0.2s;
      }
      .schedule-form-input:focus,
      .schedule-form-select:focus {
        outline: none;
        border-color: var(--accent-color);
      }
      .schedule-form-hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 6px;
      }
      .action-buttons {
        display: flex;
        gap: 12px;
        margin-top: 24px;
      }
      .schedule-btn-primary {
        flex: 1;
        padding: 14px 20px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: var(--accent-color);
        color: white;
        transition: all 0.2s;
      }
      .schedule-btn-primary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      .schedule-btn-secondary {
        flex: 1;
        padding: 14px 20px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: transparent;
        color: var(--secondary-text-color);
        transition: all 0.2s;
      }
      .schedule-btn-secondary:hover {
        background: rgba(0, 0, 0, 0.05);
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
    this._optimistic.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    this._ticker.clear();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass") && this._config?.entity) {
      this._optimistic.reconcile(this.hass?.states[this._config.entity]);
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

  setConfig(config: MatteClimateCardConfig) {
    if (!config.entity) {
      throw new Error("Climate entity is required");
    }
    this._config = { ...config };
    this._ticker.sync(this._config.secondary_info);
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
        gridRow(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ),
        expandableSection("Controls & Modes", "mdi:tune-variant", [
          {
            name: "hvac_modes",
            selector: {
              select: {
                multiple: true,
                mode: "dropdown",
                options: [
                  { value: "heat", label: "Heat" },
                  { value: "cool", label: "Cool" },
                  { value: "heat_cool", label: "Heat / Cool" },
                  { value: "auto", label: "Auto" },
                  { value: "dry", label: "Dry" },
                  { value: "fan_only", label: "Fan" },
                  { value: "off", label: "Off" },
                ],
              },
            },
          },
          gridRow(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "show_swing_modes", selector: { boolean: {} } },
          ),
          {
            name: "humidity_entity",
            selector: { entity: { domain: "sensor", device_class: "humidity" } },
          },
          gridRow(
            { name: "show_power", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } },
          ),
        ]),
        expandableSection("Temperature Range & Colors", "mdi:thermometer-lines", [
          gridRow(
            {
              name: "min_temp",
              selector: { number: { min: 0, max: 100, step: 0.5, mode: "box" } },
            },
            {
              name: "max_temp",
              selector: { number: { min: 10, max: 120, step: 0.5, mode: "box" } },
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
          {
            name: "secondary_info",
            selector: {
              select: {
                options: SECONDARY_INFO_OPTIONS,
                mode: "dropdown",
              },
            },
          },
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: "Climate Entity",
        humidity_entity: "Humidity Sensor",
        hvac_modes: "HVAC Modes Override",
        show_steppers: "Show − / + Steppers",
        show_swing_modes: "Show Swing Modes",
        show_power: "Show Header Power Toggle",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        cold_color: "Cold Color",
        hot_color: "Hot Color",
      }),
      computeHelper: makeHelperComputer({
        hvac_modes: "Leave empty to auto-detect supported modes from the entity.",
        humidity_entity: "Optional override if the thermostat lacks current_humidity.",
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
    }
    this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null;
      this._clearDraftTimer = null;
    }, 1500);
    fireHaptic(this, haptic);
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

  private _setSwingMode(swingMode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_mode",
      { entity_id: this._config.entity, swing_mode: swingMode },
      "selection",
    );
  }

  private _setSwingHorizontalMode(swingHorizontalMode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_horizontal_mode",
      {
        entity_id: this._config.entity,
        swing_horizontal_mode: swingHorizontalMode,
      },
      "selection",
    );
  }

  private _setMode(mode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "climate",
      "set_hvac_mode",
      { entity_id: this._config.entity, hvac_mode: mode },
      "selection",
    );
  }

  private _setFanMode(fanMode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "climate",
      "set_fan_mode",
      { entity_id: this._config.entity, fan_mode: fanMode },
      "selection",
    );
  }

  private _setPresetMode(presetMode: string) {
    if (this._config?.read_only) return;
    this._feedback.callService(
      this.hass,
      "climate",
      "set_preset_mode",
      { entity_id: this._config.entity, preset_mode: presetMode },
      "selection",
    );
  }

  private _togglePower(
    isOff: boolean,
    sf: number,
    hasSf: boolean,
    entityModes: string[],
    fallbackOnMode?: string,
  ) {
    if (this._config?.read_only) return;
    fireHaptic(this, "medium");
    const entity = this.hass?.states[this._config.entity];
    this._optimistic.run(isOff, entity, this._feedback, () => {
      if (isOff) {
        if (!hasSf || (sf & CLIMATE_FEATURE_TURN_ON) !== 0) {
          return this.hass.callService("climate", "turn_on", {
            entity_id: this._config.entity,
          });
        }
        if (fallbackOnMode) {
          return this.hass.callService("climate", "set_hvac_mode", {
            entity_id: this._config.entity,
            hvac_mode: fallbackOnMode,
          });
        }
        return this.hass.callService("climate", "turn_on", {
          entity_id: this._config.entity,
        });
      }
      if (!hasSf || (sf & CLIMATE_FEATURE_TURN_OFF) !== 0) {
        return this.hass.callService("climate", "turn_off", {
          entity_id: this._config.entity,
        });
      }
      if (entityModes.includes("off")) {
        return this.hass.callService("climate", "set_hvac_mode", {
          entity_id: this._config.entity,
          hvac_mode: "off",
        });
      }
      return this.hass.callService("climate", "turn_off", {
        entity_id: this._config.entity,
      });
    });
  }

  private _formatOptionLabel(mode: string): string {
    return mode
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private _openScheduleDialog() {
    this._scheduleDialogOpen = true;
  }

  private _closeScheduleDialog() {
    this._scheduleDialogOpen = false;
  }

  private _executeScheduledAction(minutes: number, hvacMode: string, temperature?: number, fanMode?: string) {
    const entity = this.hass?.states[this._config.entity];
    if (!entity) return;

    const zone = this._config.entity.split('.').pop() || 'climate';

    // Set input entities
    this.hass.callService("input_select", "select_option", {
      entity_id: `input_select.${zone}_ac_queued_mode`,
      option: hvacMode,
    });

    if (hvacMode !== "off" && temperature !== undefined) {
      this.hass.callService("input_number", "set_value", {
        entity_id: `input_number.${zone}_ac_queued_temp`,
        value: temperature,
      });
    }

    if (hvacMode !== "off" && fanMode !== undefined) {
      this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${zone}_ac_queued_fan`,
        option: fanMode,
      });
    }

    // Start timer
    this.hass.callService("timer", "start", {
      entity_id: `timer.${zone}_ac_delay`,
      duration: minutes * 60,
    });

    this._closeScheduleDialog();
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
        ((attrMax !== null && attrMax > 45) ||
          (this._config.max_temp !== undefined && this._config.max_temp > 45)));
    const tempUnit = hassUnit || (isFahrenheit ? "°F" : "°C");

    const min =
      this._config.min_temp ??
      (attrMin !== null ? attrMin : isFahrenheit ? 60 : 16);
    const max =
      this._config.max_temp ??
      (attrMax !== null ? attrMax : isFahrenheit ? 86 : 30);
    const step =
      this._config.step ??
      (attrStep !== null && attrStep > 0 ? attrStep : isFahrenheit ? 1 : 0.5);
    const span = max - min > 0 ? max - min : 1;

    const rawTarget = entity.attributes.temperature;
    const hasTargetTemp =
      rawTarget !== null &&
      rawTarget !== undefined &&
      rawTarget !== "" &&
      !Number.isNaN(Number(rawTarget));

    const isCool = entity.state === "cool";
    const isDry = entity.state === "dry";
    const isFan = entity.state === "fan_only";
    const isAuto = entity.state === "auto" || entity.state === "heat_cool";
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

    const humEntity = this._config.humidity_entity
      ? this.hass.states[this._config.humidity_entity]
      : undefined;
    const rawHum =
      humEntity &&
      humEntity.state !== "unavailable" &&
      humEntity.state !== "unknown" &&
      humEntity.state !== ""
        ? humEntity.state
        : entity.attributes.current_humidity;
    const hasHumidity =
      rawHum !== null &&
      rawHum !== undefined &&
      rawHum !== "" &&
      !Number.isNaN(Number(rawHum));
    const humidity = hasHumidity ? Math.round(Number(rawHum)) : null;

    const coldRgb = parseRgb(this._config.cold_color, DEFAULT_COLD_RGB);
    const hotRgb = parseRgb(this._config.hot_color, DEFAULT_HOT_RGB);
    const coldHex = rgbToHex(coldRgb);
    const hotHex = rgbToHex(hotRgb);
    const autoHex = rgbToHex(AUTO_RGB);
    const fanHex = rgbToHex(FAN_RGB);
    const dryHex = rgbToHex(DRY_RGB);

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
        : isDry
          ? dryHex
          : isFan
            ? fanHex
            : isAuto
              ? autoHex
              : hotHex;

    const iconBg = isOff
      ? "var(--mm-icon-bg)"
      : isCool
        ? rgba(coldRgb, 0.18)
        : isDry
          ? rgba(DRY_RGB, 0.18)
          : isFan
            ? rgba(FAN_RGB, 0.18)
            : isAuto
              ? rgba(AUTO_RGB, 0.18)
              : rgba(hotRgb, 0.18);

    const iconGlow = isOff
      ? "none"
      : isCool
        ? `0 0 14px ${rgba(coldRgb, 0.35)}`
        : isDry
          ? `0 0 14px ${rgba(DRY_RGB, 0.35)}`
          : isFan
            ? `0 0 14px ${rgba(FAN_RGB, 0.35)}`
            : isAuto
              ? `0 0 14px ${rgba(AUTO_RGB, 0.35)}`
              : `0 0 14px ${rgba(hotRgb, 0.35)}`;

    const defaultIcon = isOff
      ? "mdi:thermostat"
      : isCool
        ? "mdi:snowflake"
        : isDry
          ? "mdi:water-percent"
          : isFan
            ? "mdi:fan"
            : isAuto
              ? "mdi:autorenew"
              : "mdi:fire";

    const fillStyle = showTempSetting
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${coldHex} 0%, ${activeHex} 100%);`
      : "width:0%;opacity:0;";

    const actionLabel = capitalizeState(
      entity.attributes.hvac_action || entity.state || "off",
    );

    const catalog: Record<
      string,
      { id: string; label: string; icon: string; col: string; bg: string; bdr: string; glow: string }
    > = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${hotHex} 85%, var(--mm-text))`,
        bg: rgba(hotRgb, 0.18),
        bdr: rgba(hotRgb, 0.45),
        glow: rgba(hotRgb, 0.28),
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${coldHex} 85%, var(--mm-text))`,
        bg: rgba(coldRgb, 0.18),
        bdr: rgba(coldRgb, 0.45),
        glow: rgba(coldRgb, 0.28),
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${autoHex} 85%, var(--mm-text))`,
        bg: rgba(AUTO_RGB, 0.18),
        bdr: rgba(AUTO_RGB, 0.45),
        glow: rgba(AUTO_RGB, 0.28),
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${autoHex} 85%, var(--mm-text))`,
        bg: rgba(AUTO_RGB, 0.18),
        bdr: rgba(AUTO_RGB, 0.45),
        glow: rgba(AUTO_RGB, 0.28),
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${dryHex} 85%, var(--mm-text))`,
        bg: rgba(DRY_RGB, 0.18),
        bdr: rgba(DRY_RGB, 0.45),
        glow: rgba(DRY_RGB, 0.28),
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${fanHex} 85%, var(--mm-text))`,
        bg: rgba(FAN_RGB, 0.18),
        bdr: rgba(FAN_RGB, 0.45),
        glow: rgba(FAN_RGB, 0.28),
      },
      off: {
        id: "off",
        label: "Off",
        icon: "mdi:power",
        col: "var(--mm-text)",
        bg: "color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner))",
        bdr: "color-mix(in srgb, var(--mm-text) 28%, transparent)",
        glow: "color-mix(in srgb, var(--mm-text) 14%, transparent)",
      },
    };

    const configuredModes = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0
      ? this._config.hvac_modes
      : null;
    const entityModes: string[] = Array.isArray(entity.attributes.hvac_modes)
      ? entity.attributes.hvac_modes
      : [];

    let resolvedModeIds: string[];
    if (configuredModes) {
      resolvedModeIds = configuredModes;
    } else if (entityModes.length > 0) {
      const knownOrdered = MODE_ORDER.filter((m) => entityModes.includes(m));
      const extras = entityModes.filter((m) => !MODE_ORDER.includes(m));
      resolvedModeIds = [...knownOrdered, ...extras];
    } else {
      resolvedModeIds = ["heat", "cool", "auto", "fan_only", "off"];
    }

    const modeDefs = resolvedModeIds.map((id) => {
      if (catalog[id]) return catalog[id];
      return {
        id,
        label: this._formatOptionLabel(id),
        icon: "mdi:thermostat",
        col: `color-mix(in srgb, ${fanHex} 85%, var(--mm-text))`,
        bg: rgba(FAN_RGB, 0.18),
        bdr: rgba(FAN_RGB, 0.45),
        glow: rgba(FAN_RGB, 0.28),
      };
    });

    const fanModes: string[] = Array.isArray(entity.attributes.fan_modes)
      ? entity.attributes.fan_modes
      : [];
    const currentFanMode: string | undefined = entity.attributes.fan_mode;
    const showFanModes = fanModes.length > 0 && !isOff;

    const swingModes: string[] = Array.isArray(entity.attributes.swing_modes)
      ? entity.attributes.swing_modes
      : [];
    const currentSwingMode: string | undefined = entity.attributes.swing_mode;
    const showSwingModes =
      this._config.show_swing_modes !== false && swingModes.length > 0 && !isOff;

    const swingHorizontalModes: string[] = Array.isArray(entity.attributes.swing_horizontal_modes)
      ? entity.attributes.swing_horizontal_modes
      : [];
    const currentSwingHorizontalMode: string | undefined = entity.attributes.swing_horizontal_mode;
    const showSwingHorizontalModes =
      this._config.show_swing_modes !== false && swingHorizontalModes.length > 0 && !isOff;

    const presetModes: string[] = Array.isArray(entity.attributes.preset_modes)
      ? entity.attributes.preset_modes
      : [];
    const currentPresetMode: string | undefined = entity.attributes.preset_mode;
    const showPresetModes = presetModes.length > 0 && !isOff;

    const modeRgb = isCool
      ? coldRgb
      : isDry
        ? DRY_RGB
        : isFan
          ? FAN_RGB
          : isAuto
            ? AUTO_RGB
            : hotRgb;
    const modeHex = rgbToHex(modeRgb);
    const rawSf = entity.attributes.supported_features;
    const hasSf =
      rawSf !== undefined &&
      rawSf !== null &&
      rawSf !== "" &&
      !Number.isNaN(Number(rawSf));
    const sf = hasSf ? Number(rawSf) : 0;
    const canPowerToggle =
      !hasSf ||
      (sf & (CLIMATE_FEATURE_TURN_OFF | CLIMATE_FEATURE_TURN_ON)) !== 0 ||
      entityModes.includes("off");
    const showPower =
      this._config.show_power === true ||
      (this._config.show_power !== false && canPowerToggle);
    const fallbackOnMode =
      resolvedModeIds.find((m) => m !== "off") ??
      entityModes.find((m) => m !== "off");
    const displayActionLabel =
      this._optimistic.value === false && !rawIsOff
        ? "Off"
        : this._optimistic.value === true && rawIsOff
          ? fallbackOnMode
            ? this._formatOptionLabel(fallbackOnMode)
            : "On"
          : actionLabel;
    const showSteppers = Boolean(this._config.show_steppers) && showTempSetting;

    const secMode = this._config.secondary_info;
    const stateFallback = displayActionLabel;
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
                        >${displayActionLabel}</span
                      >
                    </div>
                  `
              : ""}
          </div>
          ${curr !== null || humidity !== null || showPower
            ? html`
                <div class="header-right">
                  ${curr !== null || humidity !== null
                    ? html`
                        <div class="big-metrics">
                          ${curr !== null
                            ? html`<div class="big-temp">${curr.toFixed(1)}${tempUnit}</div>`
                            : ""}
                          ${humidity !== null
                            ? html`
                                <div class="big-humidity" title=${`Humidity: ${humidity}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${humidity}%</span>
                                </div>
                              `
                            : ""}
                        </div>
                      `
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
                            ? `background:${rgba(modeRgb, 0.18)};border-color:${rgba(modeRgb, 0.45)};color:${accentTextColor(modeHex)};box-shadow:0 0 10px ${rgba(modeRgb, 0.25)};`
                            : ""}
                          @pointerdown=${(e: Event) => e.stopPropagation()}
                          @pointerup=${(e: Event) => e.stopPropagation()}
                          @contextmenu=${(e: Event) => e.stopPropagation()}
                          @keydown=${(e: Event) => e.stopPropagation()}
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            if (!readOnly && !isUnavailable) {
                              this._togglePower(isOff, sf, hasSf, entityModes, fallbackOnMode);
                            }
                          }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                        ${this._config.show_schedule
                          ? html`
                              <button
                                type="button"
                                class="schedule-btn"
                                ?disabled=${readOnly || isUnavailable}
                                tabindex=${readOnly ? "-1" : nothing}
                                aria-label="Schedule action"
                                @pointerdown=${(e: Event) => e.stopPropagation()}
                                @pointerup=${(e: Event) => e.stopPropagation()}
                                @contextmenu=${(e: Event) => e.stopPropagation()}
                                @keydown=${(e: Event) => e.stopPropagation()}
                                @click=${(e: Event) => {
                                  e.stopPropagation();
                                  if (!readOnly && !isUnavailable) {
                                    this._openScheduleDialog();
                                  }
                                }}
                              >
                                <ha-icon .icon=${"mdi:timer-outline"}></ha-icon>
                              </button>
                            `
                          : nothing}
                      `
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
                  ${currPct !== null
                    ? html`
                        <div
                          class="curr-marker"
                          title=${`Current: ${curr!.toFixed(1)}${tempUnit}`}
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

        ${modeDefs.length > 0
          ? html`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(modeDefs.length, 6)}, minmax(0, 1fr));"
              >
                ${modeDefs.map((m) => {
                  const active =
                    m.id === "auto" && !resolvedModeIds.includes("heat_cool")
                      ? isAuto
                      : entity.state === m.id;
                  return html`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${readOnly || isUnavailable}
                      aria-disabled=${readOnly || isUnavailable ? "true" : nothing}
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
            `
          : ""}

        ${showFanModes
          ? html`
              <div class="fan-row mm-pill-section" role="group" aria-label="Fan mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${fanModes.map((fm) => {
                    const active = currentFanMode === fm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly || isUnavailable}
                        aria-disabled=${readOnly || isUnavailable ? "true" : nothing}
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

        ${showSwingModes
          ? html`
              <div class="fan-row mm-pill-section" role="group" aria-label="Swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:arrow-oscillating"></ha-icon>
                  <span>Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${swingModes.map((sm) => {
                    const active = currentSwingMode === sm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly || isUnavailable}
                        aria-disabled=${readOnly || isUnavailable ? "true" : nothing}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? `background:${rgba(modeRgb, 0.18)};border-color:${rgba(modeRgb, 0.45)};color:color-mix(in srgb, ${modeHex} 85%, var(--mm-text));box-shadow:0 0 10px ${rgba(modeRgb, 0.25)};`
                          : ""}
                        @click=${readOnly ? nothing : () => this._setSwingMode(sm)}
                      >
                        ${this._formatOptionLabel(sm)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showSwingHorizontalModes
          ? html`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${swingHorizontalModes.map((shm) => {
                    const active = currentSwingHorizontalMode === shm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly || isUnavailable}
                        aria-disabled=${readOnly || isUnavailable ? "true" : nothing}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? `background:${rgba(modeRgb, 0.18)};border-color:${rgba(modeRgb, 0.45)};color:color-mix(in srgb, ${modeHex} 85%, var(--mm-text));box-shadow:0 0 10px ${rgba(modeRgb, 0.25)};`
                          : ""}
                        @click=${readOnly ? nothing : () => this._setSwingHorizontalMode(shm)}
                      >
                        ${this._formatOptionLabel(shm)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showPresetModes
          ? html`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${presetModes.map((pm) => {
                    const active = currentPresetMode === pm;
                    return html`
                      <button
                        type="button"
                        class="fan-pill ${active ? "active" : ""}"
                        ?disabled=${readOnly || isUnavailable}
                        aria-disabled=${readOnly || isUnavailable ? "true" : nothing}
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

      ${this._scheduleDialogOpen ? this._renderScheduleDialog() : nothing}
    `;
  }

  private _renderScheduleDialog() {
    const entity = this.hass?.states[this._config.entity];
    if (!entity) return nothing;

    const zone = this._config.entity.split('.').pop() || 'climate';

    return html`
      <div class="schedule-dialog-overlay" @click=${this._closeScheduleDialog}>
        <div class="schedule-dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">Schedule HVAC Action</h2>
            <button class="schedule-dialog-close" @click=${this._closeScheduleDialog}>×</button>
          </div>

          <div class="schedule-dialog-content">
            <div class="schedule-form-group">
              <label class="schedule-form-label">Delay (minutes)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value="30"
                @input=${(e: Event) => {
                  const minutes = parseFloat((e.target as HTMLInputElement).value) || 30;
                  this._scheduleMinutes = minutes;
                }}
                min="1"
                max="480"
              />
              <div class="schedule-form-hint">Delay before action executes (1-480 minutes)</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">HVAC Mode</label>
              <select
                class="schedule-form-select"
                .value=${entity.state === 'off' ? 'off' : (entity.state as string)}
                @change=${(e: Event) => {
                  this._scheduleHvacMode = (e.target as HTMLSelectElement).value;
                }}
              >
                ${entity.attributes.hvac_mode ? entity.attributes.hvac_mode.map((mode: string) => html`
                  <option value="${mode}">${mode}</option>
                `) : html`
                  <option value="off">off</option>
                  <option value="heat">heat</option>
                  <option value="cool">cool</option>
                  <option value="dry">dry</option>
                  <option value="fan_only">fan_only</option>
                  <option value="auto">auto</option>
                `}
              </select>
              <div class="schedule-form-hint">Target HVAC mode</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Temperature (°C)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${entity.attributes.temperature ?? 21}
                @input=${(e: Event) => {
                  this._scheduleTemperature = parseFloat((e.target as HTMLInputElement).value) || 21;
                }}
                min="16"
                max="30"
                step="0.5"
              />
              <div class="schedule-form-hint">Target temperature (ignored when mode is off)</div>
            </div>

            <div class="action-buttons">
              <button
                class="schedule-btn-primary"
                @click=${() => this._executeScheduledAction(
                  this._scheduleMinutes,
                  this._scheduleHvacMode,
                  this._scheduleTemperature,
                  this._scheduleFanMode
                )}
              >
                Schedule Action
              </button>
              <button class="schedule-btn-secondary" @click=${this._closeScheduleDialog}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

defineCustomElement("matte-climate-card", MatteClimateCard);
