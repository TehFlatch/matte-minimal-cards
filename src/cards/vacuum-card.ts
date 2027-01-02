import { LitElement, html, css, nothing } from "lit";
import { matteTokens } from "../styles/tokens";
import { labeledPillSectionStyles } from "../styles/shared";
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  fireMoreInfo,
  HapticType,
  HomeAssistant,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
} from "../types";
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from "../utils/actions";
import {
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from "../utils/feedback";
import { defineCustomElement } from "../utils/entities";
import {
  ACCENT_OPTIONS,
  emitConfigChanged,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from "../utils/editor";

export interface VacuumRoomConfig {
  name: string;
  id: string | number;
  icon?: string;
  area_id?: string;
}

export interface MatteVacuumCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  battery_entity?: string;
  area_entity?: string;
  time_entity?: string;
  map_entity?: string;
  map_expanded?: boolean;
  map_refresh_seconds?: number;
  fan_speed_entity?: string;
  mop_entity?: string;
  rooms?: VacuumRoomConfig[];
  clean_rooms_service?: string;
  clean_rooms_command?: string;
  dock_actions?: string[];
  shortcuts?: string[];
  compact_when_docked?: boolean;
  accent?: string;
  show_spot?: boolean;
  show_locate?: boolean;
  show_stop?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const VacuumFeature = {
  TURN_ON: 1,
  TURN_OFF: 2,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192,
  CLEAN_AREA: 16384,
} as const;

const ACCENT_RGB: Record<string, [number, number, number]> = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113],
};

const AMBER_RGB: [number, number, number] = [245, 158, 11];
const GREEN_RGB: [number, number, number] = [52, 211, 153];
const RED_RGB: [number, number, number] = [248, 113, 113];

