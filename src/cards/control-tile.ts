import { LitElement, html, svg, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  ACCENTS,
  ActionConfig,
  HomeAssistant,
  SecondaryInfoMode,
} from "../types";
import {
  ActionGestureController,
  executeAction,
  formatSecondaryInfo,
  hasAction,
} from "../utils/actions";
import {
  buildSmoothSvgPath,
  resolveSensorSeverity,
  ThresholdStop,
} from "../utils/thresholds";
import {
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";

export interface MatteControlTileConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: string;
  auto_color?: boolean;
  thresholds?: ThresholdStop[];
  show_sparkline?: boolean;
  sparkline_hours?: number;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const TOGGLEABLE_DOMAINS = new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "lock",
  "cover",
  "scene",
  "script",
  "button",
  "input_button",
  "media_player",
  "climate",
  "water_heater",
  "vacuum",
]);

export class MatteControlTile extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _sparkPoints: { state: true },
    _sparkLoading: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteControlTileConfig;
  declare private _sparkPoints: number[];
  declare private _sparkLoading: boolean;

  private _relativeTimer: number | null = null;
  private _lastSparkFetch = 0;
  private _feedback = new ServiceFeedbackController(this);

  constructor() {
    super();
    this._sparkPoints = [];
    this._sparkLoading = false;
  }

  private _isEntityUnavailable(): boolean {
    const state = this.hass?.states?.[this._config?.entity ?? ""]?.state;
    return state === "unavailable" || state === "unknown";
  }

  private _effectiveTapAction(): ActionConfig | undefined {
    if (!this._config) return undefined;
    if (this._config.tap_action !== undefined) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const domain = this._config.entity.split(".")[0];
    if (!TOGGLEABLE_DOMAINS.has(domain)) return undefined;
    return { action: "toggle" };
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      const tap = this._effectiveTapAction();
      if (!this.hass || !this._config || !hasAction(tap)) return;
      const id = this._config.entity;
      const domain = id.split(".")[0];
      const haptic = domain === "lock" ? "medium" : "light";
      executeAction(this, this.hass, tap, id, haptic, this._feedback.actionCallbacks);
    },
    onHold: () => {
      if (!this.hass || !this._config || !hasAction(this._config.hold_action))
        return;
      const id = this._config.entity;
      const domain = id.split(".")[0];
      const haptic = domain === "lock" ? "medium" : "light";
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        id,
        haptic,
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
      const id = this._config.entity;
      const domain = id.split(".")[0];
      const haptic = domain === "lock" ? "medium" : "light";
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        id,
        haptic,
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._effectiveTapAction()),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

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
        cursor: default;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) ease;
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:active {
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
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) ease;
      }
      .spark-skeleton {
        width: 64px;
        height: 18px;
        flex-shrink: 0;
        border-radius: 6px;
      }
      .sparkline {
        width: 64px;
        height: 24px;
        flex-shrink: 0;
        pointer-events: none;
        overflow: visible;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._syncRelativeTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  private _syncRelativeTimer() {
    const mode = this._config?.secondary_info;
    const needsTicker = mode === "last-changed" || mode === "last-updated";
    if (needsTicker && this.isConnected) {
      if (this._relativeTimer === null) {
        this._relativeTimer = window.setInterval(
          () => this.requestUpdate(),
          30_000,
        );
      }
    } else if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  setConfig(config: MatteControlTileConfig) {
    if (!config.entity) throw new Error("Entity is required");
    this._config = {
      accent: "amber",
      secondary_info: "state",
      auto_color: true,
      show_sparkline: false,
      sparkline_hours: 12,
      ...config,
    };
    this._lastSparkFetch = 0;
    this._sparkPoints = [];
    this._syncRelativeTimer();
  }

  updated() {
    if (!this.hass || !this._config || !this._config.show_sparkline) return;
    const entity = this.hass.states[this._config.entity];
    const isUnavailable =
      !entity || entity.state === "unavailable" || entity.state === "unknown";
    if (!isUnavailable && Date.now() - this._lastSparkFetch > 300_000) {
      this._fetchSparkline();
    }
  }

  private async _fetchSparkline() {
    this._lastSparkFetch = Date.now();
    this._sparkLoading = this._sparkPoints.length === 0;
    const hours = this._config.sparkline_hours || 12;
    const end = new Date();
    const start = new Date(end.getTime() - hours * 3600 * 1000);
    const id = this._config.entity;

    try {
      const res = await this.hass.callWS<
        Record<string, Array<{ s?: string; state?: string }>>
      >({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [id],
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const raw = res?.[id];
      if (!raw) {
        this._sparkPoints = [];
        return;
      }
      const nums = raw
        .map((p) => Number(p.s ?? p.state))
        .filter((n) => !Number.isNaN(n));
      if (nums.length <= 24) {
        this._sparkPoints = nums;
      } else {
        const step = nums.length / 24;
        this._sparkPoints = Array.from(
          { length: 24 },
          (_, i) => nums[Math.floor(i * step)],
        );
      }
    } catch {
      // Keep previous points if WS call fails transiently
    } finally {
      this._sparkLoading = false;
    }
  }

  getGridOptions() {
    return { columns: 6, rows: 1, min_columns: 6, min_rows: 1 };
  }

  static getStubConfig(): MatteControlTileConfig {
    return {
      type: "custom:matte-control-tile",
      entity: "light.main_living_room_light",
      name: "Main Light",
      secondary_info: "state",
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
        { name: "auto_color", selector: { boolean: {} } },
        { name: "show_sparkline", selector: { boolean: {} } },
        {
          name: "sparkline_hours",
          selector: { number: { min: 1, max: 72, mode: "box" } },
        },
        {
          name: "secondary_info",
          selector: {
            select: {
              options: ["state", "last-changed", "last-updated", "none"],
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
          entity: "Entity",
          name: "Name",
          icon: "Icon",
          accent: "Accent Color",
          auto_color: "Auto Color",
          show_sparkline: "Show Sparkline",
          sparkline_hours: "Sparkline Hours",
          secondary_info: "Secondary Info",
          tap_action: "Tap Action",
          hold_action: "Hold Action",
          double_tap_action: "Double Tap Action",
        };
        return map[s.name] ?? s.name;
      },
    };
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const domain = this._config.entity.split(".")[0];
    const isUnavailable =
      entity.state === "unavailable" || entity.state === "unknown";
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
    const severity =
      domain === "sensor" && !isUnavailable
        ? resolveSensorSeverity(
            entity,
            this._config.thresholds,
            this._config.auto_color !== false,
          )
        : null;
    const isAlert =
      severity?.level === "warning" || severity?.level === "critical";

    const tileStyle = isOn
      ? `border-color:${accent.border};background:color-mix(in srgb, ${accent.hex} 6%, var(--mm-bg));box-shadow:0 0 16px color-mix(in srgb, ${accent.hex} 18%, transparent);`
      : severity && isAlert
        ? `border-color:${severity.border};background:color-mix(in srgb, ${severity.hex} 6%, var(--mm-bg));box-shadow:0 0 16px color-mix(in srgb, ${severity.hex} 18%, transparent);`
        : "";
    const iconStyle = severity
      ? `background:${severity.bg};color:${severity.hex};${isAlert ? `box-shadow:0 0 12px ${severity.bg};` : ""}`
      : active
        ? `background:${accent.bg};color:${accent.hex};${isOn ? `box-shadow:0 0 12px ${accent.bg};` : ""}`
        : "";

    const sparkPath =
      this._config.show_sparkline &&
      !isUnavailable &&
      this._sparkPoints?.length >= 2
        ? buildSmoothSvgPath(this._sparkPoints, 64, 24, 3)
        : "";
    const sparkColor = severity ? severity.hex : accent.hex;

    const unit = entity.attributes.unit_of_measurement || "";
    const stateLabel = isUnavailable
      ? "Unavailable"
      : domain === "scene"
        ? "Activate"
        : unit
          ? `${entity.state}${unit}`
          : entity.state;
    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isRelativeSec =
      secMode === "last-changed" || secMode === "last-updated";
    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;

    const interactive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    return html`
      <div
        class="tile ${interactive ? "interactive" : ""} ${isUnavailable ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${interactive ? "button" : nothing}
        tabindex=${interactive ? "0" : nothing}
        aria-label=${`${name}: ${secondaryText || stateLabel}`}
        style=${tileStyle}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        <div class="icon-circle" style=${iconStyle}>
          <ha-icon
            .icon=${this._config.icon ||
            entity.attributes.icon ||
            "mdi:lightbulb"}
          ></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${name}>${name}</div>
          ${secondaryText
            ? html`<div
                class="state"
                title=${secondaryText}
                style=${`${isOn ? `color:${accent.hex};` : ""}${isRelativeSec ? "text-transform:none;" : ""}`}
              >
                ${secondaryText}
              </div>`
            : ""}
        </div>
        ${sparkPath
          ? html`<svg
              class="sparkline"
              viewBox="0 0 64 24"
              style=${`filter:drop-shadow(0 0 4px color-mix(in srgb, ${sparkColor} 55%, transparent));`}
            >
              ${svg`<path
                d=${sparkPath}
                fill="none"
                stroke=${sparkColor}
                stroke-width="1.8"
                stroke-linecap="round"
              ></path>`}
            </svg>`
          : this._config.show_sparkline && this._sparkLoading && !isUnavailable
            ? html`<div class="spark-skeleton mm-shimmer" aria-hidden="true"></div>`
            : ""}
      </div>
    `;
  }
}

if (!customElements.get("matte-control-tile")) {
  customElements.define("matte-control-tile", MatteControlTile);
}
