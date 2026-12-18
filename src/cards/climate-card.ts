import { LitElement, html, css } from "lit";
import { matteTokens } from "../styles/tokens";
import { fireMoreInfo, HomeAssistant } from "../types";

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
}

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
      }
      .right-status {
        font-size: 13px;
        color: var(--mm-muted);
        white-space: nowrap;
      }
      .big-temp {
        font-size: 24px;
        font-weight: 700;
        color: var(--mm-text);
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
      }
      input[type="range"] {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 4px;
        border-radius: 999px;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color, #f59e0b);
        box-shadow: 0 0 10px var(--thumb-color, #f59e0b);
        border: none;
      }
      .range-labels {
        display: flex;
        justify-content: space-between;
        margin-top: 6px;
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
      }
      .sw-tile.on {
        border-color: rgba(56, 189, 248, 0.45);
        background: rgba(56, 189, 248, 0.1);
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
      }
      .sw-tile.on .sw-icon {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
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
      ],
      computeLabel: (s: { name: string }) => {
        const map: Record<string, string> = {
          entity: "Climate or Water Heater Entity",
          power_entity: "Optional Power Sensor (Water Heater)",
          switches: "Optional Nested Switches (2×2 Grid)",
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

    const target =
      this._draftTemp ?? Number(entity.attributes.temperature ?? min);
    const clamped = Math.min(max, Math.max(min, target));
    const pct = ((clamped - min) / (max - min)) * 100;
    const curr = Number(entity.attributes.current_temperature ?? 0);

    const isCool = entity.state === "cool";
    const isOff = entity.state === "off";
    const accent = isWaterHeater
      ? "#38BDF8"
      : isCool
        ? "#60A5FA"
        : isOff
          ? "#6B7280"
          : "#F59E0B";
    const track = isWaterHeater
      ? `linear-gradient(to right, #F59E0B 0%, #38BDF8 ${pct}%, var(--mm-track) ${pct}%, var(--mm-track) 100%)`
      : `linear-gradient(to right, ${accent} 0%, ${accent} ${pct}%, var(--mm-track) ${pct}%, var(--mm-track) 100%)`;

    const iconBg = isWaterHeater
      ? "linear-gradient(135deg, rgba(56,189,248,0.22), rgba(245,158,11,0.22))"
      : isCool
        ? "rgba(96,165,250,0.18)"
        : isOff
          ? "rgba(255,255,255,0.06)"
          : "rgba(245,158,11,0.18)";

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
        col: "#F59E0B",
        bg: "rgba(245,158,11,0.18)",
        bdr: "rgba(245,158,11,0.45)",
      },
      {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: "#60A5FA",
        bg: "rgba(96,165,250,0.18)",
        bdr: "rgba(96,165,250,0.45)",
      },
      {
        id: thirdMode,
        label: thirdMode === "fan_only" ? "Fan" : "Auto",
        icon: "mdi:fan",
        col: "#38BDF8",
        bg: "rgba(56,189,248,0.18)",
        bdr: "rgba(56,189,248,0.45)",
      },
      {
        id: "off",
        label: "Off",
        icon: "mdi:power",
        col: "#F3F4F6",
        bg: "rgba(255,255,255,0.12)",
        bdr: "rgba(255,255,255,0.25)",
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
            style="background:${iconBg};color:${accent};"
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
            ? html`<div class="big-temp">${curr.toFixed(1)}°C</div>`
            : html`<div class="right-status">
                ${actionLabel} · ${curr.toFixed(1)}°C
              </div>`}
        </div>

        <div class="slider-wrap">
          <div class="bubble" style="left:${pct}%;color:${accent};">
            ${step < 1 ? target.toFixed(1) : Math.round(target)}°C
          </div>
          <input
            type="range"
            min=${min}
            max=${max}
            step=${step}
            .value=${String(clamped)}
            style="background:${track};--thumb-color:${accent};"
            @input=${this._onInput}
            @change=${this._onChange}
          />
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
                        ? `background:${m.bg};border-color:${m.bdr};color:${m.col};`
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