function formatLabel(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getBatteryVisual(
  pct: number,
  charging: boolean,
): { icon: string; rgb: [number, number, number]; hex: string } {
  const clamped = Math.min(100, Math.max(0, Math.round(pct)));
  const rgb =
    clamped >= 50 ? GREEN_RGB : clamped >= 20 ? AMBER_RGB : RED_RGB;
  const hex = rgbToHex(rgb);
  const step = Math.round(clamped / 10) * 10;

  let icon: string;
  if (charging) {
    if (step >= 100) icon = "mdi:battery-charging-100";
    else if (step <= 0) icon = "mdi:battery-charging-outline";
    else icon = `mdi:battery-charging-${step}`;
  } else {
    if (step >= 100) icon = "mdi:battery";
    else if (step <= 0) icon = "mdi:battery-outline";
    else icon = `mdi:battery-${step}`;
  }

  return { icon, rgb, hex };
}

function getDockActionIcon(entityId: string, label: string, attrIcon?: string): string {
  if (attrIcon) return attrIcon;
  const hay = `${entityId} ${label}`.toLowerCase();
  if (hay.includes("empty") || hay.includes("dust") || hay.includes("bin")) {
    return "mdi:delete-empty-outline";
  }
  if (hay.includes("wash") || hay.includes("mop") || hay.includes("rinse")) {
    return "mdi:water-sync";
  }
  if (hay.includes("dry")) {
    return "mdi:hair-dryer-outline";
  }
  return "mdi:home-cog-outline";
}

const MAP_MIN_ZOOM = 1;
const MAP_MAX_ZOOM = 4;
const MAP_ZOOM_STEP = 0.5;

export class MatteVacuumCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _mapExpanded: { state: true },
    _mapRefreshTick: { state: true },
    _selectedRooms: { state: true },
    _dockedExpanded: { state: true },
    _mapZoom: { state: true },
    _mapPanX: { state: true },
    _mapPanY: { state: true },
    _mapDragging: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteVacuumCardConfig;
  declare private _mapExpanded: boolean;
  declare private _mapRefreshTick: number;
  declare private _selectedRooms: Array<string | number>;
  declare private _dockedExpanded: boolean;
  declare private _mapZoom: number;
  declare private _mapPanX: number;
  declare private _mapPanY: number;
  declare private _mapDragging: boolean;

  private _ticker = new RelativeTimeTicker(this);
  private _mapTimer: number | null = null;
  private _mapTimerIntervalMs = 0;
  private _feedback = new ServiceFeedbackController(this);
  private _explicitCleanRoomsService = false;
  private _activePointers = new Map<number, { x: number; y: number }>();
  private _pinchStartDist = 0;
  private _pinchStartZoom = 1;
  private _pinchStartMidX = 0;
  private _pinchStartMidY = 0;
  private _pinchStartPanX = 0;
  private _pinchStartPanY = 0;
  private _panStartX = 0;
  private _panStartY = 0;
  private _panOriginX = 0;
  private _panOriginY = 0;
  private _suppressMapClick = false;

  private _isEntityUnavailable(): boolean {
    const state = this.hass?.states?.[this._config?.entity ?? ""]?.state;
    return state === "unavailable" || state === "unknown";
  }

  private _gestures = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: "more-info" }, this._config.entity, "light");
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.entity,
        "medium",
        this._feedback.actionCallbacks,
      );
    },
    onDoubleTap: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.entity,
        "light",
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._mapExpanded = false;
    this._mapRefreshTick = 0;
    this._selectedRooms = [];
    this._dockedExpanded = false;
    this._mapZoom = 1;
    this._mapPanX = 0;
    this._mapPanY = 0;
    this._mapDragging = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._ticker.sync(this._config?.secondary_info);
    this._syncMapRefreshTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.clear();
    this._feedback.clear();
    this._ticker.clear();
    this._activePointers.clear();
    if (this._mapTimer !== null) {
      window.clearInterval(this._mapTimer);
      this._mapTimer = null;
      this._mapTimerIntervalMs = 0;
    }
  }

  private _clampMapPan(
    x: number,
    y: number,
    zoom: number,
    box?: HTMLElement | null,
  ): { x: number; y: number } {
    if (zoom <= MAP_MIN_ZOOM) return { x: 0, y: 0 };
    const rect = box?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
      return { x: 0, y: 0 };
    }
    const maxX = ((zoom - 1) * rect.width) / 2;
    const maxY = ((zoom - 1) * rect.height) / 2;
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  }

  private _setMapZoom(nextZoom: number, box?: HTMLElement | null) {
    const clamped = Math.min(
      MAP_MAX_ZOOM,
      Math.max(MAP_MIN_ZOOM, Math.round(nextZoom * 100) / 100),
    );
    const pan = this._clampMapPan(this._mapPanX, this._mapPanY, clamped, box);
    this._mapZoom = clamped;
    this._mapPanX = pan.x;
    this._mapPanY = pan.y;
  }

  private _resetMapZoom() {
    this._mapZoom = 1;
    this._mapPanX = 0;
    this._mapPanY = 0;
    this._mapDragging = false;
    this._activePointers.clear();
  }

  private _zoomMapBy(delta: number, e: Event) {
    e.stopPropagation();
    fireHaptic(this, "selection");
    const box = this.shadowRoot?.querySelector(".map-box") as HTMLElement | null;
    this._setMapZoom(this._mapZoom + delta, box);
  }

  private _onMapPointerDown(e: PointerEvent) {
    const box = e.currentTarget as HTMLElement;
    this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      box.setPointerCapture?.(e.pointerId);
    } catch {
      // Synthetic pointer events in unit tests may throw on setPointerCapture
    }
    if (this._activePointers.size === 2) {
      const [p1, p2] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      this._pinchStartZoom = this._mapZoom;
      this._pinchStartMidX = (p1.x + p2.x) / 2;
      this._pinchStartMidY = (p1.y + p2.y) / 2;
      this._pinchStartPanX = this._mapPanX;
      this._pinchStartPanY = this._mapPanY;
      this._mapDragging = true;
      this._suppressMapClick = true;
    } else if (this._activePointers.size === 1 && this._mapZoom > MAP_MIN_ZOOM) {
      this._panStartX = e.clientX;
      this._panStartY = e.clientY;
      this._panOriginX = this._mapPanX;
      this._panOriginY = this._mapPanY;
      this._suppressMapClick = false;
    }
  }

  private _onMapPointerMove(e: PointerEvent) {
    if (!this._activePointers.has(e.pointerId)) return;
    this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const box = e.currentTarget as HTMLElement;

    if (this._activePointers.size === 2) {
      const [p1, p2] = Array.from(this._activePointers.values());
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const ratio = dist / (this._pinchStartDist || 1);
      const nextZoom = Math.min(
        MAP_MAX_ZOOM,
        Math.max(MAP_MIN_ZOOM, Math.round(this._pinchStartZoom * ratio * 100) / 100),
      );
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;
      const pan = this._clampMapPan(
        this._pinchStartPanX + (midX - this._pinchStartMidX),
        this._pinchStartPanY + (midY - this._pinchStartMidY),
        nextZoom,
        box,
      );
      this._mapZoom = nextZoom;
      this._mapPanX = pan.x;
      this._mapPanY = pan.y;
      this._mapDragging = true;
      this._suppressMapClick = true;
      return;
    }

    if (this._activePointers.size === 1 && this._mapZoom > MAP_MIN_ZOOM) {
      const dx = e.clientX - this._panStartX;
      const dy = e.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(dx, dy) <= 4) return;
      this._mapDragging = true;
      this._suppressMapClick = true;
      const pan = this._clampMapPan(
        this._panOriginX + dx,
        this._panOriginY + dy,
        this._mapZoom,
        box,
      );
      this._mapPanX = pan.x;
      this._mapPanY = pan.y;
    }
  }

  private _onMapPointerUp(e: PointerEvent) {
    this._activePointers.delete(e.pointerId);
    if (this._activePointers.size === 1 && this._mapZoom > MAP_MIN_ZOOM) {
      const [remaining] = Array.from(this._activePointers.values());
      this._panStartX = remaining.x;
      this._panStartY = remaining.y;
      this._panOriginX = this._mapPanX;
      this._panOriginY = this._mapPanY;
      return;
    }
    if (this._activePointers.size === 0) {
      this._mapDragging = false;
    }
  }

  private _onMapTouchMove(e: TouchEvent) {
    if (e.touches.length === 2 || this._mapZoom > MAP_MIN_ZOOM) {
      e.preventDefault();
    }
  }

  private _onMapWheel(e: WheelEvent) {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const box = e.currentTarget as HTMLElement;
    this._setMapZoom(this._mapZoom - e.deltaY * 0.01, box);
  }

  private _onMapClick() {
    if (this._suppressMapClick) {
      this._suppressMapClick = false;
      return;
    }
    fireMoreInfo(this, this._config.map_entity!);
  }

  updated() {
    this._syncMapRefreshTimer();
  }

  private _syncMapRefreshTimer() {
    const entity = this.hass?.states?.[this._config?.entity ?? ""];
    const state = (entity?.state || "").toLowerCase();
    const isActive = state === "cleaning" || state === "returning";
    const refreshSec = Number(this._config?.map_refresh_seconds ?? 10);
    const shouldRefresh =
      this.isConnected &&
      Boolean(this._config?.map_entity) &&
      this._mapExpanded &&
      isActive &&
      Number.isFinite(refreshSec) &&
      refreshSec > 0;
    const intervalMs = Math.max(2000, Math.round(refreshSec * 1000));

    if (shouldRefresh) {
      if (this._mapTimer === null || this._mapTimerIntervalMs !== intervalMs) {
        if (this._mapTimer !== null) {
          window.clearInterval(this._mapTimer);
        }
        this._mapTimerIntervalMs = intervalMs;
        this._mapTimer = window.setInterval(() => {
          this._mapRefreshTick = Date.now();
        }, intervalMs);
      }
    } else if (this._mapTimer !== null) {
      window.clearInterval(this._mapTimer);
      this._mapTimer = null;
      this._mapTimerIntervalMs = 0;
    }
  }

  static styles = [
    matteTokens,
    labeledPillSectionStyles,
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
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.cleaning {
        animation: mm-vacuum-pulse 2.2s var(--mm-ease) infinite;
      }
      @keyframes mm-vacuum-pulse {
        0%,
        100% {
          box-shadow: 0 0 12px var(--pulse-low, rgba(56, 189, 248, 0.3));
        }
        50% {
          box-shadow: 0 0 22px var(--pulse-high, rgba(56, 189, 248, 0.65));
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.cleaning {
          animation: none;
        }
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: var(--mm-sub-size);
        font-weight: 500;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: 1px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .battery-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 9px;
        border-radius: var(--mm-radius-pill);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        flex-shrink: 0;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .battery-badge.interactive {
        cursor: pointer;
      }
      .battery-badge.interactive:active {
        transform: scale(0.95);
      }
      .telemetry-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .telemetry-pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 500;
        line-height: 1.2;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .telemetry-pill:hover {
          color: var(--mm-text);
        }
      }
      .telemetry-pill:active {
        transform: scale(0.97);
      }
      .telemetry-val {
        color: var(--mm-text);
        font-weight: 600;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .action-btn {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        flex: 1 1 0;
        min-width: 66px;
        padding: 9px 8px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .action-btn:hover:not(:disabled) {
          color: var(--mm-text);
        }
      }
      .action-btn:active:not(:disabled) {
        transform: scale(0.96);
      }
      .action-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .map-collapse {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        margin-top: -12px;
        pointer-events: none;
        transition:
          grid-template-rows var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease),
          margin-top var(--mm-dur) var(--mm-ease);
      }
      .map-collapse.open {
        grid-template-rows: 1fr;
        opacity: 1;
        margin-top: 0;
        pointer-events: auto;
      }
      .map-collapse-inner {
        overflow: hidden;
      }
      .map-box {
        position: relative;
        border-radius: var(--mm-radius-tile);
        overflow: hidden;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        user-select: none;
        touch-action: pan-x pan-y;
        transition: border-color var(--mm-dur) var(--mm-ease);
      }
      .map-box.zoomed {
        touch-action: none;
        cursor: grab;
      }
      .map-box.zoomed.dragging {
        cursor: grabbing;
      }
      .map-img {
        display: block;
        width: 100%;
        max-height: 280px;
        object-fit: contain;
        background: var(--mm-bg-inner);
        outline: 1px solid var(--mm-img-outline);
        outline-offset: -1px;
        transform-origin: center center;
        transition: transform var(--mm-dur-fast) var(--mm-ease);
        user-select: none;
        -webkit-user-drag: none;
        pointer-events: none;
      }
      .map-box.dragging .map-img {
        transition: none;
      }
      .map-zoom-controls {
        position: absolute;
        right: 8px;
        bottom: 8px;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .map-zoom-btn {
        appearance: none;
        font-family: inherit;
        min-width: 32px;
        height: 32px;
        padding: 0;
        border-radius: var(--mm-radius-pill);
        border: 1px solid var(--mm-border);
        background: color-mix(in srgb, var(--mm-bg) 84%, transparent);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: var(--mm-text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .map-zoom-btn.reset {
        padding: 0 9px;
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      @media (hover: hover) and (pointer: fine) {
        .map-zoom-btn:hover:not(:disabled) {
          background: color-mix(in srgb, var(--mm-bg) 94%, var(--mm-text));
        }
      }
      .map-zoom-btn:active:not(:disabled) {
        transform: scale(0.92);
      }
      .map-zoom-btn:disabled {
        opacity: 0.38;
        cursor: default;
      }
      .map-empty {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 28px 16px;
        color: var(--mm-muted);
        font-size: 12.5px;
        --mdc-icon-size: 18px;
      }
      .pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 13px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .pill:hover:not(:disabled) {
          color: var(--mm-text);
        }
      }
      .pill:active:not(:disabled) {
        transform: scale(0.95);
      }
      .pill:disabled {
        opacity: 0.45;
        cursor: default;
        pointer-events: none;
      }
      .compact-toggle {
        appearance: none;
        font-family: inherit;
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          color var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .compact-toggle:hover {
          color: var(--mm-text);
        }
      }
      .compact-toggle:active {
        transform: scale(0.96);
      }
    `,
  ];

  setConfig(config: MatteVacuumCardConfig) {
    if (!config.entity) {
      throw new Error("Vacuum entity is required");
    }
    const prevMapExpanded = this._config?.map_expanded;
    const explicitCleanRoomsService =
      typeof config.clean_rooms_service === "string"
        ? config.clean_rooms_service.trim()
        : "";
    this._explicitCleanRoomsService = explicitCleanRoomsService.length > 0;
    this._config = {
      ...config,
      accent: config.accent || "cyan",
      show_spot: config.show_spot !== false,
      show_locate: config.show_locate !== false,
      show_stop: config.show_stop !== false,
      map_refresh_seconds: config.map_refresh_seconds ?? 10,
      clean_rooms_service: explicitCleanRoomsService || "vacuum.send_command",
      clean_rooms_command: config.clean_rooms_command || "app_segment_clean",
      compact_when_docked: config.compact_when_docked ?? false,
    };
    if (prevMapExpanded !== config.map_expanded) {
      this._mapExpanded = Boolean(config.map_expanded);
    }
    this._selectedRooms = [];
    this._ticker.sync(this._config.secondary_info);
    this._syncMapRefreshTimer();
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_columns: 12 };
  }

  static getStubConfig(): MatteVacuumCardConfig {
    return {
      type: "custom:matte-vacuum-card",
      entity: "vacuum.robot_vacuum",
      name: "Robot Vacuum",
      accent: "cyan",
    };
  }

  static getConfigElement() {
    return document.createElement("matte-vacuum-card-editor");
  }

  private _callVacuum(
    service: string,
    data: Record<string, any> = {},
    haptic: HapticType = "light",
  ) {
    fireHaptic(this, haptic);
    this._feedback.run(() =>
      this.hass.callService("vacuum", service, data, {
        entity_id: this._config.entity,
      }),
    );
  }

  private _triggerShortcut(entityId: string) {
    fireHaptic(this, "light");
    const domain = entityId.split(".")[0];
    if (domain === "script") {
      this._feedback.run(() =>
        this.hass.callService("script", "turn_on", {}, { entity_id: entityId }),
      );
    } else if (domain === "button" || domain === "input_button") {
      this._feedback.run(() =>
        this.hass.callService(domain, "press", {}, { entity_id: entityId }),
      );
    } else if (domain === "scene") {
      this._feedback.run(() =>
        this.hass.callService("scene", "turn_on", {}, { entity_id: entityId }),
      );
    } else if (domain === "switch" || domain === "input_boolean") {
      this._feedback.run(() =>
        this.hass.callService(domain, "toggle", {}, { entity_id: entityId }),
      );
    } else {
      fireMoreInfo(this, entityId);
    }
  }

  private _toggleRoomSelection(roomId: string | number) {
    fireHaptic(this, "selection");
    if (this._selectedRooms.includes(roomId)) {
      this._selectedRooms = this._selectedRooms.filter((r) => r !== roomId);
    } else {
      this._selectedRooms = [...this._selectedRooms, roomId];
    }
  }

  private _cleanSelectedRooms() {
    if (this._selectedRooms.length === 0) return;
    const selected = [...this._selectedRooms];
    const svcRaw = (this._config.clean_rooms_service || "vacuum.send_command").trim();
    const [domain, service] = svcRaw.includes(".")
      ? svcRaw.split(".", 2)
      : ["vacuum", "send_command"];

    const configuredRooms = Array.isArray(this._config.rooms) ? this._config.rooms : [];
    const selectedRoomConfigs = selected.map((roomId) =>
      configuredRooms.find((r) => r && r.id === roomId),
    );
    const entity = this.hass?.states?.[this._config.entity];
    const sf = entity?.attributes?.supported_features;
    const supportsCleanArea =
      typeof sf === "number" && (sf & VacuumFeature.CLEAN_AREA) !== 0;
    const allSelectedHaveAreaId = selectedRoomConfigs.every(
      (r) => typeof r?.area_id === "string" && r.area_id.trim().length > 0,
    );
    const isExplicitCleanArea =
      this._explicitCleanRoomsService && domain === "vacuum" && service === "clean_area";
    const useCleanArea =
      isExplicitCleanArea ||
      (!this._explicitCleanRoomsService && supportsCleanArea && allSelectedHaveAreaId);

    let areaIds: string[] = [];
    if (useCleanArea) {
      areaIds = selected
        .map((roomId, idx) => {
          const areaId = selectedRoomConfigs[idx]?.area_id;
          return typeof areaId === "string" && areaId.trim().length > 0
            ? areaId.trim()
            : String(roomId).trim();
        })
        .filter((id) => id.length > 0);
      if (areaIds.length === 0) {
        this._feedback.triggerError();
        return;
      }
    }

    fireHaptic(this, "medium");
    this._selectedRooms = [];

    let res: Promise<void> | void;
    try {
      if (useCleanArea) {
        res = this.hass.callService(
          "vacuum",
          "clean_area",
          { cleaning_area_id: areaIds },
          { entity_id: this._config.entity },
        );
      } else if (domain === "vacuum" && service === "send_command") {
        res = this.hass.callService(
          "vacuum",
          "send_command",
          {
            command: this._config.clean_rooms_command || "app_segment_clean",
            params: selected,
          },
          { entity_id: this._config.entity },
        );
      } else if (domain === "script" && service !== "turn_on") {
        // Custom script service call targets the script itself, not the vacuum entity.
        res = this.hass.callService("script", service, {
          segments: selected,
          rooms: selected,
        });
      } else {
        res = this.hass.callService(
          domain,
          service,
          { segments: selected },
          { entity_id: this._config.entity },
        );
      }
    } catch {
      this._selectedRooms = selected;
      this._feedback.triggerError();
      return;
    }

    if (res && typeof (res as Promise<any>).catch === "function") {
      (res as Promise<any>).catch(() => {
        if (this._selectedRooms.length === 0) {
          this._selectedRooms = selected;
        }
      });
    }
    this._feedback.track(res);
  }

  private _activePillStyle(rgb: [number, number, number], hex: string): string {
    return `background:${rgba(rgb, 0.18)};border-color:${rgba(rgb, 0.45)};color:color-mix(in srgb, ${hex} 85%, var(--mm-text));box-shadow:0 0 12px ${rgba(rgb, 0.25)};`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const state = (entity.state || "unknown").toLowerCase();
    const isCleaning = state === "cleaning";
    const isReturning = state === "returning";
    const isPaused = state === "paused";
    const isError = state === "error";
    const isDocked = state === "docked";
    const isUnavailable = state === "unavailable" || state === "unknown";

    const accentKey = this._config.accent || "cyan";
    const accentRgb = ACCENT_RGB[accentKey] ?? ACCENT_RGB.cyan;
    const accentHex = ACCENTS[accentKey]?.hex ?? rgbToHex(accentRgb);
    const amberHex = rgbToHex(AMBER_RGB);
    const redHex = rgbToHex(RED_RGB);

    let iconStyle = "";
    let subtitleColor = "";
    if (isCleaning) {
      iconStyle = `${activeIconStyle(accentRgb, accentTextColor(accentHex))}--pulse-low:${rgba(accentRgb, 0.28)};--pulse-high:${rgba(accentRgb, 0.65)};`;
      subtitleColor = `color:${accentTextColor(accentHex)};`;
    } else if (isReturning || isPaused) {
      iconStyle = activeIconStyle(AMBER_RGB, accentTextColor(amberHex));
      subtitleColor = `color:${accentTextColor(amberHex)};`;
    } else if (isError) {
      iconStyle = activeIconStyle(RED_RGB, accentTextColor(redHex));
      subtitleColor = `color:${accentTextColor(redHex)};`;
    }

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const stateLabel = formatLabel(state);
    const rawStatus =
      typeof entity.attributes.status === "string"
        ? entity.attributes.status.trim()
        : "";
    const showStatusExtra =
      rawStatus.length > 0 &&
      rawStatus.toLowerCase() !== state &&
      rawStatus.toLowerCase() !== stateLabel.toLowerCase();
    const stateSubtitle = showStatusExtra
      ? `${stateLabel} · ${rawStatus}`
      : stateLabel;
    const subtitle = formatSecondaryInfo(
      entity,
      this._config.secondary_info,
      stateSubtitle,
    );

    // Battery resolution: explicit battery_entity -> entity.attributes.battery_level
    let batteryPct: number | null = null;
    const battEntity = this._config.battery_entity
      ? this.hass.states[this._config.battery_entity]
      : undefined;
    if (
      battEntity &&
      battEntity.state !== "unavailable" &&
      battEntity.state !== "unknown" &&
      !Number.isNaN(Number(battEntity.state))
    ) {
      batteryPct = Number(battEntity.state);
    } else if (
      entity.attributes.battery_level !== null &&
      entity.attributes.battery_level !== undefined &&
      entity.attributes.battery_level !== "" &&
      !Number.isNaN(Number(entity.attributes.battery_level))
    ) {
      batteryPct = Number(entity.attributes.battery_level);
    }

    const battVisual =
      batteryPct !== null ? getBatteryVisual(batteryPct, isDocked) : null;

    // Telemetry pills (area_entity, time_entity)
    const telemetryItems: {
      id: string;
      icon: string;
      text: string;
      title: string;
    }[] = [];
    for (const cfg of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" },
    ]) {
      if (!cfg.id) continue;
      const e = this.hass.states[cfg.id];
      if (!e || e.state === "unavailable" || e.state === "unknown") continue;
      const unit = e.attributes.unit_of_measurement || "";
      const text = unit ? `${e.state} ${unit}` : e.state;
      telemetryItems.push({
        id: cfg.id,
        icon: e.attributes.icon || cfg.fallbackIcon,
        text,
        title: e.attributes.friendly_name || cfg.id,
      });
    }

    // Supported features bitmask (when > 0)
    const sf = Number(entity.attributes.supported_features ?? 0);
    const supports = (bit: number) => (sf > 0 ? (sf & bit) !== 0 : true);

    const canStart =
      sf === 0 || (sf & (VacuumFeature.START | VacuumFeature.TURN_ON)) !== 0;
    const canPause = supports(VacuumFeature.PAUSE);
    const canStop = supports(VacuumFeature.STOP);
    const canReturn = supports(VacuumFeature.RETURN_HOME);
    const canSpot = supports(VacuumFeature.CLEAN_SPOT);
    const canLocate = supports(VacuumFeature.LOCATE);

    const primaryIsPause = isCleaning && canPause;
    const primaryIsStop = isCleaning && !canPause && canStop;
    const showPrimary = isCleaning ? (canPause || canStop) : canStart;
    const showStop =
      this._config.show_stop !== false &&
      !primaryIsStop &&
      (isCleaning || isPaused || isReturning) &&
      canStop;
    const showDock = canReturn;
    const showSpot = this._config.show_spot !== false && canSpot;
    const showLocate = this._config.show_locate !== false && canLocate;
    const hasMap = Boolean(this._config.map_entity);
    const mapEntity = this._config.map_entity
      ? this.hass.states[this._config.map_entity]
      : undefined;
    const rawMapUrl: string | undefined = mapEntity?.attributes?.entity_picture;
    const mapUrl: string | undefined =
      rawMapUrl && this._mapRefreshTick > 0 && !rawMapUrl.startsWith("data:")
        ? `${rawMapUrl}${rawMapUrl.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}`
        : rawMapUrl;

    const handlePrimary = () => {
      if (primaryIsPause) {
        this._callVacuum("pause");
      } else if (primaryIsStop) {
        this._callVacuum("stop");
      } else if (
        sf > 0 &&
        !(sf & VacuumFeature.START) &&
        (sf & VacuumFeature.TURN_ON) !== 0
      ) {
        this._callVacuum("turn_on");
      } else {
        this._callVacuum("start");
      }
    };

    // Fan speed pills: fan_speed_entity override/fallback -> attributes.fan_speed_list
    const fanSelectEntity = this._config.fan_speed_entity
      ? this.hass.states[this._config.fan_speed_entity]
      : undefined;
    const useFanEntity =
      Boolean(fanSelectEntity) &&
      Array.isArray(fanSelectEntity?.attributes?.options) &&
      fanSelectEntity!.attributes.options.length > 0;

    const fanOptions: string[] = useFanEntity
      ? fanSelectEntity!.attributes.options
      : Array.isArray(entity.attributes.fan_speed_list) &&
          supports(VacuumFeature.FAN_SPEED)
        ? entity.attributes.fan_speed_list
        : [];
    const currentFan: string | undefined = useFanEntity
      ? fanSelectEntity!.state
      : entity.attributes.fan_speed;

    // Mop selector pills
    const mopEntity = this._config.mop_entity
      ? this.hass.states[this._config.mop_entity]
      : undefined;
    const mopOptions: string[] =
      mopEntity && Array.isArray(mopEntity.attributes?.options)
        ? mopEntity.attributes.options
        : [];
    const currentMop: string | undefined = mopEntity?.state;

    // Rooms pills
    const rooms: VacuumRoomConfig[] = Array.isArray(this._config.rooms)
      ? this._config.rooms.filter(
          (r): r is VacuumRoomConfig =>
            Boolean(r && typeof r.name === "string" && r.id !== undefined && r.id !== null),
        )
      : [];

    // Dock maintenance actions
    const dockEntities = (this._config.dock_actions ?? [])
      .map((id) => this.hass.states[id])
      .filter((e): e is NonNullable<typeof e> => Boolean(e));

    // Shortcuts pills
    const shortcutEntities = (this._config.shortcuts ?? [])
      .map((id) => this.hass.states[id])
      .filter((e): e is NonNullable<typeof e> => Boolean(e));

    const hasOptionsSections =
      fanOptions.length > 0 ||
      mopOptions.length > 0 ||
      rooms.length > 0 ||
      dockEntities.length > 0 ||
      shortcutEntities.length > 0;
    const isCompactDocked = Boolean(this._config.compact_when_docked) && isDocked;
    const showOptions = hasOptionsSections && (!isCompactDocked || this._dockedExpanded);

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${hasHeaderAction ? "interactive" : ""}"
          role=${hasHeaderAction ? "button" : nothing}
          tabindex=${hasHeaderAction ? "0" : nothing}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div
            class="icon-circle ${isCleaning ? "cleaning" : ""}"
            style=${iconStyle}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:robot-vacuum"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${subtitle
              ? html`<div class="subtitle" style=${subtitleColor}>
                  ${subtitle}
                </div>`
              : ""}
          </div>
          ${battVisual
            ? html`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : nothing}
                  tabindex=${this._config.battery_entity ? "0" : nothing}
                  aria-label=${`Battery: ${Math.round(batteryPct!)}%${isDocked ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(batteryPct!)}%${isDocked ? " (Charging)" : ""}`}
                  style="background:${rgba(battVisual.rgb, 0.14)};border-color:${rgba(battVisual.rgb, 0.35)};color:color-mix(in srgb, ${battVisual.hex} 88%, var(--mm-text));"
                  @pointerdown=${(e: Event) => {
                    if (this._config.battery_entity) e.stopPropagation();
                  }}
                  @contextmenu=${(e: Event) => {
                    if (this._config.battery_entity) e.stopPropagation();
                  }}
                  @keydown=${(e: KeyboardEvent) => {
                    if (this._config.battery_entity && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      e.stopPropagation();
                      fireMoreInfo(this, this._config.battery_entity);
                    }
                  }}
                  @click=${(e: Event) => {
                    if (this._config.battery_entity) {
                      e.stopPropagation();
                      fireMoreInfo(this, this._config.battery_entity);
                    }
                  }}
                >
                  <ha-icon .icon=${battVisual.icon}></ha-icon>
                  <span>${Math.round(batteryPct!)}%</span>
                </div>
              `
            : ""}
        </div>

        ${telemetryItems.length > 0
          ? html`
              <div class="telemetry-row">
                ${telemetryItems.map(
                  (item) => html`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${item.title}
                      @click=${() => fireMoreInfo(this, item.id)}
                    >
                      <ha-icon .icon=${item.icon}></ha-icon>
                      <span class="telemetry-val">${item.text}</span>
                    </button>
                  `,
                )}
              </div>
            `
          : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${showPrimary
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  style=${isCleaning
                    ? this._activePillStyle(accentRgb, accentHex)
                    : `background:${accentHex};border-color:${accentHex};color:#0b0f17;box-shadow:none;`}
                  @click=${handlePrimary}
                >
                  <ha-icon
                    .icon=${primaryIsPause
                      ? "mdi:pause"
                      : primaryIsStop
                        ? "mdi:stop"
                        : "mdi:play"}
                  ></ha-icon>
                  <span>${primaryIsPause ? "Pause" : primaryIsStop ? "Stop" : isPaused ? "Resume" : "Start"}</span>
                </button>
              `
            : ""}
          ${showStop
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  @click=${() => this._callVacuum("stop")}
                >
                  <ha-icon icon="mdi:stop"></ha-icon>
                  <span>Stop</span>
                </button>
              `
            : ""}
          ${showDock
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  style=${isReturning
                    ? this._activePillStyle(AMBER_RGB, amberHex)
                    : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              `
            : ""}
          ${showSpot
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  @click=${() => this._callVacuum("clean_spot")}
                >
                  <ha-icon icon="mdi:target"></ha-icon>
                  <span>Spot</span>
                </button>
              `
            : ""}
          ${showLocate
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  @click=${() => this._callVacuum("locate")}
                >
                  <ha-icon icon="mdi:map-marker-radius"></ha-icon>
                  <span>Locate</span>
                </button>
              `
            : ""}
          ${hasMap
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  aria-expanded=${this._mapExpanded ? "true" : "false"}
                  style=${this._mapExpanded
                    ? this._activePillStyle(accentRgb, accentHex)
                    : ""}
                  @click=${() => {
                    fireHaptic(this, "light");
                    this._mapExpanded = !this._mapExpanded;
                    if (!this._mapExpanded) {
                      this._resetMapZoom();
                    }
                  }}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>Map</span>
                </button>
              `
            : ""}
        </div>

        ${hasMap
          ? html`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? nothing : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > MAP_MIN_ZOOM ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${name} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(e: KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fireMoreInfo(this, this._config.map_entity!);
                      }
                    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${mapUrl
                      ? html`
                          <img
                            class="map-img"
                            src=${mapUrl}
                            alt=${`${name} map`}
                            draggable="false"
                            style=${`transform:translate3d(${this._mapPanX.toFixed(1)}px, ${this._mapPanY.toFixed(1)}px, 0) scale(${this._mapZoom})`}
                          />
                          <div
                            class="map-zoom-controls"
                            @pointerdown=${(e: Event) => e.stopPropagation()}
                            @touchstart=${(e: Event) => e.stopPropagation()}
                            @click=${(e: Event) => e.stopPropagation()}
                            @keydown=${(e: Event) => e.stopPropagation()}
                          >
                            ${this._mapZoom > MAP_MIN_ZOOM
                              ? html`
                                  <button
                                    type="button"
                                    class="map-zoom-btn reset"
                                    aria-label="Reset map zoom"
                                    @click=${() => {
                                      fireHaptic(this, "selection");
                                      this._resetMapZoom();
                                    }}
                                  >
                                    ${Number(this._mapZoom.toFixed(1))}×
                                  </button>
                                `
                              : nothing}
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom out map"
                              ?disabled=${this._mapZoom <= MAP_MIN_ZOOM}
                              @click=${(e: Event) => this._zoomMapBy(-MAP_ZOOM_STEP, e)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= MAP_MAX_ZOOM}
                              @click=${(e: Event) => this._zoomMapBy(MAP_ZOOM_STEP, e)}
                            >
                              <ha-icon .icon=${"mdi:plus"}></ha-icon>
                            </button>
                          </div>
                        `
                      : html`
                          <div class="map-empty">
                            <ha-icon icon="mdi:map-search-outline"></ha-icon>
                            <span>Map preview unavailable</span>
                          </div>
                        `}
                  </div>
                </div>
              </div>
            `
          : ""}

        ${isCompactDocked && hasOptionsSections
          ? html`
              <button
                type="button"
                class="compact-toggle"
                aria-expanded=${this._dockedExpanded ? "true" : "false"}
                @click=${() => {
                  fireHaptic(this, "selection");
                  this._dockedExpanded = !this._dockedExpanded;
                }}
              >
                <ha-icon
                  .icon=${this._dockedExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
                <span>${this._dockedExpanded ? "Hide options" : "Options"}</span>
              </button>
            `
          : ""}

        ${showOptions && rooms.length > 0
          ? html`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${rooms.map((room) => {
                    const selected = this._selectedRooms.includes(room.id);
                    return html`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${isUnavailable}
                        aria-pressed=${selected ? "true" : "false"}
                        style=${selected
                          ? this._activePillStyle(accentRgb, accentHex)
                          : ""}
                        @click=${() => this._toggleRoomSelection(room.id)}
                      >
                        ${room.icon
                          ? html`<ha-icon .icon=${room.icon}></ha-icon>`
                          : nothing}
                        <span>${room.name}</span>
                      </button>
                    `;
                  })}
                  ${this._selectedRooms.length > 0
                    ? html`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${isUnavailable}
                          style=${this._activePillStyle(GREEN_RGB, rgbToHex(GREEN_RGB))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      `
                    : nothing}
                </div>
              </div>
            `
          : ""}

        ${showOptions && dockEntities.length > 0
          ? html`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${dockEntities.map((e) => {
                    const active = e.state === "on";
                    const itemUnavail = isUnavailable || e.state === "unavailable";
                    const label =
                      e.attributes.friendly_name ||
                      formatLabel(e.entity_id.split(".")[1] || e.entity_id);
                    const icon = getDockActionIcon(e.entity_id, label, e.attributes.icon);
                    return html`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${itemUnavail}
                        style=${active
                          ? this._activePillStyle(accentRgb, accentHex)
                          : ""}
                        @click=${() => this._triggerShortcut(e.entity_id)}
                      >
                        <ha-icon .icon=${icon}></ha-icon>
                        <span>${label}</span>
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showOptions && fanOptions.length > 0
          ? html`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${fanOptions.map((opt) => {
                    const active = currentFan === opt;
                    return html`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${isUnavailable}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? this._activePillStyle(accentRgb, accentHex)
                          : ""}
                        @click=${() => {
                          if (useFanEntity) {
                            fireHaptic(this, "selection");
                            this._feedback.run(() =>
                              this.hass.callService(
                                "select",
                                "select_option",
                                { option: opt },
                                { entity_id: this._config.fan_speed_entity! },
                              ),
                            );
                          } else {
                            this._callVacuum(
                              "set_fan_speed",
                              { fan_speed: opt },
                              "selection",
                            );
                          }
                        }}
                      >
                        ${formatLabel(opt)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showOptions && mopOptions.length > 0
          ? html`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${mopOptions.map((opt) => {
                    const active = currentMop === opt;
                    return html`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${isUnavailable}
                        aria-pressed=${active ? "true" : "false"}
                        style=${active
                          ? this._activePillStyle(accentRgb, accentHex)
                          : ""}
                        @click=${() => {
                          fireHaptic(this, "selection");
                          this._feedback.run(() =>
                            this.hass.callService(
                              "select",
                              "select_option",
                              { option: opt },
                              { entity_id: this._config.mop_entity! },
                            ),
                          );
                        }}
                      >
                        ${formatLabel(opt)}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}

        ${showOptions && shortcutEntities.length > 0
          ? html`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${shortcutEntities.map((e) => {
                    const active = e.state === "on";
                    const itemUnavail = isUnavailable || e.state === "unavailable";
                    const label =
                      e.attributes.friendly_name ||
                      formatLabel(e.entity_id.split(".")[1] || e.entity_id);
                    return html`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${itemUnavail}
                        style=${active
                          ? this._activePillStyle(accentRgb, accentHex)
                          : ""}
                        @click=${() => this._triggerShortcut(e.entity_id)}
                      >
                        ${e.attributes.icon
                          ? html`<ha-icon .icon=${e.attributes.icon}></ha-icon>`
                          : ""}
                        <span>${label}</span>
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ""}
      </div>
    `;
  }
}

const VACUUM_TOP_KEYS: Array<keyof MatteVacuumCardConfig> = ["entity", "name", "icon"];

const VACUUM_TOP_SCHEMA = [
  {
    name: "entity",
    required: true,
    selector: { entity: { domain: "vacuum" } },
  },
  gridRow(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
  ),
];

const VACUUM_ROOM_ROW_SCHEMA = [
  gridRow(
    { name: "name", selector: { text: {} } },
    { name: "area_id", selector: { area: {} } },
  ),
  gridRow(
    { name: "id", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
  ),
];

const VACUUM_BOTTOM_KEYS: Array<keyof MatteVacuumCardConfig> = [
  "fan_speed_entity",
  "mop_entity",
  "dock_actions",
  "shortcuts",
  "clean_rooms_service",
  "clean_rooms_command",
  "battery_entity",
  "area_entity",
  "time_entity",
  "map_entity",
  "map_expanded",
  "map_refresh_seconds",
  "show_spot",
  "show_locate",
  "show_stop",
  "compact_when_docked",
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action",
];

const VACUUM_BOTTOM_SCHEMA = [
  expandableSection("Controls", "mdi:tune-variant", [
    gridRow(
      { name: "fan_speed_entity", selector: { entity: { domain: "select" } } },
      { name: "mop_entity", selector: { entity: { domain: "select" } } },
    ),
    {
      name: "dock_actions",
      selector: {
        entity: {
          domain: ["button", "script", "switch", "scene", "input_button"],
          multiple: true,
        },
      },
    },
    {
      name: "shortcuts",
      selector: { entity: { multiple: true } },
    },
    gridRow(
      { name: "clean_rooms_service", selector: { text: {} } },
      { name: "clean_rooms_command", selector: { text: {} } },
    ),
  ]),
  expandableSection("Telemetry & Map", "mdi:map-outline", [
    {
      name: "battery_entity",
      selector: { entity: { domain: "sensor", device_class: "battery" } },
    },
    gridRow(
      { name: "area_entity", selector: { entity: { domain: "sensor" } } },
      { name: "time_entity", selector: { entity: { domain: "sensor" } } },
    ),
    {
      name: "map_entity",
      selector: { entity: { domain: ["camera", "image"] } },
    },
    gridRow(
      { name: "map_expanded", selector: { boolean: {} } },
      {
        name: "map_refresh_seconds",
        selector: { number: { min: 0, max: 120, step: 1, mode: "box" } },
      },
    ),
  ]),
  expandableSection("Appearance", "mdi:palette-outline", [
    gridRow(
      { name: "show_spot", selector: { boolean: {} } },
      { name: "show_locate", selector: { boolean: {} } },
    ),
    gridRow(
      { name: "show_stop", selector: { boolean: {} } },
      { name: "compact_when_docked", selector: { boolean: {} } },
    ),
    gridRow(
      {
        name: "accent",
        selector: { select: { options: ACCENT_OPTIONS, mode: "dropdown" } },
      },
      {
        name: "secondary_info",
        selector: { select: { options: SECONDARY_INFO_OPTIONS, mode: "dropdown" } },
      },
    ),
  ]),
  interactionsSection(),
];

const computeVacuumEditorLabel = makeLabelComputer({
  entity: "Vacuum Entity",
  area_id: "Home Assistant Area",
  id: "Segment / Room ID",
  battery_entity: "Battery Sensor",
  area_entity: "Cleaned Area Sensor",
  time_entity: "Cleaning Time Sensor",
  map_entity: "Map Entity",
  map_expanded: "Expand Map by Default",
  map_refresh_seconds: "Map Refresh Interval (s)",
  fan_speed_entity: "Suction Speed Selector",
  mop_entity: "Mop Intensity Selector",
  dock_actions: "Dock Maintenance Actions",
  shortcuts: "Room / Zone Shortcuts",
  clean_rooms_service: "Multi-Room Clean Service",
  clean_rooms_command: "Custom Command",
  compact_when_docked: "Collapse Options When Docked",
  show_spot: "Show Spot Clean",
  show_locate: "Show Locate",
  show_stop: "Show Stop",
});

const computeVacuumEditorHelper = makeHelperComputer({
  area_id: "Optional HA area for native vacuum.clean_area (auto-fills name & icon).",
  id: "Vendor numeric segment ID or string room ID (defaults to Area ID when empty).",
  map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
  dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
  clean_rooms_service:
    "Optional service for rooms. Defaults to native vacuum.clean_area (HA 2026.3+) when supported and rooms set area_id, with vacuum.send_command fallback.",
  clean_rooms_command: "Optional send_command name (defaults to app_segment_clean).",
  compact_when_docked: "Tucks extra pills behind an Options toggle while docked.",
});

interface PendingVacuumRoom {
  name: string;
  id: string;
  area_id: string;
  icon: string;
}

function coerceRoomId(raw: string): string | number {
  const trimmed = raw.trim();
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

export class MatteVacuumCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _pendingRooms: { state: true },
    _roomsExpanded: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteVacuumCardConfig;
  declare private _pendingRooms: PendingVacuumRoom[];
  declare private _roomsExpanded: boolean;

  constructor() {
    super();
    this._pendingRooms = [];
    this._roomsExpanded = false;
  }

  static styles = css`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .accordion {
      border-radius: 6px;
      border: 1px solid var(--outline-color, var(--divider-color, rgba(255, 255, 255, 0.14)));
      background: transparent;
      overflow: hidden;
    }
    .accordion-header {
      appearance: none;
      width: 100%;
      box-sizing: border-box;
      border: none;
      background: transparent;
      color: var(--primary-text-color, #f1f5f9);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .accordion-header:hover {
        background: color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent);
      }
    }
    .accordion-header ha-icon {
      color: var(--secondary-text-color, #94a3b8);
      flex-shrink: 0;
    }
    .accordion-title {
      flex: 1;
      min-width: 0;
    }
    .rooms-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 12px 12px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    }
    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
      padding-top: 6px;
    }
    .room-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: var(--mm-radius-btn);
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .room-form {
      flex: 1;
      min-width: 0;
    }
    .row-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }
    .icon-btn {
      appearance: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
      transition: background 120ms ease, color 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn:hover:not(:disabled) {
        background: var(--divider-color, rgba(255, 255, 255, 0.08));
        color: var(--primary-text-color, #f1f5f9);
      }
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn.danger:hover:not(:disabled) {
        color: var(--error-color, #f87171);
      }
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .add-btn {
      appearance: none;
      font-family: inherit;
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #38bdf8);
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      --mdc-icon-size: 16px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .add-btn:hover {
        background: color-mix(in srgb, var(--primary-color, #38bdf8) 12%, transparent);
      }
    }
  `;

  setConfig(config: MatteVacuumCardConfig) {
    this._config = { ...config };
  }

  private _pickFormData(keys: Array<keyof MatteVacuumCardConfig>) {
    const data: Record<string, any> = {};
    for (const k of keys) {
      if (this._config[k] !== undefined) data[k] = this._config[k];
    }
    return data;
  }

  private _handleSectionChanged(keys: Array<keyof MatteVacuumCardConfig>, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const next: Record<string, any> = { ...this._config };
    for (const k of keys) {
      if (val[k] === undefined || val[k] === "") {
        delete next[k];
      } else {
        next[k] = val[k];
      }
    }
    this._config = next as MatteVacuumCardConfig;
    emitConfigChanged(this, this._config);
  }

  private _getSavedRooms(): VacuumRoomConfig[] {
    return Array.isArray(this._config?.rooms)
      ? this._config.rooms.map((r) => ({ ...r }))
      : [];
  }

  private _emitRooms(rooms: VacuumRoomConfig[]) {
    const next: MatteVacuumCardConfig = { ...this._config };
    if (rooms.length > 0) {
      next.rooms = rooms;
    } else {
      delete next.rooms;
    }
    this._config = next;
    emitConfigChanged(this, this._config);
  }

  private _normalizeRoomValue(val: Record<string, any>): VacuumRoomConfig | null {
    const areaId = typeof val.area_id === "string" ? val.area_id.trim() : "";
    const area = areaId ? this.hass?.areas?.[areaId] : undefined;
    const rawName = typeof val.name === "string" ? val.name.trim() : "";
    const rawId = val.id !== undefined && val.id !== null ? String(val.id).trim() : "";
    const rawIcon = typeof val.icon === "string" ? val.icon.trim() : "";

    const name = rawName || area?.name?.trim() || "";
    const idStr = rawId || areaId;
    if (!name && !idStr) return null;

    const icon = rawIcon || area?.icon?.trim() || "";
    const room: VacuumRoomConfig = {
      name: name || idStr,
      id: coerceRoomId(idStr || name),
    };
    if (areaId) room.area_id = areaId;
    if (icon) room.icon = icon;
    return room;
  }

  private _onSavedRoomChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const rooms = this._getSavedRooms();
    const normalized = this._normalizeRoomValue(val);
    if (!normalized) {
      rooms.splice(index, 1);
    } else {
      rooms[index] = normalized;
    }
    this._emitRooms(rooms);
  }

  private _moveSavedRoom(index: number, delta: -1 | 1) {
    const rooms = this._getSavedRooms();
    const target = index + delta;
    if (target < 0 || target >= rooms.length) return;
    const next = [...rooms];
    [next[index], next[target]] = [next[target], next[index]];
    this._emitRooms(next);
  }

  private _removeSavedRoom(index: number) {
    const rooms = this._getSavedRooms();
    rooms.splice(index, 1);
    this._emitRooms(rooms);
  }

  private _onPendingRoomChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const normalized = this._normalizeRoomValue(val);
    if (normalized) {
      this._pendingRooms = this._pendingRooms.filter((_, i) => i !== index);
      const rooms = this._getSavedRooms();
      rooms.push(normalized);
      this._emitRooms(rooms);
    } else {
      this._pendingRooms = this._pendingRooms.map((row, i) =>
        i === index
          ? {
              name: typeof val.name === "string" ? val.name : "",
              id: val.id !== undefined && val.id !== null ? String(val.id) : "",
              area_id: typeof val.area_id === "string" ? val.area_id : "",
              icon: typeof val.icon === "string" ? val.icon : "",
            }
          : row,
      );
    }
  }

  private _removePendingRoom(index: number) {
    this._pendingRooms = this._pendingRooms.filter((_, i) => i !== index);
  }

  private _addPendingRoom() {
    this._pendingRooms = [...this._pendingRooms, { name: "", id: "", area_id: "", icon: "" }];
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const savedRooms = this._getSavedRooms();
    const roomCount = savedRooms.length;

    return html`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(VACUUM_TOP_KEYS)}
          .schema=${VACUUM_TOP_SCHEMA}
          .computeLabel=${computeVacuumEditorLabel}
          .computeHelper=${computeVacuumEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(VACUUM_TOP_KEYS, ev)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._roomsExpanded ? "true" : "false"}
            @click=${() => {
              this._roomsExpanded = !this._roomsExpanded;
            }}
          >
            <ha-icon icon="mdi:floor-plan"></ha-icon>
            <span class="accordion-title">
              Rooms${roomCount > 0 ? ` (${roomCount})` : ""}
            </span>
            <ha-icon
              .icon=${this._roomsExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
            ></ha-icon>
          </button>

          ${this._roomsExpanded
            ? html`
                <div class="rooms-section">
                  <div class="section-hint">
                    Add rooms to show multi-room cleaning chips. Pick a Home Assistant Area to auto-fill name &amp; icon and support native vacuum.clean_area.
                  </div>

                  ${savedRooms.map(
                    (room, i) => html`
                      <div class="room-row">
                        <ha-form
                          class="room-form"
                          .hass=${this.hass}
                          .data=${{
                            name: room.name ?? "",
                            area_id: room.area_id ?? "",
                            id: room.id !== undefined ? String(room.id) : "",
                            icon: room.icon ?? "",
                          }}
                          .schema=${VACUUM_ROOM_ROW_SCHEMA}
                          .computeLabel=${computeVacuumEditorLabel}
                          .computeHelper=${computeVacuumEditorHelper}
                          @value-changed=${(ev: CustomEvent) => this._onSavedRoomChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move room up"
                            ?disabled=${i === 0}
                            @click=${() => this._moveSavedRoom(i, -1)}
                          >
                            <ha-icon icon="mdi:arrow-up"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move room down"
                            ?disabled=${i === savedRooms.length - 1}
                            @click=${() => this._moveSavedRoom(i, 1)}
                          >
                            <ha-icon icon="mdi:arrow-down"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove room"
                            @click=${() => this._removeSavedRoom(i)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  ${this._pendingRooms.map(
                    (row, i) => html`
                      <div class="room-row">
                        <ha-form
                          class="room-form"
                          .hass=${this.hass}
                          .data=${row}
                          .schema=${VACUUM_ROOM_ROW_SCHEMA}
                          .computeLabel=${computeVacuumEditorLabel}
                          .computeHelper=${computeVacuumEditorHelper}
                          @value-changed=${(ev: CustomEvent) => this._onPendingRoomChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending room"
                            @click=${() => this._removePendingRoom(i)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  <button type="button" class="add-btn" @click=${this._addPendingRoom}>
                    <ha-icon icon="mdi:plus"></ha-icon>
                    <span>Add Room</span>
                  </button>
                </div>
              `
            : nothing}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(VACUUM_BOTTOM_KEYS)}
          .schema=${VACUUM_BOTTOM_SCHEMA}
          .computeLabel=${computeVacuumEditorLabel}
          .computeHelper=${computeVacuumEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(VACUUM_BOTTOM_KEYS, ev)}
        ></ha-form>
      </div>
    `;
  }
}

defineCustomElement("matte-vacuum-card-editor", MatteVacuumCardEditor);
defineCustomElement("matte-vacuum-card", MatteVacuumCard);
