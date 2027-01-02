import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import { labeledPillSectionStyles, scheduleDialogStyles } from '../styles/shared';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
  sliderBubbleVars,
  sliderThumbPos,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  getAutoScheduleIds,
  ScheduleTimerController,
} from '../utils/schedule';
import { defineCustomElement, shouldUpdateForHass } from '../utils/entities';
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface MatteCoverCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: string;
  show_position?: boolean;
  show_tilt?: boolean;
  show_speed?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  confirm_actions?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const FEATURE_OPEN = 1;
const FEATURE_CLOSE = 2;
const FEATURE_SET_POSITION = 4;
const FEATURE_STOP = 8;
const FEATURE_SET_TILT_POSITION = 128;

const FALLBACK_BLUE_RGB: [number, number, number] = [96, 165, 250];

const DEVICE_CLASS_ICONS: Record<string, { open: string; closed: string }> = {
  garage: { open: 'mdi:garage-open', closed: 'mdi:garage' },
  blind: { open: 'mdi:blinds-open', closed: 'mdi:blinds' },
  shade: { open: 'mdi:roller-shade', closed: 'mdi:roller-shade-closed' },
  curtain: { open: 'mdi:curtains', closed: 'mdi:curtains-closed' },
  shutter: { open: 'mdi:window-shutter-open', closed: 'mdi:window-shutter' },
  gate: { open: 'mdi:gate-open', closed: 'mdi:gate' },
  window: { open: 'mdi:window-open', closed: 'mdi:window-closed' },
  door: { open: 'mdi:door-open', closed: 'mdi:door-closed' },
  awning: { open: 'mdi:awning', closed: 'mdi:awning-outline' },
  damper: { open: 'mdi:valve-open', closed: 'mdi:valve-closed' },
};

function getCoverIcon(deviceClass: string | undefined, isOpenOrMoving: boolean): string {
  const pair = (deviceClass && DEVICE_CLASS_ICONS[deviceClass]) || DEVICE_CLASS_ICONS.shutter;
  return isOpenOrMoving ? pair.open : pair.closed;
}

function parsePercentage(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  const num = Number(raw);
  if (Number.isNaN(num)) return null;
  return Math.min(100, Math.max(0, Math.round(num)));
}

