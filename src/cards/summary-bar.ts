import { LitElement, html, css } from "lit";
import { matteTokens } from "../styles/tokens";
import { fireMoreInfo, HassEntity, HomeAssistant } from "../types";

export interface MatteSummaryBarConfig {
  type: string;
  entities: string[];
}

export class MatteSummaryBar extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteSummaryBarConfig;

  static styles = [
    matteTokens,
    css`
      .bar {
        height: 100%;
        align-items: center;
        display: grid;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 14px 8px;
        box-sizing: border-box;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: pointer;
        border-right: 1px solid var(--mm-border);
        padding: 2px 6px;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .cell:active {
        transform: scale(0.97);
      }
      .cell:last-child {
        border-right: none;
      }
      .top {
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 500;
        height: 18px;
        display: flex;
        align-items: center;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .val {
        color: var(--mm-text);
        font-size: 16px;
        font-weight: 600;
        line-height: 1.2;
        transition: color var(--mm-dur) var(--mm-ease);
      }
    `,
  ];

  setConfig(config: MatteSummaryBarConfig) {
    this._config = { ...config, entities: config.entities ?? [] };
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 12 };
  }

  static getStubConfig(): MatteSummaryBarConfig {
    return {
      type: "custom:matte-summary-bar",
      entities: [
        "sensor.living_room_temperature",
        "sensor.living_room_humidity",
        "sensor.living_room_airq_co2",
        "sensor.ecoflow_river_3_plus_r631zeb4wgcg0654_charge_level",
      ],
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "entities",
          required: true,
          selector: { entity: { multiple: true } },
        },
      ],
      computeLabel: () => "Summary Metrics (2–4 Sensors)",
    };
  }

  private _renderCell(e: HassEntity) {
    const dc = e.attributes.device_class;
    const isUnavailable = e.state === "unavailable";
    const num = Number(e.state);
    const unit = e.attributes.unit_of_measurement || "";

    let top = html`<ha-icon
      .icon=${e.attributes.icon || "mdi:gauge"}
    ></ha-icon>`;
    let val = isUnavailable ? "Unavailable" : `${e.state}${unit}`;

    if (dc === "temperature") {
      top = html`<ha-icon icon="mdi:thermometer"></ha-icon>`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : num.toFixed(1)}°C`;
    } else if (dc === "humidity") {
      top = html`<ha-icon icon="mdi:water"></ha-icon>`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}%`;
    } else if (dc === "carbon_dioxide" || e.entity_id.includes("co2")) {
      top = html`CO₂`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}`;
    } else if (dc === "battery" || e.entity_id.includes("charge_level")) {
      top = html`UPS`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}%`;
    }

    return html`
      <div
        class="cell ${isUnavailable ? "unavailable" : ""}"
        @click=${() => fireMoreInfo(this, e.entity_id)}
      >
        <div class="top">${top}</div>
        <div class="val">${val}</div>
      </div>
    `;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const items = (this._config.entities || [])
      .map((id) => this.hass.states[id])
      .filter((e): e is HassEntity => Boolean(e));

    if (!items.length) return html``;
    const allUnavailable = items.every((e) => e.state === "unavailable");

    return html`
      <div
        class="bar ${allUnavailable ? "unavailable" : ""}"
        style="grid-template-columns: repeat(${items.length}, minmax(0, 1fr));"
      >
        ${items.map((e) => this._renderCell(e))}
      </div>
    `;
  }
}

if (!customElements.get("matte-summary-bar")) {
  customElements.define("matte-summary-bar", MatteSummaryBar);
}
