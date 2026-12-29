import { LitElement, html, svg, css, nothing, type PropertyValues } from "lit";
import { matteTokens } from "../styles/tokens";
import { scheduleDialogStyles } from "../styles/shared";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeCardStyle,
  activeIconStyle,
  HassEntity,
  HomeAssistant,
  parseRgb,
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
  OptimisticToggleController,
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";
import {
  getAutoScheduleIds,
  getDomainScheduleConfig,
  isSchedulableDomain,
  ScheduleTimerController,
} from "../utils/schedule";
import {
  defineCustomElement,
  getLockAccentKey,
  isEntityUnavailable,
  resolveEntityIcon,
  shouldUpdateForHass,
} from "../utils/entities";
import { SparklineController } from "../utils/history";
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from "../utils/editor";

export type SparklineLayout = "background" | "bottom" | "right";

export interface MatteControlTileConfig {
  type: string;
  entity: string;
  fallback_entity?: string;
  name?: string;
  icon?: string;
  accent?: string;
  auto_color?: boolean;
  thresholds?: ThresholdStop[];
  show_schedule?: boolean;
  schedule_notify_service?: string;
  show_sparkline?: boolean;
  sparkline_layout?: SparklineLayout;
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

const BINARY_OPTIMISTIC_DOMAINS = new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "lock",
  "cover",
  "media_player",
  "climate",
  "water_heater",
  "vacuum",
]);

