import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  ColorValue,
  HassEntity,
  HomeAssistant,
  rgba,
  rgbToHex,
} from "../types";
import { ActionGestureController, executeAction, hasAction } from "../utils/actions";
import { resolveColorRgb } from "../utils/thresholds";
import { ServiceFeedbackController } from "../utils/feedback";
import { defineCustomElement, resolveEntityIcon } from "../utils/entities";
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
} from "../utils/editor";

export interface AttentionRule {
  entity: string;
  below?: number;
  above?: number;
  state?: string;
  label?: string;
  icon?: string;
  color?: ColorValue;
}

export interface MatteAttentionCardConfig {
  type: string;
  title?: string;
  entities: string[];
  rules?: AttentionRule[];
  battery_threshold?: number;
  co2_threshold?: number;
  include_unavailable?: boolean;
  hide_when_empty?: boolean;
  columns?: 1 | 2;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface AttentionAlert {
  entityId: string;
  name: string;
  detail: string;
  icon: string;
  rgb: [number, number, number];
  priority: 0 | 1 | 2; // 0 = critical/red, 1 = warning/amber/custom, 2 = unavailable
  unavailable: boolean;
}

const RED_RGB: [number, number, number] = [248, 113, 113];
const AMBER_RGB: [number, number, number] = [245, 158, 11];
const GREEN_RGB: [number, number, number] = [52, 211, 153];

const RED_BINARY_CLASSES = new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery",
]);

const AMBER_BINARY_CLASSES = new Set([
  "door",
  "window",
  "garage_door",
  "opening",
]);

const BINARY_CLASS_META: Record<string, { detail: string; icon: string }> = {
  moisture: { detail: "Moisture detected", icon: "mdi:water-alert" },
  smoke: { detail: "Smoke detected", icon: "mdi:smoke-detector-alert" },
  gas: { detail: "Gas detected", icon: "mdi:gas-cylinder" },
  problem: { detail: "Problem", icon: "mdi:alert-circle" },
  safety: { detail: "Unsafe", icon: "mdi:shield-alert" },
  tamper: { detail: "Tampered", icon: "mdi:shield-alert-outline" },
  battery: { detail: "Low battery", icon: "mdi:battery-alert" },
  door: { detail: "Open", icon: "mdi:door-open" },
  window: { detail: "Open", icon: "mdi:window-open" },
  garage_door: { detail: "Open", icon: "mdi:garage-open" },
  opening: { detail: "Open", icon: "mdi:door-open" },
};

