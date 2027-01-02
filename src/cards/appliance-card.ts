import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  fireMoreInfo,
  HomeAssistant,
  parseRgb,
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
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";
import { defineCustomElement } from "../utils/entities";
import { formatFinishTime, formatTimeLeft, formatTimeRemainingEntity } from "../utils/time";
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from "../utils/editor";

export interface MatteApplianceCardConfig {
  type: string;
  name: string;
  icon?: string;
  running_entity?: string;
  progress_entity: string;
  time_left_entity?: string;
  show_finish_time?: boolean;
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

  private _ticker = new RelativeTimeTicker(this);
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
    this._ticker.sync(this._config?.secondary_info);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.clear();
    this._feedback.clear();
    this._ticker.clear();
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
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
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: var(--mm-radius-pill);
        transition:
          width var(--mm-dur-glow) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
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
        border-radius: var(--mm-radius-pill);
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
    this._ticker.sync(this._config.show_finish_time ? true : this._config.secondary_info);
  }

  getCardSize() {
    return 3;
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
        {
          name: "progress_entity",
          required: true,
          selector: { entity: { domain: "sensor" } },
        },
        {
          name: "running_entity",
          selector: { entity: { domain: "binary_sensor" } },
        },
        gridRow(
          { name: "name", required: true, selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ),
        expandableSection("Cycle Details & Pills", "mdi:washing-machine", [
          gridRow(
            { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } },
            },
          ),
          gridRow(
            {
              name: "idle_text_entity",
              selector: { entity: { domain: "sensor" } },
            },
            { name: "idle_prefix", selector: { text: {} } },
          ),
          { name: "pills", selector: { entity: { multiple: true } } },
          gridRow(
            { name: "always_show_bar", selector: { boolean: {} } },
            { name: "show_finish_time", selector: { boolean: {} } },
          ),
        ]),
        expandableSection("Appearance", "mdi:palette-outline", [
          gridRow(
            {
              name: "accent",
              selector: {
                select: {
                  options: ACCENT_OPTIONS,
                  mode: "dropdown",
                },
              },
            },
            { name: "auto_color", selector: { boolean: {} } },
          ),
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
        name: "Appliance Name",
        running_entity: "Running Sensor",
        progress_entity: "Progress Sensor",
        phase_entity: "Phase / Cycle Sensor",
        time_left_entity: "Remaining Time Sensor",
        show_finish_time: "Show Finish Time",
        idle_text_entity: "Idle Status Sensor",
        idle_prefix: "Idle Status Prefix",
        always_show_bar: "Always Show Progress Bar",
        pills: "Telemetry / Switch Pills",
      }),
      computeHelper: makeHelperComputer({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle.",
        show_finish_time: "Appends local estimated finish time (e.g. · ~18:42) next to remaining time while running.",
      }),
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
    const timeLeftEntity = this._config.time_left_entity
      ? this.hass.states[this._config.time_left_entity]
      : undefined;
    const minsText = formatTimeLeft(formatTimeRemainingEntity(timeLeftEntity));
    const finishTime =
      running && this._config.show_finish_time
        ? formatFinishTime(timeLeftEntity)
        : "";
    const timeText = minsText
      ? `${minsText}${finishTime ? ` · ~${finishTime}` : ""}`
      : finishTime
        ? `~${finishTime}`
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
        ? `${phase}${timeText ? ` · ${timeText}` : ""}`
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
              ? activeIconStyle(parseRgb(accent.hex, [96, 165, 250]), accent.hex)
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
                    ? html`<span style="color:${accentText};font-weight:500;text-transform:capitalize;"
                          >${phase}</span
                        >${timeText ? ` · ${timeText}` : ""}`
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
                        this.hass.callService("switch", "toggle", {}, { entity_id: id }),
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

defineCustomElement("matte-appliance-card", MatteApplianceCard);
