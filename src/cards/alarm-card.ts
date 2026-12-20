import { LitElement, html, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ActionConfig,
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
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';

export type AlarmArmState =
  | 'armed_home'
  | 'armed_away'
  | 'armed_night'
  | 'armed_vacation'
  | 'armed_custom_bypass';

export interface MatteAlarmCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  states?: AlarmArmState[];
  show_keypad?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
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
  };

  declare hass: HomeAssistant;
  declare private _config: MatteAlarmCardConfig;
  declare private _code: string;
  declare private _keypadHighlight: boolean;

  private _highlightTimer: number | null = null;
  private _ticker: number | null = null;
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
        border-radius: 18px;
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
        border-radius: 12px;
        box-shadow: 0 0 0 2px var(--mm-border);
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
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 12px;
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
        border-radius: 999px;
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
      .mode-btn:hover:not(:disabled) {
        color: var(--mm-text);
        border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
      }
      .mode-btn:active:not(:disabled) {
        transform: scale(0.95);
      }
      .mode-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .keypad-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: var(--mm-radius-tile);
        background: color-mix(in srgb, var(--mm-bg-inner) 72%, var(--mm-bg));
        border: 1px solid var(--mm-border);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease);
      }
      .keypad-wrap.highlight {
        border-color: rgba(245, 158, 11, 0.72);
        box-shadow: 0 0 18px rgba(245, 158, 11, 0.28);
        animation: keypad-nudge 0.42s var(--mm-ease);
      }
      .pin-display {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 4px 10px;
        border-radius: 10px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .keypad-wrap.highlight .pin-display {
        border-color: rgba(245, 158, 11, 0.6);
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
      .key-btn:hover:not(:disabled) {
        background: color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));
        border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
      }
      .key-btn.utility:hover:not(:disabled) {
        color: var(--mm-text);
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
        .keypad-wrap.highlight {
          animation: none;
        }
      }
    `,
  ];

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
    if (this._highlightTimer !== null) {
      window.clearTimeout(this._highlightTimer);
      this._highlightTimer = null;
    }
  }

  private _syncSecondaryTicker() {
    const mode = this._config?.secondary_info;
    const needsTick = mode === 'last-changed' || mode === 'last-updated';
    if (needsTick && this.isConnected) {
      if (this._ticker === null) {
        this._ticker = window.setInterval(() => this.requestUpdate(), 30000);
      }
    } else if (this._ticker !== null) {
      window.clearInterval(this._ticker);
      this._ticker = null;
    }
  }

  setConfig(config: MatteAlarmCardConfig) {
    if (!config.entity) throw new Error('Alarm entity is required');
    this._config = {
      show_keypad: true,
      ...config,
    };
    this._syncSecondaryTicker();
  }

  getCardSize() {
    return this._config?.show_keypad === false ? 2 : 5;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteAlarmCardConfig {
    return {
      type: 'custom:matte-alarm-card',
      entity: 'alarm_control_panel.home_alarm',
      name: 'Home Alarm',
      show_keypad: true,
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
        { name: 'name', selector: { text: {} } },
        { name: 'icon', selector: { icon: {} } },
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
        { name: 'show_keypad', selector: { boolean: {} } },
        {
          name: 'secondary_info',
          selector: {
            select: {
              options: [
                { value: 'state', label: 'State' },
                { value: 'last-changed', label: 'Last Changed' },
                { value: 'last-updated', label: 'Last Updated' },
                { value: 'none', label: 'None' },
              ],
              mode: 'dropdown',
            },
          },
        },
        { name: 'tap_action', selector: { ui_action: {} } },
        { name: 'hold_action', selector: { ui_action: {} } },
        { name: 'double_tap_action', selector: { ui_action: {} } },
      ],
      computeLabel: (schema: { name: string }) => {
        const labels: Record<string, string> = {
          entity: 'Alarm Entity',
          name: 'Card Name',
          icon: 'Icon Override',
          states: 'Arming Modes (auto-detected if empty)',
          show_keypad: 'Show Numeric Keypad',
          secondary_info: 'Secondary Info',
          tap_action: 'Tap Action',
          hold_action: 'Hold Action',
          double_tap_action: 'Double Tap Action',
        };
        return labels[schema.name] ?? schema.name;
      },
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

  private _onKeyPress(kind: 'digit' | 'clear' | 'backspace', value: string) {
    fireHaptic(this, 'selection');
    this._keypadHighlight = false;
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

  private _handleAction(
    service: string,
    hasNumericCode: boolean,
    showKeypad: boolean,
    codeFormat: unknown,
    codeArmRequired: boolean,
    currentState: string,
    targetState?: AlarmArmState,
  ) {
    if (currentState === 'unavailable' || currentState === 'unknown') return;
    if (targetState && currentState === targetState) return;

    const isDisarm = service === 'alarm_disarm';
    const requiresCode = isDisarm
      ? hasNumericCode || codeFormat === 'text'
      : codeArmRequired && (hasNumericCode || codeFormat === 'text');

    if (requiresCode && this._code.length === 0) {
      if (showKeypad) {
        fireHaptic(this, 'warning');
        this._triggerKeypadHighlight();
      } else {
        fireHaptic(this, 'medium');
        fireMoreInfo(this, this._config.entity);
      }
      return;
    }

    fireHaptic(this, 'medium');
    const payload: Record<string, unknown> = { entity_id: this._config.entity };
    if (this._code.length > 0) {
      payload.code = this._code;
    }

    this._code = '';
    this._keypadHighlight = false;
    this._feedback.run(() =>
      this.hass.callService('alarm_control_panel', service, payload),
    );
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

    const iconStyle = visual.rgb
      ? `background:${rgba(visual.rgb, state === 'disarmed' ? 0.14 : 0.18)};color:${activeTextCol};box-shadow:0 0 14px ${rgba(visual.rgb, state === 'disarmed' ? 0.22 : 0.36)};`
      : '';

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
    const hasNumericCode =
      codeFormat === 'number' || (codeArmRequired && codeFormat !== 'text');
    const showKeypad =
      (this._config.show_keypad ?? true) && !isUnavailable && hasNumericCode;

    const modes = this._getSupportedModes(entity.attributes.supported_features);
    const showDisarm = !isUnavailable && state !== 'disarmed';

    const pulseClass = visual.pulse ? `pulse-${visual.pulse}` : '';

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}" style=${cardStyle}>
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

        <div class="actions" role="group" aria-label="Alarm modes">
          ${showDisarm
            ? html`
                <button
                  type="button"
                  class="mode-btn"
                  ?disabled=${isUnavailable}
                  style=${state === 'triggered'
                    ? `background:${rgba(DISARMED_RGB, 0.18)};border-color:${rgba(DISARMED_RGB, 0.45)};color:color-mix(in srgb, ${rgbToHex(DISARMED_RGB)} 82%, var(--mm-text));box-shadow:0 0 12px ${rgba(DISARMED_RGB, 0.24)};`
                    : ''}
                  @click=${() =>
                    this._handleAction(
                      'alarm_disarm',
                      hasNumericCode,
                      showKeypad,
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
            const hex = rgbToHex(m.rgb);
            const activeStyle = active
              ? `background:${rgba(m.rgb, 0.18)};border-color:${rgba(m.rgb, 0.45)};color:color-mix(in srgb, ${hex} 82%, var(--mm-text));box-shadow:0 0 14px ${rgba(m.rgb, 0.26)};`
              : '';
            return html`
              <button
                type="button"
                class="mode-btn"
                aria-pressed=${active ? 'true' : 'false'}
                ?disabled=${isUnavailable}
                style=${activeStyle}
                @click=${() =>
                  this._handleAction(
                    m.service,
                    hasNumericCode,
                    showKeypad,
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

        ${showKeypad
          ? html`
              <div
                class="keypad-wrap ${this._keypadHighlight ? 'highlight' : ''}"
              >
                <div
                  class="pin-display"
                  aria-live="polite"
                  aria-label=${this._code.length > 0
                    ? `${this._code.length} digits entered`
                    : 'No PIN entered'}
                >
                  ${this._code.length > 0
                    ? Array.from({ length: this._code.length }).map(
                        () => html`<span class="pin-dot"></span>`,
                      )
                    : html`<span class="pin-placeholder">
                        ${this._keypadHighlight ? 'PIN required' : 'Enter PIN'}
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
              </div>
            `
          : ''}
      </div>
    `;
  }
}

if (!customElements.get('matte-alarm-card')) {
  customElements.define('matte-alarm-card', MatteAlarmCard);
}