function clampPct(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

/** Dedicated minimalist matte card for Home Assistant `cover` entities. */
export class MatteCoverCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftPos: { state: true },
    _draftTilt: { state: true },
    _selectedSpeed: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteCoverCardConfig;
  declare private _draftPos: number | null;
  declare private _draftTilt: number | null;
  declare private _selectedSpeed: string | null;

  private _isDraggingPos = false;
  private _isDraggingTilt = false;
  private _lastEntityRefPos: unknown = null;
  private _lastEntityRefTilt: unknown = null;
  private _clearPosTimer: number | null = null;
  private _clearTiltTimer: number | null = null;
  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);

  private _isEntityUnavailable(): boolean {
    const state = this.hass?.states?.[this._config?.entity ?? '']?.state;
    return state === 'unavailable' || state === 'unknown';
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          'light',
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: 'more-info' }, this._config.entity, 'light');
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.entity,
        'medium',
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
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._draftPos = null;
    this._draftTilt = null;
    this._selectedSpeed = null;
  }

  static styles = [
    matteTokens,
    labeledPillSectionStyles,
    scheduleDialogStyles,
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
        gap: 14px;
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
        transform: scale(0.93);
      }
      .icon-circle {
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
      .icon-circle.moving {
        animation: mm-cover-pulse 1.8s var(--mm-ease) infinite;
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
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-block {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .slider-label {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--mm-muted);
        line-height: 1.2;
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
          transform: scale(1.12);
        }
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .actions {
        display: grid;
        gap: 8px;
      }
      .action-btn {
        appearance: none;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 0;
        padding: 10px 8px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12.5px;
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
        .action-btn:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .action-btn:not(:disabled):active {
        transform: scale(0.96);
      }
      .action-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .action-btn.moving {
        animation: mm-cover-pulse 1.8s var(--mm-ease) infinite;
      }
      .speed-pill {
        appearance: none;
        font-family: inherit;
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
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .speed-pill:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .speed-pill:not(:disabled):active {
        transform: scale(0.95);
      }
      .speed-pill:disabled {
        opacity: 0.45;
        cursor: default;
      }
      @keyframes mm-cover-pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.72;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.moving,
        .action-btn.moving {
          animation: none;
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
    this._clearTimers();
    this._ticker.clear();
  }

  private _clearTimers() {
    if (this._clearPosTimer !== null) {
      window.clearTimeout(this._clearPosTimer);
      this._clearPosTimer = null;
    }
    if (this._clearTiltTimer !== null) {
      window.clearTimeout(this._clearTiltTimer);
      this._clearTiltTimer = null;
    }
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (changedProps.has('hass') && this._config?.entity) {
      const currRef = this.hass?.states[this._config.entity];
      if (!this._isDraggingPos && this._draftPos !== null && currRef !== this._lastEntityRefPos) {
        this._draftPos = null;
      }
      if (!this._isDraggingTilt && this._draftTilt !== null && currRef !== this._lastEntityRefTilt) {
        this._draftTilt = null;
      }
      if (
        this._selectedSpeed !== null &&
        !this._getSupportedSpeeds().includes(this._selectedSpeed)
      ) {
        this._selectedSpeed = null;
      }
    }
  }

  setConfig(config: MatteCoverCardConfig) {
    if (!config.entity) throw new Error('Cover entity is required');
    if (this._config?.entity !== config.entity || config.show_speed === false) {
      this._selectedSpeed = null;
    }
    this._config = {
      ...config,
      accent: config.accent || 'blue',
      show_position: config.show_position ?? true,
      show_tilt: config.show_tilt ?? false,
      show_speed: config.show_speed ?? true,
    };
    this._ticker.sync(this._config.secondary_info);
  }

  public getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteCoverCardConfig {
    return {
      type: 'custom:matte-cover-card',
      entity: 'cover.living_room_blinds',
      name: 'Living Room Blinds',
      accent: 'blue',
      show_position: true,
      show_tilt: false,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
    ]);
  }

  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    this._schedule.syncHaTimer(this.hass, this._config?.entity);
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'cover' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Controls', 'mdi:tune-variant', [
          gridRow(
            { name: 'show_position', selector: { boolean: {} } },
            { name: 'show_tilt', selector: { boolean: {} } },
          ),
          gridRow(
            { name: 'show_speed', selector: { boolean: {} } },
            { name: 'show_schedule', selector: { boolean: {} } },
          ),
          { name: 'confirm_actions', selector: { boolean: {} } },
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          gridRow(
            {
              name: 'accent',
              selector: {
                select: {
                  options: ACCENT_OPTIONS,
                  mode: 'dropdown',
                },
              },
            },
            {
              name: 'secondary_info',
              selector: {
                select: {
                  options: SECONDARY_INFO_OPTIONS,
                  mode: 'dropdown',
                },
              },
            },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Cover Entity',
        show_position: 'Show Position Slider',
        show_tilt: 'Show Tilt Slider',
        show_speed: 'Show Speed Selector',
        show_schedule: 'Show Schedule Button',
        confirm_actions: 'Confirm Open / Close',
      }),
      computeHelper: makeHelperComputer({
        show_tilt: 'Shown only when the cover reports a tilt position.',
        show_speed: 'Shown only when the cover exposes supported_speeds (HA 2026.9+).',
        confirm_actions: 'Shows the inline frosted confirmation prompt before opening or closing (Stop stays instant).',
      }),
    };
  }

  private _getSupportedSpeeds(): string[] {
    const raw = this.hass?.states?.[this._config?.entity ?? '']?.attributes?.supported_speeds;
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((s): s is string => typeof s === 'string')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  private _getActiveSpeed(supportedSpeeds?: string[]): string | null {
    if (this._config?.show_speed === false) return null;
    const speeds = supportedSpeeds ?? this._getSupportedSpeeds();
    return this._selectedSpeed && speeds.includes(this._selectedSpeed)
      ? this._selectedSpeed
      : null;
  }

  private _toggleSpeed(speed: string) {
    this._selectedSpeed = this._selectedSpeed === speed ? null : speed;
    fireHaptic(this, 'selection');
  }

  private _callCoverAction(service: 'open_cover' | 'stop_cover' | 'close_cover') {
    const run = () => {
      const data: Record<string, any> = {};
      if (service === 'open_cover' || service === 'close_cover') {
        const activeSpeed = this._getActiveSpeed();
        if (activeSpeed !== null) data.speed = activeSpeed;
      }
      this._feedback.callService(
        this.hass,
        'cover',
        service,
        data,
        'light',
        { entity_id: this._config.entity },
      );
    };

    if (
      this._config.confirm_actions &&
      (service === 'open_cover' || service === 'close_cover')
    ) {
      const entity = this.hass?.states?.[this._config.entity];
      const displayName =
        this._config.name || entity?.attributes?.friendly_name || this._config.entity;
      const verb = service === 'open_cover' ? 'Open' : 'Close';
      this._feedback.requestConfirm(`${verb} ${displayName}?`, run);
      return;
    }

    run();
  }

  private _onPositionInput(e: Event) {
    this._isDraggingPos = true;
    this._draftPos = clampPct(Number((e.target as HTMLInputElement).value));
  }

  private _onPositionChange(e: Event) {
    const pct = clampPct(Number((e.target as HTMLInputElement).value));
    this._isDraggingPos = false;
    this._draftPos = pct;
    this._lastEntityRefPos = this.hass?.states[this._config.entity] ?? null;

    if (this._clearPosTimer !== null) {
      window.clearTimeout(this._clearPosTimer);
    }
    this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null;
      this._clearPosTimer = null;
    }, 1500);

    fireHaptic(this, 'light');
    const data: Record<string, any> = { position: pct };
    const activeSpeed = this._getActiveSpeed();
    if (activeSpeed !== null) data.speed = activeSpeed;
    const res = this.hass.callService(
      'cover',
      'set_cover_position',
      data,
      { entity_id: this._config.entity },
    );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftPos = null;
      });
    }
    this._feedback.track(res);
  }

  private _onTiltInput(e: Event) {
    this._isDraggingTilt = true;
    this._draftTilt = clampPct(Number((e.target as HTMLInputElement).value));
  }

  private _onTiltChange(e: Event) {
    const pct = clampPct(Number((e.target as HTMLInputElement).value));
    this._isDraggingTilt = false;
    this._draftTilt = pct;
    this._lastEntityRefTilt = this.hass?.states[this._config.entity] ?? null;

    if (this._clearTiltTimer !== null) {
      window.clearTimeout(this._clearTiltTimer);
    }
    this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null;
      this._clearTiltTimer = null;
    }, 1500);

    fireHaptic(this, 'light');
    const res = this.hass.callService(
      'cover',
      'set_cover_tilt_position',
      { tilt_position: pct },
      { entity_id: this._config.entity },
    );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftTilt = null;
      });
    }
    this._feedback.track(res);
  }

  private _renderSlider(opts: {
    label?: string;
    ariaLabel: string;
    pct: number;
    isDragging: boolean;
    available: boolean;
    interactive: boolean;
    accentRgb: [number, number, number];
    accentHex: string;
    onInput: (e: Event) => void;
    onChange: (e: Event) => void;
  }) {
    const {
      label,
      ariaLabel,
      pct,
      isDragging,
      available,
      interactive,
      accentRgb,
      accentHex,
      onInput,
      onChange,
    } = opts;

    const showFill = available && (pct > 0 || isDragging);
    const showThumb = available && interactive;

    const fillStyle = showFill
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${rgba(accentRgb, 0.6)} 0%, ${accentHex} 100%);box-shadow:0 0 12px ${rgba(accentRgb, 0.55)}, 0 0 24px ${rgba(accentRgb, 0.25)};`
      : 'width:0%;opacity:0;box-shadow:none;';

    return html`
      <div class="slider-block">
        ${label ? html`<div class="slider-label">${label}</div>` : ''}
        <div class="slider-wrap ${isDragging ? 'dragging' : ''}">
          <div
            class="mm-drag-bubble ${isDragging && available ? '' : 'hidden'}"
            style="${sliderBubbleVars(pct)}color:${accentTextColor(accentHex)};--mm-bubble-border:${rgba(accentRgb, 0.48)};--mm-bubble-glow:0 0 12px ${rgba(accentRgb, 0.22)};"
          >
            ${isDragging && available ? `${pct}%` : ''}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${fillStyle}></div>
            </div>
            <input
              type="range"
              class=${showThumb ? '' : 'hidden-thumb'}
              ?disabled=${!available || !interactive}
              min="0"
              max="100"
              step="1"
              .value=${String(pct)}
              aria-label=${ariaLabel}
              aria-valuetext=${`${pct}%`}
              style="--thumb-color:${accentHex};--thumb-glow:${rgba(accentRgb, 0.55)};"
              @input=${onInput}
              @change=${onChange}
            />
          </div>
        </div>
      </div>
    `;
  }

  private _formatStateLabel(
    state: string,
    isUnavailable: boolean,
    showPosition: boolean,
    livePosition: number | null,
    displayPosition: number,
  ): string {
    if (isUnavailable) {
      return state.charAt(0).toUpperCase() + state.slice(1);
    }
    const posSuffix =
      showPosition && livePosition !== null ? ` · ${displayPosition}%` : '';

    switch (state) {
      case 'open':
        return `Open${posSuffix}`;
      case 'closed':
        return 'Closed';
      case 'opening':
        return showPosition && livePosition !== null && displayPosition > 0 && displayPosition < 100
          ? `Opening · ${displayPosition}%`
          : 'Opening';
      case 'closing':
        return showPosition && livePosition !== null && displayPosition > 0 && displayPosition < 100
          ? `Closing · ${displayPosition}%`
          : 'Closing';
      default:
        return state ? state.charAt(0).toUpperCase() + state.slice(1) : 'Unknown';
    }
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const state = entity.state;
    const isUnavailable = state === 'unavailable' || state === 'unknown';
    const isMoving = state === 'opening' || state === 'closing';
    const isOpenOrMoving = state === 'open' || isMoving;

    const accentObj = ACCENTS[this._config.accent || 'blue'] || ACCENTS.blue;
    const accentRgb = parseRgb(accentObj.hex, FALLBACK_BLUE_RGB);
    const accentHex = rgbToHex(accentRgb);

    const rawFeatures = entity.attributes.supported_features;
    const hasFeatures = typeof rawFeatures === 'number';
    const supportsOpen = !hasFeatures || (rawFeatures & FEATURE_OPEN) !== 0;
    const supportsClose = !hasFeatures || (rawFeatures & FEATURE_CLOSE) !== 0;
    const supportsStop = !hasFeatures || (rawFeatures & FEATURE_STOP) !== 0;
    const supportsSetPosition = !hasFeatures || (rawFeatures & FEATURE_SET_POSITION) !== 0;
    const supportsSetTilt = !hasFeatures || (rawFeatures & FEATURE_SET_TILT_POSITION) !== 0;

    const livePos = parsePercentage(entity.attributes.current_position);
    const liveTilt = parsePercentage(entity.attributes.current_tilt_position);

    const showPositionCfg = this._config.show_position !== false;
    const positionSupported = livePos !== null || (hasFeatures && supportsSetPosition);
    const renderPositionSlider = showPositionCfg && positionSupported;
    const positionAvailable = !isUnavailable && (livePos !== null || this._draftPos !== null);
    const displayPos = this._draftPos ?? livePos ?? (state === 'open' ? 100 : 0);

    const showTiltCfg = Boolean(this._config.show_tilt);
    const renderTiltSlider = showTiltCfg && (liveTilt !== null || this._draftTilt !== null);
    const tiltAvailable = !isUnavailable && (liveTilt !== null || this._draftTilt !== null);
    const displayTilt = this._draftTilt ?? liveTilt ?? 0;

    const iconStyle = isOpenOrMoving ? activeIconStyle(accentRgb, accentHex) : '';

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const deviceClass = entity.attributes.device_class as string | undefined;
    const icon =
      this._config.icon ||
      entity.attributes.icon ||
      getCoverIcon(deviceClass, isOpenOrMoving);

    const stateLabel = this._formatStateLabel(
      state,
      isUnavailable,
      showPositionCfg,
      livePos,
      displayPos,
    );

    const activeBtnStyle = `background:${rgba(accentRgb, 0.16)};border-color:${rgba(accentRgb, 0.48)};color:${accentTextColor(accentHex)};box-shadow:0 0 12px ${rgba(accentRgb, 0.24)};`;
    const movingBtnStyle = `background:${rgba(accentRgb, 0.22)};border-color:${rgba(accentRgb, 0.6)};color:${accentTextColor(accentHex)};box-shadow:0 0 16px ${rgba(accentRgb, 0.36)};`;
    const settledCloseStyle = `background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);`;
    const readyStopStyle = `border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);`;

    const actionButtons: Array<{
      id: 'open' | 'stop' | 'close';
      label: string;
      icon: string;
      service: 'open_cover' | 'stop_cover' | 'close_cover';
      style: string;
      moving: boolean;
    }> = [];

    if (supportsOpen) {
      actionButtons.push({
        id: 'open',
        label: 'Open',
        icon: 'mdi:arrow-up',
        service: 'open_cover',
        style:
          state === 'opening'
            ? movingBtnStyle
            : state === 'open'
              ? activeBtnStyle
              : '',
        moving: state === 'opening',
      });
    }
    if (supportsStop) {
      actionButtons.push({
        id: 'stop',
        label: 'Stop',
        icon: 'mdi:stop',
        service: 'stop_cover',
        style: isMoving ? readyStopStyle : '',
        moving: false,
      });
    }
    if (supportsClose) {
      actionButtons.push({
        id: 'close',
        label: 'Close',
        icon: 'mdi:arrow-down',
        service: 'close_cover',
        style:
          state === 'closing'
            ? movingBtnStyle
            : state === 'closed'
              ? settledCloseStyle
              : '',
        moving: state === 'closing',
      });
    }

    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isTimeMode =
      (secMode === 'last-changed' || secMode === 'last-updated') &&
      secondaryText !== stateLabel;

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${hasHeaderAction ? 'interactive' : ''}"
          role=${hasHeaderAction ? 'button' : nothing}
          tabindex=${hasHeaderAction ? '0' : nothing}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${isMoving ? 'moving' : ''}" style=${iconStyle}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${(() => {
              const scheduleSubBadge = this._config.show_schedule
                ? this._schedule.renderSubtitleBadge({
                    disabled: isUnavailable,
                    hass: this.hass,
                    targetEntityId: this._config.entity,
                    hasPrefix: Boolean(secondaryText),
                    onOpen: () =>
                      this._schedule.openDialog({
                        minutes: 30,
                        action: isOpenOrMoving ? 'close' : 'open',
                        level: displayPos,
                      }),
                  })
                : nothing;
              return secondaryText || scheduleSubBadge !== nothing
                ? html`<div
                    class="sub"
                    style=${!isTimeMode && isOpenOrMoving ? `color:${accentTextColor(accentHex)};` : ''}
                  >
                    ${secondaryText}${scheduleSubBadge}
                  </div>`
                : '';
            })()}
          </div>
          ${renderPositionSlider && positionAvailable
            ? html`<div
                class="right-pct"
                style=${isOpenOrMoving ? `color:${accentTextColor(accentHex)};` : ''}
              >
                ${displayPos}%
              </div>`
            : ''}
          ${this._config.show_schedule
            ? this._schedule.renderButton({
                disabled: isUnavailable,
                hass: this.hass,
                targetEntityId: this._config.entity,
                feedback: this._feedback,
                onOpen: () =>
                  this._schedule.openDialog({
                    minutes: 30,
                    action: isOpenOrMoving ? 'close' : 'open',
                    level: displayPos,
                  }),
              })
            : nothing}
        </div>

        ${renderPositionSlider
          ? this._renderSlider({
              label: renderTiltSlider ? 'Position' : undefined,
              ariaLabel: 'Position',
              pct: displayPos,
              isDragging: this._isDraggingPos,
              available: positionAvailable,
              interactive: supportsSetPosition,
              accentRgb,
              accentHex,
              onInput: this._onPositionInput,
              onChange: this._onPositionChange,
            })
          : ''}

        ${renderTiltSlider
          ? this._renderSlider({
              label: 'Tilt',
              ariaLabel: 'Tilt position',
              pct: displayTilt,
              isDragging: this._isDraggingTilt,
              available: tiltAvailable,
              interactive: supportsSetTilt,
              accentRgb,
              accentHex,
              onInput: this._onTiltInput,
              onChange: this._onTiltChange,
            })
          : ''}

        ${(() => {
          const supportedSpeeds = this._getSupportedSpeeds();
          const showSpeeds = this._config.show_speed !== false && supportedSpeeds.length > 0;
          if (!showSpeeds) return nothing;
          const activeSpeed = this._getActiveSpeed(supportedSpeeds);
          return html`
            <div class="mm-pill-section" role="group" aria-label="Cover speed">
              <span class="mm-pill-label">
                <ha-icon icon="mdi:speedometer"></ha-icon>
                <span>Speed</span>
              </span>
              <div class="mm-pill-list">
                ${supportedSpeeds.map((speed) => {
                  const selected = activeSpeed === speed;
                  return html`
                    <button
                      type="button"
                      class="speed-pill"
                      ?disabled=${isUnavailable}
                      aria-pressed=${selected ? 'true' : 'false'}
                      style=${selected ? activeBtnStyle : ''}
                      @click=${() => this._toggleSpeed(speed)}
                    >
                      ${speed}
                    </button>
                  `;
                })}
              </div>
            </div>
          `;
        })()}

        ${actionButtons.length > 0
          ? html`
              <div
                class="actions"
                style="grid-template-columns:repeat(${actionButtons.length}, minmax(0, 1fr));"
              >
                ${actionButtons.map(
                  (btn) => html`
                    <button
                      type="button"
                      class="action-btn ${btn.moving ? 'moving' : ''}"
                      style=${isUnavailable ? '' : btn.style}
                      ?disabled=${isUnavailable}
                      aria-label=${btn.label}
                      @click=${() => this._callCoverAction(btn.service)}
                    >
                      <ha-icon icon=${btn.icon}></ha-icon>
                      <span>${btn.label}</span>
                    </button>
                  `,
                )}
              </div>
            `
          : ''}
      </div>
      ${this._config.show_schedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: this._config.entity,
            title: `Schedule ${name}`,
            actions: [
              { value: 'close', label: 'Close' },
              { value: 'open', label: 'Open' },
              { value: 'stop', label: 'Stop' },
              ...(supportsSetPosition ? [{ value: 'set_position', label: 'Set Position' }] : []),
            ],
            levelLabel: supportsSetPosition ? 'Position (%)' : undefined,
            levelMin: 0,
            levelMax: 100,
            levelStep: 1,
            showLevelForActions: ['set_position'],
            onSubmit: ({ minutes, action, level }) => {
              const label =
                action === 'set_position'
                  ? `Position ${Math.round(level)}%`
                  : action === 'open'
                    ? 'Open'
                    : action === 'stop'
                      ? 'Stop'
                      : 'Close';
              const activeSpeed = this._getActiveSpeed();
              const data: Record<string, any> = {};
              let service = 'close_cover';
              if (action === 'set_position') {
                service = 'set_cover_position';
                data.position = Math.min(100, Math.max(0, Math.round(level)));
                if (activeSpeed !== null) data.speed = activeSpeed;
              } else {
                service =
                  action === 'open'
                    ? 'open_cover'
                    : action === 'stop'
                      ? 'stop_cover'
                      : 'close_cover';
                if (
                  activeSpeed !== null &&
                  (service === 'open_cover' || service === 'close_cover')
                ) {
                  data.speed = activeSpeed;
                }
              }
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: this._config.entity,
                aliasName: name,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps: [
                  {
                    action: `cover.${service}`,
                    target: { entity_id: this._config.entity },
                    ...(Object.keys(data).length > 0 ? { data } : {}),
                  },
                ],
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement('matte-cover-card', MatteCoverCard);
