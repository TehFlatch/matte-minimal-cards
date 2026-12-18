import { LitElement, html, css } from "lit";
import { matteTokens } from "../styles/tokens";
import { ACCENTS, fireMoreInfo, HomeAssistant } from "../types";

export interface MatteControlTileConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: string;
}

export class MatteControlTile extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteControlTileConfig;

  static styles = [
    matteTokens,
    css`
      :host {
        height: 100%;
      }
      .tile {
        height: 100%;
        min-height: 56px;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 7px 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) ease;
      }
      .tile:active {
        transform: scale(0.98);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .name {
        font-size: 14px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
      }
      .state {
        font-size: 12px;
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.2;
        transition: color var(--mm-dur) ease;
      }
    `,
  ];

  setConfig(config: MatteControlTileConfig) {
    if (!config.entity) throw new Error("Entity is required");
    this._config = { accent: "amber", ...config };
  }

  getGridOptions() {
    return { columns: 6, rows: 1, min_columns: 6, min_rows: 1 };
  }

  static getStubConfig(): MatteControlTileConfig {
    return {
      type: "custom:matte-control-tile",
      entity: "light.main_living_room_light",
      name: "Main Light",
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: {} } },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        {
          name: "accent",
          selector: {
            select: {
              options: ["amber", "blue", "cyan", "green", "red"],
              mode: "dropdown",
            },
          },
        },
      ],
    };
  }

  private _handleTap() {
    const id = this._config.entity;
    const entity = this.hass?.states[id];
    if (!entity || entity.state === "unavailable") {
      fireMoreInfo(this, id);
      return;
    }
    const domain = id.split(".")[0];
    if (["light", "switch", "fan", "input_boolean"].includes(domain)) {
      this.hass.callService(domain, "toggle", { entity_id: id });
    } else if (domain === "scene" || domain === "script") {
      this.hass.callService(domain, "turn_on", { entity_id: id });
    } else {
      fireMoreInfo(this, id);
    }
  }

  private _handleContext(e: Event) {
    e.preventDefault();
    fireMoreInfo(this, this._config.entity);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return html``;

    const domain = this._config.entity.split(".")[0];
    const isUnavailable = entity.state === "unavailable";
    const isOn =
      !isUnavailable &&
      ["on", "playing", "unlocked", "open"].includes(entity.state);
    const accentKey =
      domain === "lock"
        ? entity.state === "locked"
          ? "green"
          : "red"
        : this._config.accent || "amber";
    const accent = ACCENTS[accentKey] || ACCENTS.amber;
    const active = isUnavailable ? false : domain === "lock" ? true : isOn;

    const unit = entity.attributes.unit_of_measurement || "";
    const stateLabel = isUnavailable
      ? "Unavailable"
      : domain === "scene"
        ? "Activate"
        : unit
          ? `${entity.state}${unit}`
          : entity.state;
    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;

    return html`
      <div
        class="tile ${isUnavailable ? "unavailable" : ""}"
        style=${isOn
          ? `border-color:${accent.border};background:color-mix(in srgb, ${accent.hex} 6%, var(--mm-bg));box-shadow:0 0 16px color-mix(in srgb, ${accent.hex} 18%, transparent);`
          : ""}
        @click=${this._handleTap}
        @contextmenu=${this._handleContext}
      >
        <div
          class="icon-circle"
          style=${active
            ? `background:${accent.bg};color:${accent.hex};${isOn ? `box-shadow:0 0 12px ${accent.bg};` : ""}`
            : ""}
        >
          <ha-icon
            .icon=${this._config.icon ||
            entity.attributes.icon ||
            "mdi:lightbulb"}
          ></ha-icon>
        </div>
        <div class="text">
          <div class="name">${name}</div>
          <div class="state" style=${isOn ? `color:${accent.hex};` : ""}>
            ${stateLabel}
          </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("matte-control-tile")) {
  customElements.define("matte-control-tile", MatteControlTile);
}