export class MatteControlTile extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteControlTileConfig;

  private _ticker = new RelativeTimeTicker(this);
  private _sparkline = new SparklineController(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _optimistic = new OptimisticToggleController(this);

  private _resolveActiveTarget(): {
    entityId: string;
    entity: HassEntity | undefined;
    mainEntity: HassEntity | undefined;
  } {
    const mainId = this._config?.entity ?? "";
    const mainEntity = this.hass?.states?.[mainId];
    if (!isEntityUnavailable(mainEntity)) {
      return { entityId: mainId, entity: mainEntity, mainEntity };
    }
    const fallbackId = this._config?.fallback_entity?.trim();
    if (fallbackId) {
      const fallbackEntity = this.hass?.states?.[fallbackId];
      if (!isEntityUnavailable(fallbackEntity)) {
        return { entityId: fallbackId, entity: fallbackEntity, mainEntity };
      }
    }
    return { entityId: mainId, entity: mainEntity, mainEntity };
  }

  private _isEntityUnavailable(): boolean {
    return isEntityUnavailable(this._resolveActiveTarget().entity);
  }

  private _effectiveTapAction(): ActionConfig | undefined {
    if (!this._config) return undefined;
    if (this._config.tap_action !== undefined) return this._config.tap_action;
    const { entityId, entity } = this._resolveActiveTarget();
    if (isEntityUnavailable(entity)) return { action: "more-info" };
    const domain = entityId.split(".")[0];
    if (!TOGGLEABLE_DOMAINS.has(domain)) return undefined;
    return { action: "toggle" };
  }

  private _executeTileAction(actionConfig: ActionConfig | undefined) {
    if (!this.hass || !this._config || !hasAction(actionConfig)) return;
    const { entityId: id, entity } = this._resolveActiveTarget();
    const domain = id.split(".")[0];
    const haptic = domain === "lock" ? "medium" : "light";
    const targetId = actionConfig?.entity || id;
    const canOptimistic =
      actionConfig?.action === "toggle" &&
      targetId === id &&
      !isEntityUnavailable(entity) &&
      BINARY_OPTIMISTIC_DOMAINS.has(domain);

    if (!canOptimistic) {
      executeAction(this, this.hass, actionConfig, id, haptic, this._feedback.actionCallbacks);
      return;
    }

    const rawIsOn =
      Boolean(entity) && ["on", "playing", "unlocked", "open"].includes(entity!.state);
    const nextIsOn = !(this._optimistic.value ?? rawIsOn);
    const callbacks = {
      onConfirm: (text: string, run: () => void) => {
        this._feedback.requestConfirm(text, () => {
          this._optimistic.set(nextIsOn, entity);
          run();
        });
      },
      onServiceResult: (res: Promise<any> | void) => {
        if (res && typeof (res as Promise<any>).catch === "function") {
          (res as Promise<any>).catch(() => {
            this._optimistic.rollback();
          });
        }
        this._feedback.track(res);
      },
      onError: () => {
        this._optimistic.rollback();
        this._feedback.triggerError();
      },
    };

    if (!actionConfig?.confirmation) {
      this._optimistic.set(nextIsOn, entity);
    }
    executeAction(this, this.hass, actionConfig, id, haptic, callbacks);
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      this._executeTileAction(this._effectiveTapAction());
    },
    onHold: () => {
      this._executeTileAction(this._config?.hold_action);
    },
    onDoubleTap: () => {
      this._executeTileAction(this._config?.double_tap_action);
    },
    hasTap: () => hasAction(this._effectiveTapAction()),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  static styles = [
    matteTokens,
    scheduleDialogStyles,
    css`
      :host {
        height: 100%;
        container-type: inline-size;
      }
      .tile {
        position: relative;
        overflow: hidden;
        height: 100%;
        min-height: 56px;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .tile.spark-bottom {
        flex-direction: column;
        align-items: stretch;
        justify-content: space-between;
        padding: 0;
        gap: 0;
        min-height: 112px;
      }
      .tile-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px 4px;
        min-width: 0;
        position: relative;
        z-index: 1;
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        position: relative;
        z-index: 1;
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
          border-color var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .text {
        position: relative;
        z-index: 1;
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
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .spark-bg {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 65%;
        pointer-events: none;
        z-index: 0;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.22) 22%,
          rgba(0, 0, 0, 0.72) 55%,
          rgba(0, 0, 0, 0.95) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.22) 22%,
          rgba(0, 0, 0, 0.72) 55%,
          rgba(0, 0, 0, 0.95) 100%
        );
      }
      .spark-bg svg,
      .spark-bottom-wrap svg,
      .spark-inline svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .spark-bg-skeleton {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        opacity: 0.5;
        pointer-events: none;
        z-index: 0;
      }
      .spark-bottom-wrap {
        width: 100%;
        height: 42px;
        flex-shrink: 0;
        pointer-events: none;
        display: block;
      }
      .spark-bottom-skeleton {
        height: 28px;
        margin: 4px 16px 10px;
        border-radius: 8px;
      }
      .spark-inline {
        width: 88px;
        height: 28px;
        flex-shrink: 0;
        pointer-events: none;
        position: relative;
        z-index: 1;
      }
      .spark-inline-skeleton {
        width: 88px;
        height: 18px;
        flex-shrink: 0;
        border-radius: 6px;
        position: relative;
        z-index: 1;
      }
      @container (max-width: 240px) {
        .tile.spark-right .spark-inline {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: auto;
          height: 65%;
          z-index: 0;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.22) 22%,
            rgba(0, 0, 0, 0.72) 55%,
            rgba(0, 0, 0, 0.95) 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.22) 22%,
            rgba(0, 0, 0, 0.72) 55%,
            rgba(0, 0, 0, 0.95) 100%
          );
        }
        .tile.spark-right .spark-inline .spark-line {
          stroke-opacity: 0.48;
          filter: none !important;
        }
        .tile.spark-right .spark-inline .spark-area {
          opacity: 0.75;
        }
        .tile.spark-right .spark-inline-skeleton {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: auto;
          height: 3px;
          border-radius: 0;
          opacity: 0.5;
          z-index: 0;
        }
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._ticker.sync(this._config?.secondary_info);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
    this._schedule.clear();
    this._optimistic.clear();
    this._ticker.clear();
  }

  setConfig(config: MatteControlTileConfig) {
    if (!config.entity) throw new Error("Entity is required");
    this._config = {
      accent: "amber",
      secondary_info: "state",
      auto_color: true,
      show_sparkline: false,
      sparkline_layout: "background",
      sparkline_hours: 12,
      ...config,
    };
    this._sparkline.reset();
    this._ticker.sync(this._config.secondary_info);
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has("hass") && this._config?.entity) {
      this._optimistic.reconcile(this._resolveActiveTarget().entity);
    }
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    const fallbackId = this._config?.fallback_entity?.trim() || undefined;
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      fallbackId,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
      fallbackId ? getAutoScheduleIds(fallbackId).timerEntityId : undefined,
    ]);
  }

  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    const { entityId } = this._resolveActiveTarget();
    this._schedule.syncHaTimer(this.hass, entityId);
    if (!this.hass || !this._config || !this._config.show_sparkline) return;
    void this._sparkline.maybeFetch(
      this.hass,
      entityId,
      this._config.sparkline_hours || 12,
    );
  }

  public getCardSize(): number {
    return this._config?.show_sparkline && this._config?.sparkline_layout === "bottom"
      ? 2
      : 1;
  }

  getGridOptions() {
    if (this._config?.show_sparkline && this._config?.sparkline_layout === "bottom") {
      return { columns: 6, rows: 2, min_columns: 6, min_rows: 2 };
    }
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
        { name: "fallback_entity", selector: { entity: {} } },
        gridRow(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ),
        expandableSection("Sparkline", "mdi:chart-line", [
          { name: "show_sparkline", selector: { boolean: {} } },
          gridRow(
            {
              name: "sparkline_layout",
              selector: {
                select: {
                  options: [
                    { value: "background", label: "Background (1 Row)" },
                    { value: "bottom", label: "Bottom (2 Rows)" },
                    { value: "right", label: "Right (Inline on Wide Tiles)" },
                  ],
                  mode: "dropdown",
                },
              },
            },
            {
              name: "sparkline_hours",
              selector: { number: { min: 1, max: 72, mode: "box" } },
            },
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
          gridRow(
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: SECONDARY_INFO_OPTIONS,
                  mode: "dropdown",
                },
              },
            },
            { name: "show_schedule", selector: { boolean: {} } },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        fallback_entity: "Fallback Entity",
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button",
      }),
      computeHelper: makeHelperComputer({
        fallback_entity: "Optional entity used when the main entity is unavailable or unknown.",
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours).",
      }),
    };
  }

  private _renderSparkSvg(
    sparkPath: string,
    sparkColor: string,
    layout: SparklineLayout,
  ) {
    const isBg = layout === "background";
    const areaPath = `${sparkPath} L 200 40 L 0 40 Z`;
    const topOpacity = isBg ? "0.24" : "0.28";
    const strokeWidth = isBg ? "1.75" : "1.9";
    const strokeOpacity = isBg ? "0.52" : "0.92";
    const lineFilter = isBg
      ? ""
      : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${sparkColor} 45%, transparent));`;

    return html`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${svg`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${sparkColor}" stop-opacity="${topOpacity}"></stop>
              <stop offset="100%" stop-color="${sparkColor}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${areaPath} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${sparkPath}
            fill="none"
            stroke=${sparkColor}
            stroke-width=${strokeWidth}
            stroke-opacity=${strokeOpacity}
            stroke-linecap="round"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
            style=${lineFilter}
          ></path>
        `}
      </svg>
    `;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const { entityId, entity, mainEntity } = this._resolveActiveTarget();
    if (!entity) return renderMissingEntity(this._config.entity);

    const domain = entityId.split(".")[0];
    const isUnavailable = isEntityUnavailable(entity);
    const rawIsOn =
      !isUnavailable &&
      ["on", "playing", "unlocked", "open"].includes(entity.state);
    const isOn = isUnavailable ? false : (this._optimistic.value ?? rawIsOn);
    const effectiveState =
      this._optimistic.value === null
        ? entity.state
        : domain === "lock"
          ? isOn
            ? "unlocked"
            : "locked"
          : domain === "cover"
            ? isOn
              ? "open"
              : "closed"
            : isOn
              ? "on"
              : "off";
    const accentKey =
      domain === "lock" && this._config.auto_color !== false
        ? getLockAccentKey(effectiveState)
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
      ? activeCardStyle(parseRgb(accent.hex, [245, 158, 11]), accent.hex)
      : severity && isAlert
        ? activeCardStyle(parseRgb(severity.hex, [245, 158, 11]), severity.hex)
        : "";
    const iconStyle = severity
      ? activeIconStyle(parseRgb(severity.hex, [245, 158, 11]), severity.hex)
      : active
        ? activeIconStyle(parseRgb(accent.hex, [56, 189, 248]), accent.hex)
        : "";

    const showSpark = Boolean(this._config.show_sparkline);
    const layout: SparklineLayout = this._config.sparkline_layout || "background";
    const isBottomSpark = showSpark && layout === "bottom";
    const isBgSpark = showSpark && layout === "background";
    const isRightSpark = showSpark && layout === "right";
    const sparkPath =
      showSpark && !isUnavailable && this._sparkline.points.length >= 2
        ? buildSmoothSvgPath(this._sparkline.points, 200, 40, 5)
        : "";
    const sparkColor = severity ? severity.hex : accent.hex;
    const showSkeleton = showSpark && this._sparkline.loading && !isUnavailable && !sparkPath;

    const unit = entity.attributes.unit_of_measurement || "";
    const stateLabel = isUnavailable
      ? "Unavailable"
      : domain === "scene"
        ? "Activate"
        : unit
          ? `${effectiveState}${unit}`
          : effectiveState;
    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isRelativeSec =
      secMode === "last-changed" || secMode === "last-updated";
    const name =
      this._config.name ||
      mainEntity?.attributes.friendly_name ||
      entity.attributes.friendly_name ||
      this._config.entity;

    const interactive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    const domainSchedule =
      this._config.show_schedule && isSchedulableDomain(domain)
        ? getDomainScheduleConfig(domain, entity)
        : null;

    const scheduleSubBadge = domainSchedule
      ? this._schedule.renderSubtitleBadge({
          disabled: isUnavailable,
          hass: this.hass,
          targetEntityId: entityId,
          hasPrefix: Boolean(secondaryText),
          onOpen: () =>
            this._schedule.openDialog({
              minutes: 30,
              action: domainSchedule.defaultAction,
            }),
        })
      : nothing;

    const icon = resolveEntityIcon(
      entityId,
      effectiveState,
      this._config.icon || entity.attributes.icon,
      "mdi:lightbulb",
      String(entity.attributes.device_class || ""),
    );

    const mainContent = html`
      <div class="icon-circle" style=${iconStyle}>
        <ha-icon .icon=${icon}></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${name}>${name}</div>
        ${secondaryText || scheduleSubBadge !== nothing
          ? html`<div
              class="state"
              title=${secondaryText || ""}
              style=${`${isOn ? `color:${accentTextColor(accent.hex)};` : ""}${isRelativeSec ? "text-transform:none;" : ""}`}
            >
              ${secondaryText}${scheduleSubBadge}
            </div>`
          : ""}
      </div>
    `;

    return html`
      <div
        class="tile ${isBottomSpark ? "spark-bottom" : ""} ${isRightSpark ? "spark-right" : ""} ${interactive ? "interactive" : ""} ${isUnavailable ? "unavailable" : ""} ${this._feedback.stateClass}"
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
        ${isBottomSpark
          ? html`
              <div class="tile-header">${mainContent}</div>
              ${sparkPath
                ? html`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg(sparkPath, sparkColor, "bottom")}
                  </div>`
                : showSkeleton
                  ? html`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>`
                  : ""}
            `
          : html`
              ${isBgSpark
                ? sparkPath
                  ? html`<div class="spark-bg">
                      ${this._renderSparkSvg(sparkPath, sparkColor, "background")}
                    </div>`
                  : showSkeleton
                    ? html`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>`
                    : ""
                : ""}
              ${mainContent}
              ${isRightSpark
                ? sparkPath
                  ? html`<div class="spark-inline">
                      ${this._renderSparkSvg(sparkPath, sparkColor, "right")}
                    </div>`
                  : showSkeleton
                    ? html`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>`
                    : ""
                : ""}
            `}
        ${domainSchedule
          ? this._schedule.renderButton({
              disabled: isUnavailable,
              hass: this.hass,
              targetEntityId: entityId,
              feedback: this._feedback,
              onOpen: () =>
                this._schedule.openDialog({
                  minutes: 30,
                  action: domainSchedule.defaultAction,
                }),
            })
          : nothing}
      </div>
      ${domainSchedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: entityId,
            title: `Schedule ${name}`,
            actions: domainSchedule.actions,
            onSubmit: ({ minutes, action }) => {
              const { label, step } = domainSchedule.resolveStep(
                action,
                entityId,
              );
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: entityId,
                aliasName: name,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps: [step],
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement("matte-control-tile", MatteControlTile);
