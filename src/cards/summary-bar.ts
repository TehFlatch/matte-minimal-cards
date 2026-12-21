import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import { accentTextColor, ActionConfig, HassEntity, HomeAssistant } from "../types";
import { ActionGestureController, executeAction, hasAction } from "../utils/actions";
import { resolveSensorSeverity, ThresholdStop } from "../utils/thresholds";
import { ServiceFeedbackController } from "../utils/feedback";

export interface MatteSummaryBarConfig {
  type: string;
  entities: string[];
  auto_color?: boolean;
  thresholds?: Record<string, ThresholdStop[]>;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export class MatteSummaryBar extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteSummaryBarConfig;
  private _gestures = new Map<string, ActionGestureController>();
  private _feedback = new ServiceFeedbackController(this);

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.forEach((g) => g.clear());
    this._gestures.clear();
    this._feedback.clear();
  }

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
        cursor: default;
        user-select: none;
        outline: none;
        border-right: 1px solid var(--mm-border);
        padding: 2px 6px;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .cell.interactive {
        cursor: pointer;
      }
      .cell.interactive:focus-visible {
        border-radius: 10px;
        box-shadow: inset 0 0 0 2px var(--mm-border);
      }
      .cell.interactive:active {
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
        letter-spacing: var(--mm-display-tracking);
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
    `,
  ];

  setConfig(config: MatteSummaryBarConfig) {
    this._config = {
      auto_color: true,
      ...config,
      entities: config.entities ?? [],
    };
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
        "sensor.ups_battery",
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
        { name: "auto_color", selector: { boolean: {} } },
        { name: "tap_action", selector: { ui_action: {} } },
        { name: "hold_action", selector: { ui_action: {} } },
        { name: "double_tap_action", selector: { ui_action: {} } },
      ],
      computeLabel: (s: { name: string }) => {
        const labels: Record<string, string> = {
          entities: "Summary Metrics (2–4 Sensors)",
          auto_color: "Auto Color",
          tap_action: "Tap Action",
          hold_action: "Hold Action",
          double_tap_action: "Double Tap Action",
        };
        return labels[s.name] ?? s.name;
      },
    };
  }

  private _getGesture(entityId: string): ActionGestureController {
    let g = this._gestures.get(entityId);
    if (!g) {
      g = new ActionGestureController({
        onTap: () => {
          if (!this.hass || !this._config) return;
          if (hasAction(this._config.tap_action)) {
            executeAction(
              this,
              this.hass,
              this._config.tap_action,
              entityId,
              "light",
              this._feedback.actionCallbacks,
            );
          } else if (this.hass.states[entityId]?.state === "unavailable") {
            executeAction(this, this.hass, { action: "more-info" }, entityId, "light");
          }
        },
        onHold: () => {
          if (!this.hass || !this._config || !hasAction(this._config.hold_action))
            return;
          executeAction(
            this,
            this.hass,
            this._config.hold_action,
            entityId,
            "light",
            this._feedback.actionCallbacks,
          );
        },
        onDoubleTap: () => {
          if (
            !this.hass ||
            !this._config ||
            !hasAction(this._config.double_tap_action)
          )
            return;
          executeAction(
            this,
            this.hass,
            this._config.double_tap_action,
            entityId,
            "light",
            this._feedback.actionCallbacks,
          );
        },
        hasTap: () =>
          hasAction(this._config?.tap_action) ||
          this.hass?.states[entityId]?.state === "unavailable",
        hasHold: () => hasAction(this._config?.hold_action),
        hasDoubleTap: () => hasAction(this._config?.double_tap_action),
      });
      this._gestures.set(entityId, g);
    }
    return g;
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
      val = isUnavailable
        ? "Unavailable"
        : `${Number.isNaN(num) ? e.state : num.toFixed(1)}${unit || "°C"}`;
    } else if (dc === "humidity") {
      top = html`<ha-icon icon="mdi:water"></ha-icon>`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}%`;
    } else if (dc === "carbon_dioxide" || e.entity_id.includes("co2")) {
      top = html`CO₂`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}`;
    } else if (dc === "battery" || e.entity_id.includes("charge_level")) {
      const clampedBatt = Number.isNaN(num) ? 0 : Math.min(100, Math.max(0, Math.round(num)));
      const battStep = Math.round(clampedBatt / 10) * 10;
      const defaultBattIcon = isUnavailable || Number.isNaN(num)
        ? "mdi:battery-outline"
        : battStep >= 100
          ? "mdi:battery"
          : battStep <= 0
            ? "mdi:battery-outline"
            : `mdi:battery-${battStep}`;
      top = html`<ha-icon .icon=${e.attributes.icon || defaultBattIcon}></ha-icon>`;
      val = isUnavailable ? "Unavailable" : `${Number.isNaN(num) ? e.state : Math.round(num)}%`;
    }

    const severity = !isUnavailable
      ? resolveSensorSeverity(
          e,
          this._config.thresholds?.[e.entity_id],
          this._config.auto_color !== false,
        )
      : null;
    const isAlert =
      severity?.level === "warning" || severity?.level === "critical";

    const interactive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;
    const g = this._getGesture(e.entity_id);
    const label = `${e.attributes.friendly_name || e.entity_id}: ${val}`;
    return html`
      <div
        class="cell ${interactive ? "interactive" : ""} ${isUnavailable ? "unavailable" : ""}"
        role=${interactive ? "button" : nothing}
        tabindex=${interactive ? "0" : nothing}
        aria-label=${label}
        title=${label}
        @pointerdown=${g.onPointerDown}
        @pointermove=${g.onPointerMove}
        @pointercancel=${g.onPointerCancel}
        @pointerup=${g.onPointerUp}
        @click=${g.onClick}
        @contextmenu=${g.onContextMenu}
        @keydown=${g.onKeyDown}
      >
        <div
          class="top"
          style=${severity ? `color:${accentTextColor(severity.hex)};` : ""}
        >
          ${top}
        </div>
        <div
          class="val"
          style=${severity && isAlert
            ? `color:${accentTextColor(severity.hex)};text-shadow:0 0 10px color-mix(in srgb, ${severity.hex} 35%, transparent);`
            : ""}
        >
          ${val}
        </div>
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
        class="bar ${allUnavailable ? "unavailable" : ""} ${this._feedback.stateClass}"
        style="position:relative;grid-template-columns: repeat(${items.length}, minmax(0, 1fr));"
      >
        ${this._feedback.renderConfirm()}
        ${items.map((e) => this._renderCell(e))}
      </div>
    `;
  }
}

if (!customElements.get("matte-summary-bar")) {
  customElements.define("matte-summary-bar", MatteSummaryBar);
}
