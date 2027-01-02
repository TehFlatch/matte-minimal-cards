import { LitElement, html, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ActionConfig,
  activeIconStyle,
  fireMoreInfo,
  HomeAssistant,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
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
import { defineCustomElement } from '../utils/entities';
import { formatDurationSeconds } from '../utils/time';
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export type AlarmArmState =
  | 'armed_home'
  | 'armed_away'
  | 'armed_night'
  | 'armed_vacation'
  | 'armed_custom_bypass';

export type AlarmKeypadMode = 'auto' | 'always' | 'never';

export interface MatteAlarmCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  states?: AlarmArmState[];
  keypad_mode?: AlarmKeypadMode;
  show_keypad?: boolean;
  monitored_sensors?: string[];
  confirm_actions?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface PendingAlarmAction {
  service: string;
  label: string;
  targetState?: AlarmArmState;
}

const FEATURE_ARM_HOME = 1;
const FEATURE_ARM_AWAY = 2;
const FEATURE_ARM_NIGHT = 4;
const FEATURE_ARM_CUSTOM_BYPASS = 16;
const FEATURE_ARM_VACATION = 32;

const DISARMED_RGB: [number, number, number] = [52, 211, 153];
const AMBER_RGB: [number, number, number] = [245, 158, 11];
const BLUE_RGB: [number, number, number] = [96, 165, 250];
const CYAN_RGB: [number, number, number] = [56, 189, 248];
const RED_RGB: [number, number, number] = [248, 113, 113];

interface ArmModeMeta {
  state: AlarmArmState;
  featureBit: number;
  label: string;
  statusLabel: string;
  service: string;
  icon: string;
  shieldIcon: string;
  rgb: [number, number, number];
}

const ARM_MODES: ArmModeMeta[] = [
  {
    state: 'armed_home',
    featureBit: FEATURE_ARM_HOME,
    label: 'Home',
    statusLabel: 'Armed Home',
    service: 'alarm_arm_home',
    icon: 'mdi:home',
    shieldIcon: 'mdi:shield-home',
    rgb: BLUE_RGB,
  },
  {
    state: 'armed_away',
    featureBit: FEATURE_ARM_AWAY,
    label: 'Away',
    statusLabel: 'Armed Away',
    service: 'alarm_arm_away',
    icon: 'mdi:shield-lock',
    shieldIcon: 'mdi:shield-lock',
    rgb: AMBER_RGB,
  },
  {
    state: 'armed_night',
    featureBit: FEATURE_ARM_NIGHT,
    label: 'Night',
    statusLabel: 'Armed Night',
    service: 'alarm_arm_night',
    icon: 'mdi:weather-night',
    shieldIcon: 'mdi:shield-moon',
    rgb: BLUE_RGB,
  },
  {
    state: 'armed_vacation',
    featureBit: FEATURE_ARM_VACATION,
    label: 'Vacation',
    statusLabel: 'Armed Vacation',
    service: 'alarm_arm_vacation',
    icon: 'mdi:airplane',
    shieldIcon: 'mdi:shield-airplane',
    rgb: CYAN_RGB,
  },
  {
    state: 'armed_custom_bypass',
    featureBit: FEATURE_ARM_CUSTOM_BYPASS,
    label: 'Custom',
    statusLabel: 'Armed Custom',
    service: 'alarm_arm_custom_bypass',
    icon: 'mdi:tune-variant',
    shieldIcon: 'mdi:shield-star',
    rgb: AMBER_RGB,
  },
];

const ARM_MODE_MAP = new Map<string, ArmModeMeta>(ARM_MODES.map((m) => [m.state, m]));

const KEYPAD_KEYS: Array<{ value: string; label: string; kind: 'digit' | 'clear' | 'backspace' }> = [
  { value: '1', label: '1', kind: 'digit' },
  { value: '2', label: '2', kind: 'digit' },
  { value: '3', label: '3', kind: 'digit' },
  { value: '4', label: '4', kind: 'digit' },
  { value: '5', label: '5', kind: 'digit' },
  { value: '6', label: '6', kind: 'digit' },
  { value: '7', label: '7', kind: 'digit' },
  { value: '8', label: '8', kind: 'digit' },
  { value: '9', label: '9', kind: 'digit' },
  { value: 'clear', label: 'Clear', kind: 'clear' },
  { value: '0', label: '0', kind: 'digit' },
  { value: 'backspace', label: 'Backspace', kind: 'backspace' },
];

function formatStateLabel(state: string): string {
  return state
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

interface StateVisual {
  rgb: [number, number, number] | null;
  icon: string;
  label: string;
  pulse: 'amber' | 'red' | null;
  isArmed: boolean;
}

function getStateVisual(state: string): StateVisual {
  if (state === 'disarmed') {
    return {
      rgb: DISARMED_RGB,
      icon: 'mdi:shield-check',
      label: 'Disarmed',
      pulse: null,
      isArmed: false,
    };
  }
  if (state === 'arming' || state === 'pending') {
    return {
      rgb: AMBER_RGB,
      icon: 'mdi:shield-sync',
      label: state === 'arming' ? 'Arming' : 'Pending',
      pulse: 'amber',
      isArmed: true,
    };
  }
  if (state === 'triggered') {
    return {
      rgb: RED_RGB,
      icon: 'mdi:shield-alert',
      label: 'Triggered',
      pulse: 'red',
      isArmed: true,
    };
  }
  const armed = ARM_MODE_MAP.get(state);
  if (armed) {
    return {
      rgb: armed.rgb,
      icon: armed.shieldIcon,
      label: armed.statusLabel,
      pulse: null,
      isArmed: true,
    };
  }
  if (state === 'unavailable' || state === 'unknown') {
    return {
      rgb: null,
      icon: 'mdi:shield-off-outline',
      label: formatStateLabel(state),
      pulse: null,
      isArmed: false,
    };
  }
  return {
    rgb: BLUE_RGB,
    icon: 'mdi:shield',
    label: formatStateLabel(state),
    pulse: null,
    isArmed: false,
  };
}

/** Dedicated minimalist matte card for Home Assistant `alarm_control_panel` entities. */
export class MatteAlarmCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _code: { state: true },
    _keypadHighlight: { state: true },
    _keypadOpen: { state: true },
    _pendingAction: { state: true },
    _pinError: { state: true },
    _countdownNow: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteAlarmCardConfig;
  declare private _code: string;
  declare private _keypadHighlight: boolean;
  declare private _keypadOpen: boolean;
  declare private _pendingAction: PendingAlarmAction | null;
  declare private _pinError: string | null;
  declare private _countdownNow: number;

  private _highlightTimer: number | null = null;
  private _pinErrorTimer: number | null = null;
  private _countdownTimer: number | null = null;
  private _countdownStateKey = '';
  private _countdownStartMs = 0;
  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);

  private _isEntityUnavailable(): boolean {
    const state = this.hass?.states?.[this._config?.entity ?? '']?.state;
    return state === 'unavailable' || state === 'unknown';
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
    this._code = '';
    this._keypadHighlight = false;
    this._keypadOpen = false;
    this._pendingAction = null;
    this._pinError = null;
    this._countdownNow = Date.now();
  }

  static styles = [
    matteTokens,
    css`
      @keyframes pulse-amber {
        0%,
        100% {
          box-shadow: 0 0 12px rgba(245, 158, 11, 0.28);
        }
        50% {
          box-shadow: 0 0 22px rgba(245, 158, 11, 0.62);
        }
      }
      @keyframes pulse-red {
        0%,
        100% {
          box-shadow: 0 0 14px rgba(248, 113, 113, 0.35);
        }
        50% {
          box-shadow: 0 0 26px rgba(248, 113, 113, 0.78);
        }
      }
      @keyframes dot-pulse {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.45;
          transform: scale(0.82);
        }
      }
      @keyframes keypad-nudge {
        0%,
        100% {
          transform: translateX(0);
        }
        20% {
          transform: translateX(-4px);
        }
        40% {
          transform: translateX(4px);
        }
        60% {
          transform: translateX(-3px);
        }
        80% {
          transform: translateX(2px);
        }
      }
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
      .header.interactive:focus-visible {
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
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
      .icon-circle.pulse-amber {
        animation: pulse-amber 1.6s var(--mm-ease) infinite;
      }
      .icon-circle.pulse-red {
        animation: pulse-red 1s var(--mm-ease) infinite;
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
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.3;
        margin-top: 2px;
      }
      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .status-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: currentColor;
        flex-shrink: 0;
      }
      .status-dot.pulse-amber {
        animation: dot-pulse 1.4s var(--mm-ease) infinite;
      }
      .status-dot.pulse-red {
        animation: dot-pulse 0.9s var(--mm-ease) infinite;
      }
      .actions {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(68px, 1fr));
        gap: 8px;
      }
      .mode-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 10px 6px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .mode-btn:hover:not(:disabled) {
          color: var(--mm-text);
          border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
        }
      }
      .mode-btn:active:not(:disabled) {
        transform: scale(0.95);
      }
      .mode-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .countdown-wrap {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .countdown-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 600;
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
        font-variant-numeric: tabular-nums;
      }
      .countdown-track {
        height: 6px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        overflow: hidden;
      }
      .countdown-fill {
        height: 100%;
        border-radius: var(--mm-radius-pill);
        background: linear-gradient(90deg, rgba(245, 158, 11, 0.7), #f59e0b);
        box-shadow: 0 0 10px rgba(245, 158, 11, 0.55);
        transition: width 0.25s linear;
      }
      .countdown-fill.indeterminate {
        width: 45%;
        animation: countdown-slide 1.4s ease-in-out infinite;
      }
      @keyframes countdown-slide {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(240%); }
      }
      .open-sensors {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 9px 11px;
        border-radius: var(--mm-radius-tile);
        background: color-mix(in srgb, #f59e0b 9%, var(--mm-bg-inner));
        border: 1px solid rgba(245, 158, 11, 0.35);
      }
      .open-sensors-head {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
        --mdc-icon-size: 15px;
      }
      .open-sensors-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .sensor-chip {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg);
        border: 1px solid rgba(245, 158, 11, 0.32);
        color: var(--mm-text);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        --mdc-icon-size: 13px;
        transition:
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .sensor-chip:active {
        transform: scale(0.95);
      }
      .keypad-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: var(--mm-radius-tile);
        background: color-mix(in srgb, var(--mm-bg-inner) 72%, var(--mm-bg));
        border: 1px solid var(--mm-border);
        animation: mm-fade-in 0.16s var(--mm-ease);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease);
      }
      .keypad-wrap.highlight {
        border-color: rgba(245, 158, 11, 0.72);
        box-shadow: 0 0 18px rgba(245, 158, 11, 0.28);
        animation: keypad-nudge 0.24s var(--mm-ease);
      }
      .keypad-wrap.pin-error {
        border-color: rgba(248, 113, 113, 0.75);
        box-shadow: 0 0 18px rgba(248, 113, 113, 0.28);
        animation: keypad-nudge 0.24s var(--mm-ease);
      }
      .keypad-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
      }
      .keypad-close {
        appearance: none;
        font-family: inherit;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        border: 1px solid var(--mm-border);
        background: var(--mm-bg);
        color: var(--mm-muted);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        --mdc-icon-size: 16px;
        transition:
          color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .keypad-close:hover {
          color: var(--mm-text);
        }
      }
      .keypad-close:active {
        transform: scale(0.92);
      }
      .pin-display {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 4px 10px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .keypad-wrap.highlight .pin-display {
        border-color: rgba(245, 158, 11, 0.6);
      }
      .keypad-wrap.pin-error .pin-display {
        border-color: rgba(248, 113, 113, 0.65);
      }
      .pin-placeholder {
        font-size: 12px;
        font-weight: 500;
        color: var(--mm-subtle);
        letter-spacing: 0.02em;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .keypad-wrap.highlight .pin-placeholder {
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
      }
      .keypad-wrap.pin-error .pin-placeholder {
        color: color-mix(in srgb, var(--mm-error) 85%, var(--mm-text));
      }
      .pin-text-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .pin-text-input {
        flex: 1;
        min-width: 0;
        height: 38px;
        padding: 0 12px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 14px;
        font-family: inherit;
        outline: none;
        box-sizing: border-box;
      }
      .pin-text-input:focus {
        border-color: color-mix(in srgb, var(--mm-text) 35%, transparent);
      }
      .keypad-submit {
        appearance: none;
        font-family: inherit;
        height: 38px;
        padding: 0 14px;
        border-radius: var(--mm-radius-btn);
        background: rgba(52, 211, 153, 0.18);
        border: 1px solid rgba(52, 211, 153, 0.45);
        color: color-mix(in srgb, #34d399 82%, var(--mm-text));
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        white-space: nowrap;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .keypad-submit:active:not(:disabled) {
        transform: scale(0.96);
      }
      .keypad-submit:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .pin-error-msg {
        font-size: 11.5px;
        font-weight: 600;
        color: color-mix(in srgb, var(--mm-error) 85%, var(--mm-text));
        text-align: center;
      }
      .pin-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--mm-text);
        box-shadow: 0 0 8px color-mix(in srgb, var(--mm-text) 45%, transparent);
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .keypad-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }
      .key-btn {
        height: 40px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 16px;
        font-weight: 600;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .key-btn.utility {
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
      }
      @media (hover: hover) and (pointer: fine) {
        .key-btn:hover:not(:disabled) {
          background: color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));
          border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
        }
      }
      @media (hover: hover) and (pointer: fine) {
        .key-btn.utility:hover:not(:disabled) {
          color: var(--mm-text);
        }
      }
      .key-btn:active:not(:disabled) {
        transform: scale(0.94);
      }
      .key-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.pulse-amber,
        .icon-circle.pulse-red,
        .status-dot.pulse-amber,
        .status-dot.pulse-red,
        .keypad-wrap.highlight,
        .keypad-wrap.pin-error,
        .countdown-fill.indeterminate {
          animation: none;
        }
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._ticker.sync(this._config?.secondary_info);
    this._syncCountdownTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.clear();
    this._feedback.clear();
    this._ticker.clear();
    if (this._highlightTimer !== null) {
      window.clearTimeout(this._highlightTimer);
      this._highlightTimer = null;
    }
    if (this._pinErrorTimer !== null) {
      window.clearTimeout(this._pinErrorTimer);
      this._pinErrorTimer = null;
    }
    if (this._countdownTimer !== null) {
      window.clearInterval(this._countdownTimer);
      this._countdownTimer = null;
    }
  }

  willUpdate() {
    const entity = this.hass?.states?.[this._config?.entity ?? ''];
    const state = entity?.state || '';
    const isCounting = state === 'arming' || state === 'pending';

    if (isCounting) {
      const stateKey = `${state}:${entity?.last_changed || ''}`;
      if (stateKey !== this._countdownStateKey) {
        this._countdownStateKey = stateKey;
        const parsed = entity?.last_changed ? Date.parse(entity.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(parsed) ? parsed : Date.now();
        this._countdownNow = Date.now();
      }
    } else {
      this._countdownStateKey = '';
    }

    if (
      this._pendingAction &&
      ((this._pendingAction.service === 'alarm_disarm' && state === 'disarmed') ||
        (this._pendingAction.targetState && state === this._pendingAction.targetState))
    ) {
      this._pendingAction = null;
      this._code = '';
      this._pinError = null;
      this._keypadHighlight = false;
      if (this._resolveKeypadMode() === 'auto') {
        this._keypadOpen = false;
      }
    }
  }

  updated() {
    this._syncCountdownTimer();
  }

  private _syncCountdownTimer() {
    const entity = this.hass?.states?.[this._config?.entity ?? ''];
    const state = entity?.state || '';
    const isCounting = state === 'arming' || state === 'pending';

    if (isCounting && this.isConnected) {
      const stateKey = `${state}:${entity?.last_changed || ''}`;
      if (stateKey !== this._countdownStateKey) {
        this._countdownStateKey = stateKey;
        const parsed = entity?.last_changed ? Date.parse(entity.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(parsed) ? parsed : Date.now();
        this._countdownNow = Date.now();
      }
      if (this._countdownTimer === null) {
        this._countdownTimer = window.setInterval(() => {
          this._countdownNow = Date.now();
        }, 250);
      }
    } else {
      this._countdownStateKey = '';
      if (this._countdownTimer !== null) {
        window.clearInterval(this._countdownTimer);
        this._countdownTimer = null;
      }
    }
  }

  private _resolveKeypadMode(): AlarmKeypadMode {
    if (
      this._config?.keypad_mode === 'auto' ||
      this._config?.keypad_mode === 'always' ||
      this._config?.keypad_mode === 'never'
    ) {
      return this._config.keypad_mode;
    }
    if (this._config?.show_keypad === false) return 'never';
    if (this._config?.show_keypad === true) return 'always';
    return 'auto';
  }

  setConfig(config: MatteAlarmCardConfig) {
    if (!config.entity) throw new Error('Alarm entity is required');
    this._config = { ...config };
    this._code = '';
    this._keypadOpen = false;
    this._pendingAction = null;
    this._pinError = null;
    this._ticker.sync(this._config.secondary_info);
    this._syncCountdownTimer();
  }

  getCardSize() {
    return this._resolveKeypadMode() === 'always' ? 5 : 2;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteAlarmCardConfig {
    return {
      type: 'custom:matte-alarm-card',
      entity: 'alarm_control_panel.home_alarm',
      name: 'Home Alarm',
      keypad_mode: 'auto',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'alarm_control_panel' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Security & Keypad', 'mdi:shield-lock-outline', [
          {
            name: 'keypad_mode',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: 'auto', label: 'Auto (Expand on Demand)' },
                  { value: 'always', label: 'Always Visible' },
                  { value: 'never', label: 'Never (Use More-Info)' },
                ],
              },
            },
          },
          {
            name: 'states',
            selector: {
              select: {
                multiple: true,
                mode: 'list',
                options: [
                  { value: 'armed_home', label: 'Armed Home' },
                  { value: 'armed_away', label: 'Armed Away' },
                  { value: 'armed_night', label: 'Armed Night' },
                  { value: 'armed_vacation', label: 'Armed Vacation' },
                  { value: 'armed_custom_bypass', label: 'Armed Custom Bypass' },
                ],
              },
            },
          },
          {
            name: 'monitored_sensors',
            selector: { entity: { multiple: true } },
          },
          {
            name: 'confirm_actions',
            selector: { boolean: {} },
          },
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          {
            name: 'secondary_info',
            selector: {
              select: {
                options: SECONDARY_INFO_OPTIONS,
                mode: 'dropdown',
              },
            },
          },
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Alarm Entity',
        states: 'Arming Modes',
        keypad_mode: 'PIN Keypad Mode',
        monitored_sensors: 'Monitored Open Sensors',
        confirm_actions: 'Confirm Arm / Disarm',
      }),
      computeHelper: makeHelperComputer({
        states: 'Leave empty to auto-detect modes from supported_features.',
        keypad_mode: 'Auto stays collapsed until a PIN-protected action is tapped.',
        monitored_sensors: 'Shows a warning strip before arming if any sensor is open.',
        confirm_actions: 'Shows the inline frosted confirmation prompt before arming or disarming without a PIN.',
      }),
    };
  }

  private _getSupportedModes(featuresRaw: unknown): ArmModeMeta[] {
    const configured = this._config.states;
    if (Array.isArray(configured) && configured.length > 0) {
      const custom = configured
        .map((s) => ARM_MODE_MAP.get(s))
        .filter((m): m is ArmModeMeta => Boolean(m));
      if (custom.length > 0) return custom;
    }

    const features = Number(featuresRaw);
    if (Number.isFinite(features) && features > 0) {
      const derived = ARM_MODES.filter((m) => (features & m.featureBit) !== 0);
      if (derived.length > 0) return derived;
    }

    return ARM_MODES.filter(
      (m) => m.state === 'armed_home' || m.state === 'armed_away',
    );
  }

  private _triggerKeypadHighlight() {
    this._keypadHighlight = false;
    if (this._highlightTimer !== null) {
      window.clearTimeout(this._highlightTimer);
    }
    requestAnimationFrame(() => {
      this._keypadHighlight = true;
      this._highlightTimer = window.setTimeout(() => {
        this._keypadHighlight = false;
        this._highlightTimer = null;
      }, 950);
    });
  }

  private _triggerPinError(message: string) {
    this._pinError = null;
    if (this._pinErrorTimer !== null) {
      window.clearTimeout(this._pinErrorTimer);
    }
    fireHaptic(this, 'failure');
    requestAnimationFrame(() => {
      this._pinError = message;
      this._pinErrorTimer = window.setTimeout(() => {
        this._pinError = null;
        this._pinErrorTimer = null;
      }, 3000);
    });
  }

  private _closeKeypad() {
    this._code = '';
    this._pendingAction = null;
    this._keypadOpen = false;
    this._keypadHighlight = false;
    this._pinError = null;
  }

  private _onKeyPress(kind: 'digit' | 'clear' | 'backspace', value: string) {
    fireHaptic(this, 'selection');
    this._keypadHighlight = false;
    this._pinError = null;
    if (kind === 'clear') {
      this._code = '';
      return;
    }
    if (kind === 'backspace') {
      this._code = this._code.slice(0, -1);
      return;
    }
    if (this._code.length < 16) {
      this._code += value;
    }
  }

  private _submitAlarmService(
    service: string,
    codeFormat: unknown,
    hadCode: boolean,
  ) {
    fireHaptic(this, 'medium');
    const payload: Record<string, unknown> = {};
    if (this._code.length > 0) {
      payload.code = this._code;
    }

    const keypadMode = this._resolveKeypadMode();
    this._code = '';
    this._keypadHighlight = false;
    this._pinError = null;

    let res: Promise<void> | void;
    try {
      res = this.hass.callService('alarm_control_panel', service, payload, {
        entity_id: this._config.entity,
      });
    } catch {
      this._feedback.triggerError();
      if (hadCode) {
        this._triggerPinError(codeFormat === 'text' ? 'Invalid code' : 'Invalid PIN');
      }
      return;
    }

    this._feedback.track(res);
    if (res && typeof (res as Promise<any>).then === 'function') {
      (res as Promise<any>).then(
        () => {
          this._pendingAction = null;
          if (keypadMode === 'auto') {
            this._keypadOpen = false;
          }
        },
        () => {
          if (hadCode) {
            if (keypadMode === 'auto') {
              this._keypadOpen = true;
            }
            this._triggerPinError(codeFormat === 'text' ? 'Invalid code' : 'Invalid PIN');
          }
        },
      );
    } else {
      this._pendingAction = null;
      if (keypadMode === 'auto') {
        this._keypadOpen = false;
      }
    }
  }

  private _handleAction(
    service: string,
    label: string,
    hasInlineCode: boolean,
    keypadMode: AlarmKeypadMode,
    codeFormat: unknown,
    codeArmRequired: boolean,
    currentState: string,
    targetState?: AlarmArmState,
  ) {
    if (currentState === 'unavailable' || currentState === 'unknown') return;
    if (targetState && currentState === targetState) return;

    const isDisarm = service === 'alarm_disarm';
    const requiresCode = isDisarm
      ? hasInlineCode
      : codeArmRequired && hasInlineCode;

    if (requiresCode && this._code.length === 0) {
      if (keypadMode === 'never') {
        fireHaptic(this, 'medium');
        fireMoreInfo(this, this._config.entity);
        return;
      }
      if (keypadMode === 'auto' && !this._keypadOpen) {
        fireHaptic(this, 'selection');
        this._pendingAction = { service, label, targetState };
        this._keypadOpen = true;
        this._pinError = null;
        this.updateComplete.then(() => {
          const textInput = this.renderRoot.querySelector('.pin-text-input') as HTMLInputElement | null;
          if (textInput) textInput.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== service) {
        fireHaptic(this, 'selection');
        this._pendingAction = { service, label, targetState };
        this._pinError = null;
        return;
      }
      this._pendingAction = { service, label, targetState };
      fireHaptic(this, 'warning');
      this._triggerKeypadHighlight();
      return;
    }

    if (!requiresCode && this._code.length === 0 && this._config.confirm_actions) {
      this._feedback.requestConfirm(`${label}?`, () => {
        this._submitAlarmService(service, codeFormat, false);
      });
      return;
    }

    this._submitAlarmService(service, codeFormat, this._code.length > 0 || requiresCode);
  }

  private _onCardKeyDown(
    e: KeyboardEvent,
    keypadVisible: boolean,
    isTextFormat: boolean,
    codeFormat: unknown,
    state: string,
  ) {
    if (!keypadVisible || isTextFormat) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

    if (e.key >= '0' && e.key <= '9') {
      e.preventDefault();
      this._onKeyPress('digit', e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      this._onKeyPress('backspace', '');
    } else if (e.key === 'Escape') {
      e.preventDefault();
      fireHaptic(this, 'light');
      this._closeKeypad();
    } else if (e.key === 'Enter' && this._code.length > 0) {
      if (target?.closest('.keypad-close, .sensor-chip, .header, .key-btn.utility')) {
        return;
      }
      const modeBtn = target?.closest('.mode-btn') as HTMLElement | null;
      const btnService = modeBtn?.dataset?.service;
      if (btnService && this._pendingAction && btnService !== this._pendingAction.service) {
        return;
      }
      const targetService =
        this._pendingAction?.service || (state !== 'disarmed' ? 'alarm_disarm' : null);
      if (targetService) {
        e.preventDefault();
        this._submitAlarmService(targetService, codeFormat, true);
      }
    }
  }

  private _collectOpenSensors(entity: { attributes: Record<string, any> }): {
    items: Array<{ id: string; name: string; icon: string }>;
    fromAttr: boolean;
  } {
    const ids: string[] = [];
    const seen = new Set<string>();
    let fromAttr = false;

    const addId = (id: string) => {
      if (!id || seen.has(id)) return;
      seen.add(id);
      ids.push(id);
    };

    const rawOpen = entity.attributes.open_sensors;
    if (Array.isArray(rawOpen)) {
      for (const item of rawOpen) {
        if (typeof item === 'string' && item.trim()) {
          fromAttr = true;
          addId(item.trim());
        }
      }
    } else if (rawOpen && typeof rawOpen === 'object') {
      for (const key of Object.keys(rawOpen)) {
        if (key.trim()) {
          fromAttr = true;
          addId(key.trim());
        }
      }
    }

    for (const id of this._config.monitored_sensors ?? []) {
      const st = this.hass.states[id];
      if (!st) continue;
      const s = String(st.state ?? '').toLowerCase();
      const domain = id.split('.')[0];
      const isOpen =
        domain === 'binary_sensor'
          ? s === 'on'
          : domain === 'cover'
            ? s === 'open' || s === 'opening'
            : domain === 'lock'
              ? s === 'unlocked' || s === 'jammed'
              : s === 'on' || s === 'open';
      if (isOpen) addId(id);
    }

    const items = ids.map((id) => {
      const st = this.hass.states[id];
      const dc = String(st?.attributes?.device_class || '').toLowerCase();
      const fallbackIcon =
        dc === 'window'
          ? 'mdi:window-open-variant'
          : dc === 'garage_door'
            ? 'mdi:garage-open'
            : id.startsWith('lock.')
              ? 'mdi:lock-open-variant'
              : 'mdi:door-open';
      return {
        id,
        name: st?.attributes?.friendly_name || id,
        icon: st?.attributes?.icon || fallbackIcon,
      };
    });

    return { items, fromAttr };
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const state = entity.state || 'unknown';
    const isUnavailable = state === 'unavailable' || state === 'unknown';
    const visual = getStateVisual(state);
    const activeHex = visual.rgb ? rgbToHex(visual.rgb) : '';
    const activeTextCol = activeHex
      ? `color-mix(in srgb, ${activeHex} 82%, var(--mm-text))`
      : '';

    const cardStyle =
      state === 'triggered'
        ? `border-color:${rgba(RED_RGB, 0.55)};box-shadow:0 0 22px ${rgba(RED_RGB, 0.22)};`
        : visual.isArmed && visual.rgb
          ? `border-color:${rgba(visual.rgb, 0.34)};box-shadow:0 0 18px ${rgba(visual.rgb, 0.14)};`
          : '';

    const iconStyle = visual.rgb ? activeIconStyle(visual.rgb, activeTextCol) : '';

    const badgeStyle = visual.rgb
      ? `background:${rgba(visual.rgb, 0.14)};border-color:${rgba(visual.rgb, 0.38)};color:${activeTextCol};`
      : '';

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const icon = this._config.icon || visual.icon;

    const nextStateRaw = entity.attributes.next_state;
    const changedByRaw = entity.attributes.changed_by;
    const defaultSubtitle =
      state === 'arming' && typeof nextStateRaw === 'string' && nextStateRaw
        ? `Next: ${formatStateLabel(nextStateRaw)}`
        : typeof changedByRaw === 'string' && changedByRaw.trim()
          ? `By ${changedByRaw.trim()}`
          : '';
    const subtitle = formatSecondaryInfo(
      entity,
      this._config.secondary_info,
      defaultSubtitle,
    );

    const codeFormat = entity.attributes.code_format;
    const codeArmRequired = Boolean(entity.attributes.code_arm_required);
    const isTextFormat = codeFormat === 'text';
    const hasNumericCode =
      codeFormat === 'number' || (codeArmRequired && !isTextFormat);
    const hasInlineCode = hasNumericCode || isTextFormat;
    const keypadMode = this._resolveKeypadMode();
    const keypadVisible =
      !isUnavailable &&
      hasInlineCode &&
      (keypadMode === 'always' || (keypadMode === 'auto' && this._keypadOpen));

    const modes = this._getSupportedModes(entity.attributes.supported_features);
    const showDisarm = !isUnavailable && state !== 'disarmed';

    const isCounting = state === 'arming' || state === 'pending';
    const delayCandidates =
      state === 'pending'
        ? [entity.attributes.delay, entity.attributes.delay_time, entity.attributes.arming_time]
        : [entity.attributes.delay, entity.attributes.arming_time, entity.attributes.delay_time];
    let totalDelaySec: number | null = null;
    for (const candidate of delayCandidates) {
      if (candidate === null || candidate === undefined || candidate === '') continue;
      const n = Number(candidate);
      if (Number.isFinite(n) && n > 0) {
        totalDelaySec = n;
        break;
      }
    }
    const elapsedSec = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1000);
    const remainingSec =
      totalDelaySec !== null ? Math.max(0, Math.ceil(totalDelaySec - elapsedSec)) : null;
    const remainingPct =
      totalDelaySec !== null
        ? Math.min(100, Math.max(0, ((totalDelaySec - elapsedSec) / totalDelaySec) * 100))
        : null;

    const { items: openSensors, fromAttr: hasAlarmoOpen } =
      this._collectOpenSensors(entity);
    const showOpenSensors =
      !isUnavailable && openSensors.length > 0 && (state === 'disarmed' || hasAlarmoOpen);

    const pulseClass = visual.pulse ? `pulse-${visual.pulse}` : '';

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    const submitService =
      this._pendingAction?.service || (state !== 'disarmed' ? 'alarm_disarm' : null);
    const submitLabel =
      this._pendingAction?.label || (state !== 'disarmed' ? 'Disarm' : 'Confirm');

    return html`
      <div
        class="card ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
        style=${cardStyle}
        @keydown=${(e: KeyboardEvent) =>
          this._onCardKeyDown(e, keypadVisible, isTextFormat, codeFormat, state)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${hasHeaderAction ? 'interactive' : ''}"
          role=${hasHeaderAction ? 'button' : nothing}
          tabindex=${hasHeaderAction ? '0' : nothing}
          aria-label=${hasHeaderAction ? `${name}: ${visual.label}. Open details` : nothing}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${pulseClass}" style=${iconStyle}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${subtitle ? html`<div class="sub">${subtitle}</div>` : ''}
          </div>
          <div class="status-badge" style=${badgeStyle}>
            <span class="status-dot ${pulseClass}"></span>
            <span>${visual.label}</span>
          </div>
        </div>

        ${isCounting
          ? html`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${state === 'arming' ? 'Arming' : 'Entry delay'}</span>
                  <span>
                    ${remainingSec !== null
                      ? formatDurationSeconds(remainingSec)
                      : 'In progress…'}
                  </span>
                </div>
                <div class="countdown-track">
                  <div
                    class="countdown-fill ${remainingPct === null ? 'indeterminate' : ''}"
                    style=${remainingPct !== null ? `width:${remainingPct.toFixed(1)}%;` : ''}
                  ></div>
                </div>
              </div>
            `
          : ''}

        ${showOpenSensors
          ? html`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${openSensors.length} open ${openSensors.length === 1 ? 'sensor' : 'sensors'}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${openSensors.map(
                    (s) => html`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
                          fireHaptic(this, 'light');
                          fireMoreInfo(this, s.id);
                        }}
                      >
                        <ha-icon .icon=${s.icon}></ha-icon>
                        <span>${s.name}</span>
                      </button>
                    `,
                  )}
                </div>
              </div>
            `
          : ''}

        <div class="actions" role="group" aria-label="Alarm modes">
          ${showDisarm
            ? html`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${isUnavailable}
                  style=${state === 'triggered' || this._pendingAction?.service === 'alarm_disarm'
                    ? `background:${rgba(DISARMED_RGB, 0.18)};border-color:${rgba(DISARMED_RGB, 0.45)};color:color-mix(in srgb, ${rgbToHex(DISARMED_RGB)} 82%, var(--mm-text));box-shadow:0 0 12px ${rgba(DISARMED_RGB, 0.24)};`
                    : ''}
                  @click=${() =>
                    this._handleAction(
                      'alarm_disarm',
                      'Disarm',
                      hasInlineCode,
                      keypadMode,
                      codeFormat,
                      codeArmRequired,
                      state,
                    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              `
            : ''}
          ${modes.map((m) => {
            const active = state === m.state;
            const pending = this._pendingAction?.service === m.service;
            const hex = rgbToHex(m.rgb);
            const activeStyle =
              active || pending
                ? `background:${rgba(m.rgb, 0.18)};border-color:${rgba(m.rgb, 0.45)};color:color-mix(in srgb, ${hex} 82%, var(--mm-text));box-shadow:0 0 14px ${rgba(m.rgb, 0.26)};`
                : '';
            return html`
              <button
                type="button"
                class="mode-btn"
                data-service=${m.service}
                aria-pressed=${active ? 'true' : 'false'}
                ?disabled=${isUnavailable}
                style=${activeStyle}
                @click=${() =>
                  this._handleAction(
                    m.service,
                    `Arm ${m.label}`,
                    hasInlineCode,
                    keypadMode,
                    codeFormat,
                    codeArmRequired,
                    state,
                    m.state,
                  )}
              >
                <ha-icon .icon=${m.icon}></ha-icon>
                <span>${m.label}</span>
              </button>
            `;
          })}
        </div>

        ${keypadVisible
          ? html`
              <div
                class="keypad-wrap ${this._pinError ? 'pin-error' : this._keypadHighlight ? 'highlight' : ''}"
              >
                ${keypadMode === 'auto'
                  ? html`
                      <div class="keypad-bar">
                        <span>
                          ${this._pendingAction
                            ? `${isTextFormat ? 'Code' : 'PIN'} for ${this._pendingAction.label}`
                            : isTextFormat
                              ? 'Enter code'
                              : 'Enter PIN'}
                        </span>
                        <button
                          type="button"
                          class="keypad-close"
                          aria-label="Close keypad"
                          @click=${() => {
                            fireHaptic(this, 'light');
                            this._closeKeypad();
                          }}
                        >
                          <ha-icon icon="mdi:close"></ha-icon>
                        </button>
                      </div>
                    `
                  : nothing}
                ${isTextFormat
                  ? html`
                      <div class="pin-text-row">
                        <input
                          type="password"
                          class="pin-text-input"
                          autocomplete="off"
                          placeholder=${this._pinError || 'Enter code'}
                          .value=${this._code}
                          aria-label="Alarm code"
                          @input=${(e: Event) => {
                            this._code = (e.target as HTMLInputElement).value;
                            this._pinError = null;
                            this._keypadHighlight = false;
                          }}
                          @keydown=${(e: KeyboardEvent) => {
                            if (e.key === 'Enter' && this._code.length > 0 && submitService) {
                              e.preventDefault();
                              this._submitAlarmService(submitService, codeFormat, true);
                            } else if (e.key === 'Escape') {
                              e.preventDefault();
                              this._closeKeypad();
                            }
                          }}
                        />
                        ${submitService
                          ? html`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() =>
                                  this._submitAlarmService(submitService, codeFormat, true)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${submitLabel}</span>
                              </button>
                            `
                          : nothing}
                      </div>
                      ${this._pinError
                        ? html`<div class="pin-error-msg" role="alert">${this._pinError}</div>`
                        : nothing}
                    `
                  : html`
                      <div
                        class="pin-display"
                        aria-live="polite"
                        aria-label=${this._pinError
                          ? this._pinError
                          : this._code.length > 0
                            ? `${this._code.length} digits entered`
                            : 'No PIN entered'}
                      >
                        ${this._code.length > 0
                          ? Array.from({ length: this._code.length }).map(
                              () => html`<span class="pin-dot"></span>`,
                            )
                          : html`<span class="pin-placeholder">
                              ${this._pinError ||
                              (this._keypadHighlight ? 'PIN required' : 'Enter PIN')}
                            </span>`}
                      </div>
                      <div class="keypad-grid" role="group" aria-label="PIN keypad">
                        ${KEYPAD_KEYS.map(
                          (k) => html`
                            <button
                              type="button"
                              class="key-btn ${k.kind !== 'digit' ? 'utility' : ''}"
                              aria-label=${k.label}
                              ?disabled=${k.kind !== 'digit' &&
                              this._code.length === 0}
                              @click=${() => this._onKeyPress(k.kind, k.value)}
                            >
                              ${k.kind === 'backspace'
                                ? html`<ha-icon icon="mdi:backspace-outline"></ha-icon>`
                                : k.label}
                            </button>
                          `,
                        )}
                      </div>
                      ${this._pendingAction
                        ? html`
                            <button
                              type="button"
                              class="keypad-submit"
                              ?disabled=${this._code.length === 0}
                              @click=${() =>
                                this._submitAlarmService(
                                  this._pendingAction!.service,
                                  codeFormat,
                                  true,
                                )}
                            >
                              <ha-icon icon="mdi:check"></ha-icon>
                              <span>${this._pendingAction.label}</span>
                            </button>
                          `
                        : nothing}
                    `}
              </div>
            `
          : ''}
      </div>
    `;
  }
}

defineCustomElement('matte-alarm-card', MatteAlarmCard);
