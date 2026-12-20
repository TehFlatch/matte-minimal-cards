import { LitElement, html, svg, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  HomeAssistant,
  SecondaryInfoMode,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import { resolveSensorSeverity, ThresholdStop } from '../utils/thresholds';
import { renderMissingEntity, ServiceFeedbackController } from '../utils/feedback';

export interface MatteGaugeCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  style?: 'arc' | 'bar';
  min?: number;
  max?: number;
  unit?: string;
  auto_color?: boolean;
  thresholds?: ThresholdStop[];
  accent?: string;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const ARC_RADIUS = 72;
const ARC_CX = 100;
const ARC_CY = 90;
const ARC_START_DEG = 170;
const ARC_END_DEG = 10;
const ARC_SWEEP_DEG = 200;
const ARC_LENGTH = (ARC_SWEEP_DEG / 360) * 2 * Math.PI * ARC_RADIUS;

function polarPoint(deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [
    ARC_CX + ARC_RADIUS * Math.cos(rad),
    ARC_CY + ARC_RADIUS * Math.sin(rad),
  ];
}

const [ARC_X1, ARC_Y1] = polarPoint(ARC_START_DEG);
const [ARC_X2, ARC_Y2] = polarPoint(ARC_END_DEG);
const ARC_PATH = `M ${ARC_X1.toFixed(2)} ${ARC_Y1.toFixed(2)} A ${ARC_RADIUS} ${ARC_RADIUS} 0 1 1 ${ARC_X2.toFixed(2)} ${ARC_Y2.toFixed(2)}`;

export class MatteGaugeCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteGaugeCardConfig;

  private _ticker: number | null = null;
  private _feedback = new ServiceFeedbackController(this);

  private _isEntityUnavailable(): boolean {
    const st = this.hass?.states?.[this._config?.entity ?? '']?.state;
    return st === 'unavailable' || st === 'unknown';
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
        'light',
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
        justify-content: space-between;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.interactive:active {
        transform: scale(0.99);
      }
      .card.interactive:focus-visible {
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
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
          box-shadow var(--mm-dur-glow) var(--mm-ease);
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
        font-size: 12px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .bar-readout {
        display: flex;
        align-items: baseline;
        gap: 3px;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }
      .bar-value {
        font-size: 24px;
        font-weight: 700;
        line-height: 1;
        letter-spacing: var(--mm-display-tracking);
        color: var(--mm-text);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .bar-unit {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .bar-unavail {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .bar-body {
        display: flex;
        flex-direction: column;
        gap: 6px;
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
          width 0.5s var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .range-labels {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-subtle);
        font-variant-numeric: tabular-nums;
      }
      .arc-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
      }
      .arc-wrap {
        position: relative;
        width: 100%;
        max-width: 210px;
        aspect-ratio: 200 / 116;
      }
      .arc-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .arc-fill {
        transition:
          stroke-dashoffset 0.55s var(--mm-ease),
          stroke var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .arc-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-bottom: 14px;
        pointer-events: none;
      }
      .arc-readout {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 3px;
        font-variant-numeric: tabular-nums;
      }
      .arc-value {
        font-size: 28px;
        font-weight: 700;
        line-height: 1;
        letter-spacing: var(--mm-display-tracking);
        color: var(--mm-text);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .arc-unit {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .arc-unavail {
        font-size: 14px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .arc-range {
        width: 100%;
        max-width: 210px;
        padding: 0 10px;
        box-sizing: border-box;
      }
    `,
  ];

  setConfig(config: MatteGaugeCardConfig) {
    if (!config.entity) throw new Error('Entity is required');
    this._config = {
      style: 'arc',
      min: 0,
      max: 100,
      auto_color: true,
      accent: 'cyan',
      ...config,
    };
    this._syncSecondaryTicker();
  }

  getGridOptions() {
    return { columns: 6, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteGaugeCardConfig {
    return {
      type: 'custom:matte-gauge-card',
      entity: 'sensor.ups_battery',
      name: 'UPS Battery',
      icon: 'mdi:battery-high',
      style: 'arc',
      min: 0,
      max: 100,
      auto_color: true,
      accent: 'cyan',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'sensor' } },
        },
        { name: 'name', selector: { text: {} } },
        { name: 'icon', selector: { icon: {} } },
        {
          name: 'style',
          selector: {
            select: {
              options: [
                { value: 'arc', label: 'Arc' },
                { value: 'bar', label: 'Bar' },
              ],
              mode: 'dropdown',
            },
          },
        },
        { name: 'min', selector: { number: { mode: 'box' } } },
        { name: 'max', selector: { number: { mode: 'box' } } },
        { name: 'unit', selector: { text: {} } },
        { name: 'auto_color', selector: { boolean: {} } },
        {
          name: 'accent',
          selector: {
            select: {
              options: ['cyan', 'blue', 'amber', 'green', 'red'],
              mode: 'dropdown',
            },
          },
        },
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
      computeLabel: (s: { name: string }) => {
        const labels: Record<string, string> = {
          entity: 'Entity',
          name: 'Name',
          icon: 'Icon',
          style: 'Style',
          min: 'Min',
          max: 'Max',
          unit: 'Unit',
          auto_color: 'Auto Color',
          accent: 'Accent Color',
          secondary_info: 'Secondary Info',
          tap_action: 'Tap Action',
          hold_action: 'Hold Action',
          double_tap_action: 'Double Tap Action',
        };
        return labels[s.name] ?? s.name;
      },
    };
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);
    const isUnavailable =
      entity.state === 'unavailable' ||
      entity.state === 'unknown';

    const min =
      typeof this._config.min === 'number' && !Number.isNaN(this._config.min)
        ? this._config.min
        : 0;
    const max =
      typeof this._config.max === 'number' && !Number.isNaN(this._config.max)
        ? this._config.max
        : 100;
    const span = max - min;

    const rawNum = isUnavailable ? NaN : Number(entity.state);
    const hasNum = !Number.isNaN(rawNum);
    const ratio =
      hasNum && span > 0
        ? Math.min(1, Math.max(0, (rawNum - min) / span))
        : 0;
    const pct = ratio * 100;

    const displayUnit =
      this._config.unit ?? entity?.attributes?.unit_of_measurement ?? '';
    const displayName =
      this._config.name ||
      entity?.attributes?.friendly_name ||
      this._config.entity;
    const displayIcon =
      this._config.icon || entity?.attributes?.icon || 'mdi:gauge';

    const severity = resolveSensorSeverity(
      entity,
      this._config.thresholds,
      this._config.auto_color !== false,
    );
    const fallbackAccent =
      ACCENTS[this._config.accent || 'cyan'] || ACCENTS.cyan;
    const activeColor = severity
      ? { hex: severity.hex, bg: severity.bg, border: severity.border }
      : fallbackAccent;

    const stateFallback = isUnavailable
      ? 'Unavailable'
      : displayUnit
        ? `${entity.state}${displayUnit.length <= 2 ? '' : ' '}${displayUnit}`
        : entity.state;
    const secondaryText = formatSecondaryInfo(
      entity,
      this._config.secondary_info,
      stateFallback,
    );

    const formatBound = (n: number) =>
      displayUnit
        ? `${n}${displayUnit.length <= 2 ? '' : ' '}${displayUnit}`
        : `${n}`;

    const styleMode = this._config.style === 'bar' ? 'bar' : 'arc';
    const dashOffset = ARC_LENGTH * (1 - ratio);
    const showArcFill = !isUnavailable && ratio > 0;
    const isInteractive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div
        class="card ${isInteractive ? 'interactive' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
        role=${isInteractive ? 'button' : nothing}
        tabindex=${isInteractive ? '0' : nothing}
        @pointerdown=${this._gestures.onPointerDown}
        @pointermove=${this._gestures.onPointerMove}
        @pointercancel=${this._gestures.onPointerCancel}
        @pointerup=${this._gestures.onPointerUp}
        @click=${this._gestures.onClick}
        @contextmenu=${this._gestures.onContextMenu}
        @keydown=${this._gestures.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div
            class="icon-circle"
            style=${!isUnavailable
              ? `background:${activeColor.bg};color:${activeColor.hex};box-shadow:0 0 14px ${activeColor.bg};`
              : ''}
          >
            <ha-icon .icon=${displayIcon}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${displayName}>${displayName}</div>
            ${secondaryText
              ? html`<div class="sub">${secondaryText}</div>`
              : ''}
          </div>
          ${styleMode === 'bar'
            ? html`
                <div class="bar-readout">
                  ${isUnavailable
                    ? html`<span class="bar-unavail">Unavailable</span>`
                    : html`
                        <span
                          class="bar-value"
                          style="color:${accentTextColor(activeColor.hex)};"
                          >${entity.state}</span
                        >
                        ${displayUnit
                          ? html`<span class="bar-unit">${displayUnit}</span>`
                          : ''}
                      `}
                </div>
              `
            : ''}
        </div>

        ${styleMode === 'arc'
          ? html`
              <div class="arc-body">
                <div class="arc-wrap">
                  <svg
                    class="arc-svg"
                    viewBox="0 0 200 116"
                    aria-hidden="true"
                  >
                    ${svg`
                      <path
                        d=${ARC_PATH}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${ARC_PATH}
                        fill="none"
                        stroke=${activeColor.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${ARC_LENGTH}
                        stroke-dashoffset=${dashOffset}
                        style=${`opacity:${showArcFill ? 1 : 0};filter:drop-shadow(0 0 5px ${activeColor.border}) drop-shadow(0 0 12px ${activeColor.bg});`}
                      />
                    `}
                  </svg>
                  <div class="arc-center">
                    ${isUnavailable
                      ? html`<span class="arc-unavail">Unavailable</span>`
                      : html`
                          <div class="arc-readout">
                            <span class="arc-value">${entity.state}</span>
                            ${displayUnit
                              ? html`<span class="arc-unit"
                                  >${displayUnit}</span
                                >`
                              : ''}
                          </div>
                        `}
                  </div>
                </div>
                <div class="range-labels arc-range">
                  <span>${formatBound(min)}</span>
                  <span>${formatBound(max)}</span>
                </div>
              </div>
            `
          : html`
              <div class="bar-body">
                <div class="track">
                  <div
                    class="fill"
                    style=${!isUnavailable && pct > 0
                      ? `width:${pct}%;background:${activeColor.hex};box-shadow:0 0 12px color-mix(in srgb, ${activeColor.hex} 65%, transparent), 0 0 22px ${activeColor.bg};`
                      : 'width:0%;background:transparent;box-shadow:none;'}
                  ></div>
                </div>
                <div class="range-labels">
                  <span>${formatBound(min)}</span>
                  <span>${formatBound(max)}</span>
                </div>
              </div>
            `}
      </div>
    `;
  }
}

if (!customElements.get('matte-gauge-card')) {
  customElements.define('matte-gauge-card', MatteGaugeCard);
}
