import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  fireMoreInfo,
  HomeAssistant,
  SecondaryInfoMode,
} from "../types";
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from "../utils/actions";
import { resolveSensorSeverity, ThresholdStop } from "../utils/thresholds";
import {
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";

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
  auto_color?: boolean;
  thresholds?: ThresholdStop[];
  pills?: string[];
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export class MatteApplianceCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteApplianceCardConfig;

  private _ticker: number | null = null;
  private _feedback = new ServiceFeedbackController(this);

  private _isEntityUnavailable(): boolean {
    const prog = this.hass?.states?.[this._config?.progress_entity ?? ""];
    const run = this._config?.running_entity
      ? this.hass?.states?.[this._config.running_entity]
      : undefined;
    return !prog || prog.state === "unavailable" || (run ? run.state === "unavailable" : false);
  }

  private _gestures = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: "more-info" }, this._config.progress_entity, "light");
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.progress_entity,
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
        this._config.progress_entity,
        "light",
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  connectedCallback() {
    super.connectedCallback();
    this._syncSecondaryTicker();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.clear();
    this._feedback.clear();
    if (this._ticker !== null) {
      window.clearInterval(this._ticker);
      this._ticker = null;
    }
  }

  private _syncSecondaryTicker() {
    const mode = this._config?.secondary_info;
    const needsTick = mode === "last-changed" || mode === "last-updated";
    if (needsTick && this.isConnected) {
      if (this._ticker === null) {
        this._ticker = window.setInterval(() => this.requestUpdate(), 30000);
      }
    } else if (this._ticker !== null) {
      window.clearInterval(this._ticker);
      this._ticker = null;
    }
  }

  static styles = [
    matteTokens,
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
        gap: 12px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .top {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .top.interactive {
        cursor: pointer;
      }
      .top.interactive:focus-visible {
        border-radius: 12px;
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .top.interactive:active .icon-circle {
        transform: scale(0.94);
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
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .info {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .pct {
        font-size: 22px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .track {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: 999px;
        transition:
          width 0.45s var(--mm-ease),
          background var(--mm-dur) ease,
          box-shadow var(--mm-dur-glow) ease;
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
        min-height: 32px;
        display: inline-flex;
        align-items: center;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill:active {
        transform: scale(0.96);
      }
      .pill.on {
        border-color: rgba(96, 165, 250, 0.45);
        color: var(--mm-text);
        box-shadow: 0 0 12px rgba(96, 165, 250, 0.25);
      }
    `,
  ];

  setConfig(config: MatteApplianceCardConfig) {
    if (!config.progress_entity) throw new Error("Progress entity is required");
    this._config = { accent: "blue", auto_color: false, ...config };
    this._syncSecondaryTicker();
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
              options: ["blue", "cyan", "green", "amber", "red"],
              mode: "dropdown",
            },
          },
        },
        { name: "auto_color", selector: { boolean: {} } },
        { name: "pills", selector: { entity: { multiple: true } } },
        {
          name: "secondary_info",
          selector: {
            select: {
              options: [
                { value: "state", label: "State" },
                { value: "last-changed", label: "Last Changed" },
                { value: "last-updated", label: "Last Updated" },
                { value: "none", label: "None" },
              ],
              mode: "dropdown",
            },
          },
        },
        { name: "tap_action", selector: { ui_action: {} } },
        { name: "hold_action", selector: { ui_action: {} } },
        { name: "double_tap_action", selector: { ui_action: {} } },
      ],
      computeLabel: (s: { name: string }) => {
        const labels: Record<string, string> = {
          name: "Appliance Name",
          icon: "Icon",
          running_entity: "Running Binary Sensor",
          progress_entity: "Progress Sensor (0–100%)",
          phase_entity: "Phase / Cycle Sensor",
          time_left_entity: "Remaining Time Sensor",
          idle_text_entity: "Idle Status Sensor",
          idle_prefix: "Idle Status Prefix",
          always_show_bar: "Always Show Progress Bar",
          accent: "Accent Color",
          auto_color: "Auto Color by Thresholds",
          pills: "Telemetry / Switch Pills",
          secondary_info: "Secondary Info",
          tap_action: "Tap Action",
          hold_action: "Hold Action",
          double_tap_action: "Double Tap Action",
        };
        return labels[s.name] ?? s.name;
      },
    };
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const progressEntity = this.hass.states[this._config.progress_entity];
    if (!progressEntity) return renderMissingEntity(this._config.progress_entity);
    const runningEntity = this._config.running_entity
      ? this.hass.states[this._config.running_entity]
      : undefined;
    const isUnavailable =
      !progressEntity ||
      progressEntity.state === "unavailable" ||
      (runningEntity ? runningEntity.state === "unavailable" : false);

    const running =
      !isUnavailable &&
      (this._config.running_entity
        ? runningEntity?.state === "on"
        : Boolean(this._config.always_show_bar));
    const showBar =
      !isUnavailable && (running || Boolean(this._config.always_show_bar));

    const isValidState = (v: string | undefined): v is string => {
      if (!v) return false;
      const t = v.trim().toLowerCase();
      return t !== "" && t !== "unavailable" && t !== "unknown";
    };

    const rawPct = Number(progressEntity?.state);
    const pct = Number.isNaN(rawPct)
      ? 0
      : Math.min(100, Math.max(0, Math.round(rawPct)));
    const rawPhase = this._config.phase_entity
      ? this.hass.states[this._config.phase_entity]?.state
      : undefined;
    const phase = isValidState(rawPhase) ? rawPhase : "Running";
    const rawMins = this._config.time_left_entity
      ? this.hass.states[this._config.time_left_entity]?.state
      : undefined;
    const minsNum = rawMins !== undefined ? Number(rawMins) : NaN;
    const minsText = isValidState(rawMins)
      ? Number.isNaN(minsNum)
        ? rawMins
        : minsNum > 0
          ? `${minsNum} min left`
          : ""
      : "";
    const baseAccent = ACCENTS[this._config.accent || "blue"] || ACCENTS.blue;
    const severity = !isUnavailable
      ? resolveSensorSeverity(
          progressEntity,
          this._config.thresholds,
          Boolean(this._config.auto_color),
        )
      : null;
    const accent = severity
      ? { hex: severity.hex, bg: severity.bg, border: severity.border }
      : baseAccent;

    const idleEntity = this._config.idle_text_entity
      ? this.hass.states[this._config.idle_text_entity]
      : undefined;
    const hasValidIdle = Boolean(idleEntity && isValidState(idleEntity.state));
    const idleUnit = idleEntity?.attributes?.unit_of_measurement || "";

    const stateFallback = isUnavailable
      ? "Unavailable"
      : running
        ? `${phase}${minsText ? ` · ${minsText}` : ""}`
        : "Idle · Off";
    const mode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(
      progressEntity,
      mode,
      stateFallback,
    );
    const useDefaultRunningHtml =
      (!mode || mode === "state") && !isUnavailable && running;
    const isInteractive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    const accentText = accentTextColor(accent.hex);

    return html`
      <div class="card ${isUnavailable ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${isInteractive ? "interactive" : ""}"
          role=${isInteractive ? "button" : nothing}
          tabindex=${isInteractive ? "0" : nothing}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div
            class="icon-circle"
            style=${showBar
              ? `background:${accent.bg};color:${accent.hex};box-shadow:0 0 14px ${accent.bg};`
              : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${secondaryText
              ? html`<div class="sub">
                  ${useDefaultRunningHtml
                    ? html`<span style="color:${accentText};font-weight:500;"
                          >${phase}</span
                        >${minsText ? ` · ${minsText}` : ""}`
                    : secondaryText}
                </div>`
              : ""}
          </div>
          ${showBar
            ? html`<div class="pct" style="color:${accentText};">${pct}%</div>`
            : ""}
        </div>

        ${showBar
          ? html`
              <div class="track">
                <div
                  class="fill"
                  style="width:${pct}%;background:${accent.hex};box-shadow:0 0 12px color-mix(in srgb, ${accent.hex} 65%, transparent), 0 0 22px ${accent.bg};"
                ></div>
              </div>
            `
          : !isUnavailable && hasValidIdle && idleEntity
            ? html`<div class="idle-note">
                ${this._config.idle_prefix || ""}${idleEntity.state}${idleUnit ? ` ${idleUnit}` : ""}
              </div>`
            : ""}
        ${this._config.pills?.length
          ? html`
              <div class="pills">
                ${this._config.pills.map((id) => {
                  const e = this.hass.states[id];
                  if (!e) return "";
                  const pillUnavailable = e.state === "unavailable";
                  const isSwitch = id.startsWith("switch.");
                  const on = !pillUnavailable && e.state === "on";
                  const clean = (e.attributes.friendly_name || id).replace(
                    /^Samsung (Dryer|Washer)\s+/i,
                    "",
                  );
                  const onPillActivate = () => {
                    fireHaptic(this, "light");
                    if (!pillUnavailable && isSwitch) {
                      this._feedback.run(() =>
                        this.hass.callService("switch", "toggle", {
                          entity_id: id,
                        }),
                      );
                    } else {
                      fireMoreInfo(this, id);
                    }
                  };
                  return html`
                    <div
                      class="pill ${on ? "on" : ""} ${pillUnavailable ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${isSwitch ? (on ? "true" : "false") : nothing}
                      @click=${onPillActivate}
                      @keydown=${(ev: KeyboardEvent) => {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          onPillActivate();
                        }
                      }}
                    >
                      ${isSwitch
                        ? `${clean}: ${pillUnavailable ? "Unavailable" : on ? "On" : "Off"}`
                        : clean}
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
