import { LitElement, html, css } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  ColorValue,
  fireMoreInfo,
  HomeAssistant,
  interpolateRgb,
  parseRgb,
  rgba,
  rgbToHex,
} from "../types";

export interface MatteClimateCardConfig {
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
}

const DEFAULT_COLD_RGB: [number, number, number] = [56, 189, 248];
const DEFAULT_HOT_RGB: [number, number, number] = [245, 158, 11];

export class MatteClimateCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftTemp: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteClimateCardConfig;
  declare private _draftTemp: number | null;

  constructor() {
    super();
    this._draftTemp = null;
  }

  static styles = [
    matteTokens,
    css`
      .card {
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
        cursor: pointer;
      }
      .icon-circle {
        width: 38px;
        height: 38px;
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
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .right-status {
        font-size: 13px;
        color: var(--mm-muted);
        white-space: nowrap;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .big-temp {
        font-size: 24px;
        font-weight: 700;
        color: var(--mm-text);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 22px;
      }
      .bubble {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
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
        height: 20px;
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
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .mode-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 9px 4px;
        border-radius: 10px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-icon-bg);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .mode-btn:active {
        transform: scale(0.96);
      }
      .switches {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .sw-tile {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--mm-bg-inner);
        border: 1px solid rgba(255, 255, 255, 0.07);
        cursor: pointer;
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
        background: rgba(56, 189, 248, 0.1);
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.18);
      }
      .sw-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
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
      .sw-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
      }
      .sw-state {
        font-size: 11px;
        color: var(--mm-muted);
        text-transform: capitalize;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .sw-tile.on .sw-state {
        color: #38bdf8;
      }
    `,
  ];

  setConfig(config: MatteClimateCardConfig) {
    if (!config.entity)
      throw new Error("Climate or water_heater entity is required");
    this._config = { ...config };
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
          selector: { entity: { domain: ["climate", "water_heater"] } },
        },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        {
          name: "min_temp",
          selector: { number: { min: 10, max: 60, mode: "box" } },
        },
        {
          name: "max_temp",
          selector: { number: { min: 20, max: 80, mode: "box" } },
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
      ],
      computeLabel: (s: { name: string }) => {
        const map: Record<string, string> = {
          entity: "Climate or Water Heater Entity",
          power_entity: "Optional Power Sensor (Water Heater)",
          switches: "Optional Nested Switches (2×2 Grid)",
          cold_color: "Cold Color (Low Temperature)",
          hot_color: "Hot Color (High Temperature)",
        };
        return map[s.name] ?? s.name;
      },
    };
  }

  private _onInput(e: Event) {
    this._draftTemp = Number((e.target as HTMLInputElement).value);
  }

  private _onChange(e: Event) {
    const val = Number((e.target as HTMLInputElement).value);
    const domain = this._config.entity.split(".")[0];
    this.hass.callService(domain, "set_temperature", {
      entity_id: this._config.entity,
      temperature: val,
    });
    this._draftTemp = null;
  }

  private _setMode(mode: string) {
    this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: mode,
    });
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return html``;

    const domain = this._config.entity.split(".")[0];
    const isWaterHeater = domain === "water_heater";
    const min = this._config.min_temp ?? (isWaterHeater ? 40 : 18);
    const max = this._config.max_temp ?? (isWaterHeater ? 75 : 28);
    const step = this._config.step ?? (isWaterHeater ? 1 : 0.5);

    const rawTarget = entity.attributes.temperature;
    const hasTargetTemp =
      rawTarget !== null &&
      rawTarget !== undefined &&
      rawTarget !== "" &&
      !Number.isNaN(Number(rawTarget));

    const isCool = entity.state === "cool";
    const isOff =
      entity.state === "off" ||
      entity.state === "unavailable" ||
      entity.state === "unknown";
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

    const coldRgb = parseRgb(this._config.cold_color, DEFAULT_COLD_RGB);
    const hotRgb = parseRgb(this._config.hot_color, DEFAULT_HOT_RGB);
    const coldHex = rgbToHex(coldRgb);
    const hotHex = rgbToHex(hotRgb);
    const activeRgb = interpolateRgb(coldRgb, hotRgb, pct / 100);
    const activeHex = rgbToHex(activeRgb);

    const accent = isOff
      ? "#6B7280"
      : isWaterHeater
        ? activeHex
        : isCool
          ? coldHex
          : hotHex;
    const iconGlow = isOff
      ? "none"
      : isWaterHeater
        ? `0 0 14px ${rgba(activeRgb, 0.32)}`
        : isCool
          ? `0 0 14px ${rgba(coldRgb, 0.35)}`
          : `0 0 14px ${rgba(hotRgb, 0.35)}`;

    const fillStyle = showTempSetting
      ? `width:${pct}%;opacity:1;background:linear-gradient(to right, ${coldHex} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(activeRgb, 0.6)}, 0 0 24px ${rgba(activeRgb, 0.3)};`
      : "width:0%;opacity:0;box-shadow:none;";

    const iconBg = isWaterHeater
      ? `linear-gradient(135deg, ${rgba(coldRgb, 0.22)}, ${rgba(hotRgb, 0.22)})`
      : isOff
        ? "rgba(255,255,255,0.06)"
        : isCool
          ? rgba(coldRgb, 0.18)
          : rgba(hotRgb, 0.18);

    const powerVal = this._config.power_entity
      ? Number(this.hass.states[this._config.power_entity]?.state || 0)
      : 0;
    const actionLabel = (
      entity.attributes.hvac_action ||
      entity.state ||
      "off"
    ).replace(/^\w/, (c: string) => c.toUpperCase());

    const availableModes: string[] = entity.attributes.hvac_modes || [];
    const thirdMode = availableModes.includes("fan_only")
      ? "fan_only"
      : "heat_cool";
    const modeDefs = [
      {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: hotHex,
        bg: rgba(hotRgb, 0.18),
        bdr: rgba(hotRgb, 0.45),
        glow: rgba(hotRgb, 0.28),
      },
      {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: coldHex,
        bg: rgba(coldRgb, 0.18),
        bdr: rgba(coldRgb, 0.45),
        glow: rgba(coldRgb, 0.28),
      },
      {
        id: thirdMode,
        label: thirdMode === "fan_only" ? "Fan" : "Auto",
        icon: "mdi:fan",
        col: "#38BDF8",
        bg: "rgba(56,189,248,0.18)",
        bdr: "rgba(56,189,248,0.45)",
        glow: "rgba(56,189,248,0.28)",
      },
      {
        id: "off",
        label: "Off",
        icon: "mdi:power",
        col: "#F3F4F6",
        bg: "rgba(255,255,255,0.12)",
        bdr: "rgba(255,255,255,0.25)",
        glow: "rgba(255,255,255,0.14)",
      },
    ];

    return html`
      <div class="card">
        <div
          class="header"
          @click=${() => fireMoreInfo(this, this._config.entity)}
        >
          <div
            class="icon-circle"
            style="background:${iconBg};color:${accent};box-shadow:${iconGlow};"
          >
            <ha-icon
              .icon=${this._config.icon ||
              (isWaterHeater ? "mdi:water-boiler" : "mdi:fire")}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || entity.attributes.friendly_name}
            </div>
            ${isWaterHeater
              ? html`
                  <div class="sub">
                    <span
                      style="color:${isOff
                        ? "#6B7280"
                        : "#34D399"};font-weight:600;"
                      >${isOff ? "Off" : "On"}</span
                    >
                    ·
                    ${powerVal > 10
                      ? `Heating · ${Math.round(powerVal)} W`
                      : "0 W standby"}
                  </div>
                `
              : ""}
          </div>
          ${isWaterHeater
            ? curr !== null
              ? html`<div class="big-temp">${curr.toFixed(1)}°C</div>`
              : ""
            : html`<div class="right-status">
                ${curr !== null
                  ? `${actionLabel} · ${curr.toFixed(1)}°C`
                  : actionLabel}
              </div>`}
        </div>

        <div class="slider-wrap ${this._draftTemp !== null ? "dragging" : ""}">
          <div
            class="bubble ${showTempSetting ? "" : "hidden"}"
            style="left:${pct}%;color:${activeHex};text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
          >
            ${showTempSetting
              ? `${step < 1 ? target.toFixed(1) : Math.round(target)}°C`
              : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${fillStyle}></div>
            </div>
            <input
              type="range"
              class=${showTempSetting ? "" : "hidden-thumb"}
              ?disabled=${!showTempSetting}
              min=${min}
              max=${max}
              step=${step}
              .value=${String(clamped)}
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

        ${!isWaterHeater
          ? html`
              <div class="modes">
                ${modeDefs.map((m) => {
                  const active = entity.state === m.id;
                  return html`
                    <div
                      class="mode-btn"
                      style=${active
                        ? `background:${m.bg};border-color:${m.bdr};color:${m.col};box-shadow:0 0 14px ${m.glow};`
                        : ""}
                      @click=${() => this._setMode(m.id)}
                    >
                      <ha-icon .icon=${m.icon}></ha-icon>
                      <span>${m.label}</span>
                    </div>
                  `;
                })}
              </div>
            `
          : ""}
        ${this._config.switches?.length
          ? html`
              <div class="switches">
                ${this._config.switches.map((swId) => {
                  const sw = this.hass.states[swId];
                  if (!sw) return "";
                  const on = sw.state === "on";
                  const shortName = (
                    sw.attributes.friendly_name || swId
                  ).replace(/^Electric Water Heater\s+/i, "");
                  return html`
                    <div
                      class="sw-tile ${on ? "on" : ""}"
                      @click=${() =>
                        this.hass.callService("switch", "toggle", {
                          entity_id: swId,
                        })}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${sw.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div>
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

if (!customElements.get("matte-climate-card")) {
  customElements.define("matte-climate-card", MatteClimateCard);
}