export class MatteAttentionCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteAttentionCardConfig;

  private _gestures = new Map<string, ActionGestureController>();
  private _feedback = new ServiceFeedbackController(this);

  static styles = [
    matteTokens,
    css`
      :host([hidden]) {
        display: none !important;
      }
      .card {
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.empty {
        padding: 12px 16px;
        border-radius: var(--mm-radius-card);
        flex-direction: row;
        align-items: center;
        gap: 12px;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .title {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .count-badge {
        min-width: 24px;
        height: 24px;
        padding: 0 8px;
        border-radius: var(--mm-radius-pill);
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        box-sizing: border-box;
        border: 1px solid transparent;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .grid {
        display: grid;
        gap: 8px;
        align-content: start;
      }
      .tile {
        min-width: 0;
        box-sizing: border-box;
        padding: 8px 12px;
        border-radius: var(--mm-radius-tile);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:focus-visible {
        box-shadow: var(--mm-focus-ring);
      }
      .tile.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.empty .icon-circle {
        width: 36px;
        height: 36px;
        --mdc-icon-size: 20px;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .detail {
        font-size: 12px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
        transition: color var(--mm-dur) var(--mm-ease);
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.forEach((g) => g.clear());
    this._gestures.clear();
    this._feedback.clear();
  }

  setConfig(config: MatteAttentionCardConfig) {
    this._config = {
      title: "Needs Attention",
      battery_threshold: 25,
      co2_threshold: 1000,
      include_unavailable: true,
      hide_when_empty: false,
      columns: 2,
      ...config,
      entities: Array.isArray(config.entities) ? config.entities : [],
      rules: Array.isArray(config.rules) ? config.rules : [],
    };
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 6 };
  }

  static getStubConfig(): MatteAttentionCardConfig {
    return {
      type: "custom:matte-attention-card",
      title: "Needs Attention",
      entities: [
        "lock.front_door",
        "binary_sensor.front_door_contact",
        "sensor.living_room_airq_co2",
      ],
      battery_threshold: 25,
      co2_threshold: 1000,
      include_unavailable: true,
      hide_when_empty: false,
      columns: 2,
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
        { name: "title", selector: { text: {} } },
        expandableSection("Thresholds & Filtering", "mdi:alert-outline", [
          gridRow(
            {
              name: "battery_threshold",
              selector: { number: { min: 1, max: 95, mode: "box" } },
            },
            {
              name: "co2_threshold",
              selector: { number: { min: 400, max: 5000, mode: "box" } },
            },
          ),
          gridRow(
            { name: "include_unavailable", selector: { boolean: {} } },
            { name: "hide_when_empty", selector: { boolean: {} } },
          ),
        ]),
        expandableSection("Appearance", "mdi:palette-outline", [
          {
            name: "columns",
            selector: {
              select: {
                options: [
                  { value: 1, label: "1 Column" },
                  { value: 2, label: "2 Columns" },
                ],
                mode: "dropdown",
              },
            },
          },
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns",
      }),
      computeHelper: makeHelperComputer({
        battery_threshold: "Flags battery sensors at or below this level.",
        co2_threshold: "Flags CO₂ sensors at or above this level.",
        hide_when_empty: "Collapses the card completely when there are no alerts.",
      }),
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
          if (!this.hass || !this._config) return;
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
          if (!this.hass || !this._config) return;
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

  private _matchCustomRule(
    entity: HassEntity,
    rules: AttentionRule[],
  ): AttentionAlert | null {
    const num = Number(entity.state);
    const isNum = entity.state !== "" && !Number.isNaN(num);
    const name = entity.attributes.friendly_name || entity.entity_id;
    const unit = entity.attributes.unit_of_measurement || "";

    for (const rule of rules) {
      const matchesBelow =
        rule.below !== undefined && isNum && num < rule.below;
      const matchesAbove =
        rule.above !== undefined && isNum && num > rule.above;
      const matchesState =
        rule.state !== undefined && entity.state === rule.state;

      if (matchesBelow || matchesAbove || matchesState) {
        const rgb = resolveColorRgb(rule.color, AMBER_RGB);
        const isCritical =
          rgb[0] === RED_RGB[0] &&
          rgb[1] === RED_RGB[1] &&
          rgb[2] === RED_RGB[2];
        const fallbackDetail = isNum
          ? `${entity.state}${unit ? ` ${unit}` : ""}`
          : entity.state;
        return {
          entityId: entity.entity_id,
          name,
          detail: rule.label || fallbackDetail,
          icon:
            rule.icon ||
            entity.attributes.icon ||
            "mdi:alert-circle-outline",
          rgb,
          priority: isCritical ? 0 : 1,
          unavailable: entity.state === "unavailable",
        };
      }
    }
    return null;
  }

  private _evaluateEntity(
    entity: HassEntity,
    rules: AttentionRule[],
    allowAutoDetect: boolean,
  ): AttentionAlert | null {
    const ruleMatch = this._matchCustomRule(entity, rules);
    if (ruleMatch) return ruleMatch;

    const name = entity.attributes.friendly_name || entity.entity_id;
    const includeUnavailable = this._config.include_unavailable !== false;

    if (entity.state === "unavailable") {
      if (!includeUnavailable) return null;
      return {
        entityId: entity.entity_id,
        name,
        detail: "Unavailable",
        icon: entity.attributes.icon || "mdi:alert-circle-outline",
        rgb: AMBER_RGB,
        priority: 2,
        unavailable: true,
      };
    }

    if (!allowAutoDetect) return null;

    const domain = entity.entity_id.split(".")[0];
    const dc = String(entity.attributes?.device_class || "").toLowerCase();
    const idLower = entity.entity_id.toLowerCase();
    const stateLower = entity.state.toLowerCase();

    if (
      domain === "lock" &&
      (stateLower === "unlocked" || stateLower === "jammed")
    ) {
      const isJammed = stateLower === "jammed";
      return {
        entityId: entity.entity_id,
        name,
        detail: isJammed ? "Jammed" : "Unlocked",
        icon: resolveEntityIcon(
          entity.entity_id,
          stateLower,
          entity.attributes.icon,
          isJammed ? "mdi:lock-alert" : "mdi:lock-open-variant",
        ),
        rgb: RED_RGB,
        priority: 0,
        unavailable: false,
      };
    }

    if (domain === "alarm_control_panel" && stateLower === "triggered") {
      return {
        entityId: entity.entity_id,
        name,
        detail: "Triggered",
        icon: entity.attributes.icon || "mdi:alarm-light",
        rgb: RED_RGB,
        priority: 0,
        unavailable: false,
      };
    }

    if (domain === "vacuum" && stateLower === "error") {
      return {
        entityId: entity.entity_id,
        name,
        detail: "Error",
        icon: entity.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: RED_RGB,
        priority: 0,
        unavailable: false,
      };
    }

    const isMonitoredBinary =
      domain === "binary_sensor" &&
      (RED_BINARY_CLASSES.has(dc) || AMBER_BINARY_CLASSES.has(dc));

    if (
      (domain === "cover" || isMonitoredBinary) &&
      (stateLower === "on" || stateLower === "open")
    ) {
      const isRed = domain === "binary_sensor" && RED_BINARY_CLASSES.has(dc);
      const meta = BINARY_CLASS_META[dc] ?? {
        detail: "Open",
        icon: domain === "cover" ? "mdi:blinds-open" : "mdi:alert-circle",
      };
      return {
        entityId: entity.entity_id,
        name,
        detail: meta.detail,
        icon: entity.attributes.icon || meta.icon,
        rgb: isRed ? RED_RGB : AMBER_RGB,
        priority: isRed ? 0 : 1,
        unavailable: false,
      };
    }

    if (domain !== "binary_sensor") {
      const num = Number(entity.state);
      const isNum = entity.state !== "" && !Number.isNaN(num);

      if (
        isNum &&
        (dc === "battery" ||
          idLower.includes("battery") ||
          idLower.includes("charge_level"))
      ) {
        const threshold = this._config.battery_threshold ?? 25;
        if (num <= threshold) {
          const isCritical = num <= 15;
          return {
            entityId: entity.entity_id,
            name,
            detail: `Low battery (${Math.round(num)}%)`,
            icon:
              entity.attributes.icon ||
              (isCritical ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: isCritical ? RED_RGB : AMBER_RGB,
            priority: isCritical ? 0 : 1,
            unavailable: false,
          };
        }
      }

      if (isNum && (dc === "carbon_dioxide" || idLower.includes("co2"))) {
        const threshold = this._config.co2_threshold ?? 1000;
        if (num >= threshold) {
          const isCritical = num >= 1400;
          return {
            entityId: entity.entity_id,
            name,
            detail: `CO₂ ${Math.round(num)} ppm`,
            icon: entity.attributes.icon || "mdi:molecule-co2",
            rgb: isCritical ? RED_RGB : AMBER_RGB,
            priority: isCritical ? 0 : 1,
            unavailable: false,
          };
        }
      }
    }

    return null;
  }

  private _collectAlerts(): AttentionAlert[] {
    const monitoredSet = new Set(this._config.entities || []);
    const rulesByEntity = new Map<string, AttentionRule[]>();

    for (const rule of this._config.rules || []) {
      if (!rule?.entity) continue;
      const list = rulesByEntity.get(rule.entity);
      if (list) list.push(rule);
      else rulesByEntity.set(rule.entity, [rule]);
    }

    const orderedIds: string[] = [];
    const seen = new Set<string>();
    for (const id of this._config.entities || []) {
      if (id && !seen.has(id)) {
        seen.add(id);
        orderedIds.push(id);
      }
    }
    for (const id of rulesByEntity.keys()) {
      if (!seen.has(id)) {
        seen.add(id);
        orderedIds.push(id);
      }
    }

    const alerts: AttentionAlert[] = [];
    for (const id of orderedIds) {
      const entity = this.hass.states[id];
      if (!entity) continue;
      const alert = this._evaluateEntity(
        entity,
        rulesByEntity.get(id) ?? [],
        monitoredSet.has(id),
      );
      if (alert) alerts.push(alert);
    }

    alerts.sort((a, b) => a.priority - b.priority);
    return alerts;
  }

  private _renderAlertTile(alert: AttentionAlert) {
    const g = this._getGesture(alert.entityId);
    const isInteractive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      alert.unavailable;
    const hex = rgbToHex(alert.rgb);
    const tileStyle = alert.unavailable
      ? `border-color:${rgba(alert.rgb, 0.28)};background:color-mix(in srgb, ${hex} 4%, var(--mm-bg-inner));`
      : `border-color:${rgba(alert.rgb, 0.4)};background:color-mix(in srgb, ${hex} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${rgba(alert.rgb, 0.14)};`;
    const iconStyle = activeIconStyle(alert.rgb, hex);

    return html`
      <div
        class="tile ${isInteractive ? "interactive" : ""} ${alert.unavailable ? "unavailable" : ""}"
        role=${isInteractive ? "button" : nothing}
        tabindex=${isInteractive ? "0" : nothing}
        style=${tileStyle}
        @pointerdown=${g.onPointerDown}
        @pointermove=${g.onPointerMove}
        @pointerup=${g.onPointerUp}
        @pointercancel=${g.onPointerCancel}
        @click=${g.onClick}
        @contextmenu=${g.onContextMenu}
        @keydown=${g.onKeyDown}
      >
        <div class="icon-circle" style=${iconStyle}>
          <ha-icon .icon=${alert.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${alert.name}>${alert.name}</div>
          <div
            class="detail"
            title=${alert.detail}
            style=${alert.unavailable ? "" : `color:${accentTextColor(hex)};`}
          >
            ${alert.detail}
          </div>
        </div>
      </div>
    `;
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const alerts = this._collectAlerts();
    const title = this._config.title || "Needs Attention";

    if (alerts.length === 0) {
      if (this._config.hide_when_empty) {
        this.toggleAttribute("hidden", true);
        return html``;
      }
      this.toggleAttribute("hidden", false);
      const green = ACCENTS.green;
      return html`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${green.bg};color:${green.hex};box-shadow:0 0 14px ${rgba(GREEN_RGB, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${title}</div>
            <div class="detail" style="color:${accentTextColor(green.hex)};">All clear</div>
          </div>
        </div>
      `;
    }

    this.toggleAttribute("hidden", false);

    const hasCritical = alerts.some((a) => a.priority === 0);
    const badgeRgb = hasCritical ? RED_RGB : AMBER_RGB;
    const badgeHex = rgbToHex(badgeRgb);
    const cols = Number(this._config.columns) === 1 ? 1 : 2;

    return html`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${title}>${title}</div>
          <div
            class="count-badge tabular"
            style="background:${rgba(badgeRgb, 0.18)};color:${accentTextColor(badgeHex)};border-color:${rgba(badgeRgb, 0.42)};box-shadow:0 0 12px ${rgba(badgeRgb, 0.22)};"
          >
            ${alerts.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));"
        >
          ${alerts.map((a) => this._renderAlertTile(a))}
        </div>
      </div>
    `;
  }
}

defineCustomElement("matte-attention-card", MatteAttentionCard);
