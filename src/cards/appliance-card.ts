import { LitElement, html, css } from "lit";
import { matteTokens } from "../styles/tokens";
import { ACCENTS, fireMoreInfo, HomeAssistant } from "../types";

export interface MatteApplianceCardConfig {
  type: string;
  name: string;
  icon?: string;
  running_entity?: string;
  progress_entity: string;
  time_left_entity?: string;
  phase_entity?: string;
  idle_text_entity?: string;
  idle_prefix?: string;
  always_show_bar?: boolean;
  accent?: string;
  pills?: string[];
}

export class MatteApplianceCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteApplianceCardConfig;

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
        gap: 12px;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
      }
      .info {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
      }
      .pct {
        font-size: 22px;
        font-weight: 700;
      }
      .track {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        background: var(--mm-border);
        overflow: hidden;
      }
      .fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.4s ease;
      }
      .idle-note {
        font-size: 12px;
        color: var(--mm-muted);
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .pill {
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
      }
      .pill.on {
        border-color: rgba(96, 165, 250, 0.45);
        color: var(--mm-text);
      }
    `,
  ];

  setConfig(config: MatteApplianceCardConfig) {
    if (!config.progress_entity) throw new Error("Progress entity is required");
    this._config = { accent: "blue", ...config };
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 12 };
  }

  static getStubConfig(): MatteApplianceCardConfig {
    return {
      type: "custom:matte-appliance-card",
      name: "Samsung Dryer",
      icon: "mdi:tumble-dryer",
      running_entity: "binary_sensor.bathroom_samsung_dryer_running",
      progress_entity: "sensor.bathroom_samsung_dryer_progress_percent",
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "name", required: true, selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        {
          name: "running_entity",
          selector: { entity: { domain: "binary_sensor" } },
        },
        {
          name: "progress_entity",
          required: true,
          selector: { entity: { domain: "sensor" } },
        },
        { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
        {
          name: "time_left_entity",
          selector: { entity: { domain: "sensor" } },
        },
        {
          name: "idle_text_entity",
          selector: { entity: { domain: "sensor" } },
        },
        { name: "idle_prefix", selector: { text: {} } },
        { name: "always_show_bar", selector: { boolean: {} } },
        {
          name: "accent",
          selector: {
            select: {
              options: ["blue", "cyan", "green", "amber"],
              mode: "dropdown",
            },
          },
        },
        { name: "pills", selector: { entity: { multiple: true } } },
      ],
    };
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const running = this._config.running_entity
      ? this.hass.states[this._config.running_entity]?.state === "on"
      : Boolean(this._config.always_show_bar);
    const showBar = running || Boolean(this._config.always_show_bar);

    const pct = Math.min(
      100,
      Math.max(
        0,
        Math.round(
          Number(this.hass.states[this._config.progress_entity]?.state || 0),
        ),
      ),
    );
    const phase = this._config.phase_entity
      ? this.hass.states[this._config.phase_entity]?.state
      : "Running";
    const mins = this._config.time_left_entity
      ? this.hass.states[this._config.time_left_entity]?.state
      : undefined;
    const accent = ACCENTS[this._config.accent || "blue"] || ACCENTS.blue;

    const idleEntity = this._config.idle_text_entity
      ? this.hass.states[this._config.idle_text_entity]
      : undefined;
    const idleUnit = idleEntity?.attributes?.unit_of_measurement || "";

    return html`
      <div class="card">
        <div
          class="top"
          @click=${() => fireMoreInfo(this, this._config.progress_entity)}
        >
          <div
            class="icon-circle"
            style=${showBar
              ? `background:${accent.bg};color:${accent.hex};`
              : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name">${this._config.name}</div>
            <div class="sub">
              ${running
                ? html`<span style="color:${accent.hex};font-weight:500;"
                      >${phase}</span
                    >${mins ? ` · ${mins} min left` : ""}`
                : "Idle · Off"}
            </div>
          </div>
          ${showBar
            ? html`<div class="pct" style="color:${accent.hex};">${pct}%</div>`
            : ""}
        </div>

        ${showBar
          ? html`
              <div class="track">
                <div
                  class="fill"
                  style="width:${pct}%;background:${accent.hex};box-shadow:0 0 12px ${accent.bg};"
                ></div>
              </div>
            `
          : idleEntity
            ? html`<div class="idle-note">
                ${this._config.idle_prefix || ""}${idleEntity.state} ${idleUnit}
              </div>`
            : ""}
        ${this._config.pills?.length
          ? html`
              <div class="pills">
                ${this._config.pills.map((id) => {
                  const e = this.hass.states[id];
                  if (!e) return "";
                  const isSwitch = id.startsWith("switch.");
                  const on = e.state === "on";
                  const clean = (e.attributes.friendly_name || id).replace(
                    /^Samsung (Dryer|Washer)\s+/i,
                    "",
                  );
                  return html`
                    <div
                      class="pill ${on ? "on" : ""}"
                      @click=${() =>
                        isSwitch
                          ? this.hass.callService("switch", "toggle", {
                              entity_id: id,
                            })
                          : fireMoreInfo(this, id)}
                    >
                      ${isSwitch ? `${clean}: ${on ? "On" : "Off"}` : clean}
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

if (!customElements.get("matte-appliance-card")) {
  customElements.define("matte-appliance-card", MatteApplianceCard);
}
