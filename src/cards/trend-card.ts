import { LitElement, html, svg, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import { ActionConfig, HomeAssistant } from '../types';
import { ActionGestureController, executeAction, hasAction } from '../utils/actions';
import { renderMissingEntity, ServiceFeedbackController } from '../utils/feedback';

export interface MatteTrendCardConfig {
  type: string;
  primary_entity: string;
  primary_label?: string;
  secondary_entity?: string;
  secondary_label?: string;
  hours?: number;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export class MatteTrendCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _seriesA: { state: true },
    _seriesB: { state: true },
    _loading: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTrendCardConfig;
  declare private _seriesA: number[];
  declare private _seriesB: number[];
  declare private _loading: boolean;
  declare private _error: boolean;
  private _lastFetch = 0;
  private _feedback = new ServiceFeedbackController(this);

  private _isPrimaryUnavailable(): boolean {
    const st = this.hass?.states?.[this._config?.primary_entity ?? '']?.state;
    return st === 'unavailable' || st === 'unknown';
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.primary_entity,
          'light',
          this._feedback.actionCallbacks,
        );
      } else if (this._isPrimaryUnavailable()) {
        executeAction(this, this.hass, { action: 'more-info' }, this._config.primary_entity, 'light');
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.primary_entity,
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
        this._config.primary_entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isPrimaryUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._seriesA = [];
    this._seriesB = [];
    this._loading = false;
    this._error = false;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        box-sizing: border-box;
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
      .legend {
        display: flex;
        gap: 16px;
        font-size: 12px;
        color: var(--mm-muted);
        margin-bottom: 8px;
      }
      .dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 6px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .val {
        color: var(--mm-text);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .chart-empty {
        height: 76px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: 100%;
        height: 76px;
        display: block;
        overflow: visible;
      }
      svg path {
        transition:
          opacity var(--mm-dur-glow) var(--mm-ease),
          stroke var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      svg path.line-primary {
        filter:
          drop-shadow(0 0 4px rgba(245, 158, 11, 0.55))
          drop-shadow(0 0 10px rgba(245, 158, 11, 0.28));
      }
      svg path.line-secondary {
        filter:
          drop-shadow(0 0 4px rgba(96, 165, 250, 0.55))
          drop-shadow(0 0 10px rgba(96, 165, 250, 0.28));
      }
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--mm-subtle);
        margin-top: 6px;
      }
    `,
  ];

  setConfig(config: MatteTrendCardConfig) {
    if (!config.primary_entity) throw new Error('Primary entity is required');
    this._config = { hours: 24, primary_label: 'Temp', secondary_label: 'Humidity', ...config };
    this._lastFetch = 0;
  }

  getGridOptions() {
    return { columns: 12, rows: 2, min_columns: 12, min_rows: 2 };
  }

  static getStubConfig(): MatteTrendCardConfig {
    return {
      type: 'custom:matte-trend-card',
      primary_entity: 'sensor.living_room_temperature',
      secondary_entity: 'sensor.living_room_humidity',
      hours: 24,
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'primary_entity', required: true, selector: { entity: { domain: 'sensor' } } },
        { name: 'primary_label', selector: { text: {} } },
        { name: 'secondary_entity', selector: { entity: { domain: 'sensor' } } },
        { name: 'secondary_label', selector: { text: {} } },
        { name: 'hours', selector: { number: { min: 6, max: 72, mode: 'box' } } },
        { name: 'tap_action', selector: { ui_action: {} } },
        { name: 'hold_action', selector: { ui_action: {} } },
        { name: 'double_tap_action', selector: { ui_action: {} } },
      ],
      computeLabel: (s: { name: string }) => {
        const labels: Record<string, string> = {
          primary_entity: 'Primary Entity',
          primary_label: 'Primary Label',
          secondary_entity: 'Secondary Entity',
          secondary_label: 'Secondary Label',
          hours: 'Hours',
          tap_action: 'Tap Action',
          hold_action: 'Hold Action',
          double_tap_action: 'Double Tap Action',
        };
        return labels[s.name] ?? s.name;
      },
    };
  }

  updated() {
    if (this.hass && this._config && Date.now() - this._lastFetch > 300_000) {
      this._fetchHistory();
    }
  }

  private async _fetchHistory() {
    this._lastFetch = Date.now();
    this._loading = this._seriesA.length === 0 && this._seriesB.length === 0;
    this._error = false;
    const hours = this._config.hours || 24;
    const end = new Date();
    const start = new Date(end.getTime() - hours * 3600 * 1000);
    const ids = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean) as string[];

    try {
      const res = await this.hass.callWS<Record<string, Array<{ s?: string; state?: string }>>>({
        type: 'history/history_during_period',
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });

      const extract = (id?: string) => {
        if (!id || !res?.[id]) return [];
        const nums = res[id].map((p) => Number(p.s ?? p.state)).filter((n) => !Number.isNaN(n));
        if (nums.length <= 24) return nums;
        const step = nums.length / 24;
        return Array.from({ length: 24 }, (_, i) => nums[Math.floor(i * step)]);
      };

      this._seriesA = extract(this._config.primary_entity);
      this._seriesB = extract(this._config.secondary_entity);
    } catch {
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      this._loading = false;
    }
  }

  private _buildSmoothPath(values: number[], yMinOffset: number, yMaxOffset: number): string {
    if (values.length < 2) return '';
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values.map((v, i) => ({
      x: (i / (values.length - 1)) * 300,
      y: yMaxOffset - ((v - min) / span) * (yMaxOffset - yMinOffset),
    }));

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const eA = this.hass.states[this._config.primary_entity];
    const eB = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : undefined;
    if (!eA && !eB) return renderMissingEntity(this._config.primary_entity);
    const aUnavail = !eA || eA.state === 'unavailable';
    const bUnavail = this._config.secondary_entity ? !eB || eB.state === 'unavailable' : true;
    const isUnavailable = aUnavail && bUnavail;

    const pathA = this._buildSmoothPath(this._seriesA, 8, 36);
    const pathB = this._buildSmoothPath(this._seriesB, 34, 66);
    const hasChartData = Boolean(pathA || pathB);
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
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointercancel=${this._gesture.onPointerCancel}
        @pointerup=${this._gesture.onPointerUp}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        <div class="legend">
          ${eA
            ? html`<span>
                <span class="dot" style="background:#F59E0B;box-shadow:0 0 8px rgba(245, 158, 11, 0.55);"></span>
                ${this._config.primary_label} ·
                <span class="val">${aUnavail || Number.isNaN(Number(eA.state))
                  ? 'Unavailable'
                  : `${Number(eA.state).toFixed(1)}${eA.attributes.unit_of_measurement || ''}`}</span>
              </span>`
            : ''}
          ${eB
            ? html`<span>
                <span class="dot" style="background:#60A5FA;box-shadow:0 0 8px rgba(96, 165, 250, 0.55);"></span>
                ${this._config.secondary_label} ·
                <span class="val">${eB.state === 'unavailable' || Number.isNaN(Number(eB.state))
                  ? 'Unavailable'
                  : `${Math.round(Number(eB.state))}${eB.attributes.unit_of_measurement || ''}`}</span>
              </span>`
            : ''}
        </div>

        ${hasChartData
          ? html`
              <svg viewBox="0 0 300 72" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.22" />
                    <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
                  </linearGradient>
                  <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.22" />
                    <stop offset="100%" stop-color="#60A5FA" stop-opacity="0" />
                  </linearGradient>
                </defs>
                ${pathA
                  ? svg`
                      <path d="${pathA} L 300 72 L 0 72 Z" fill="url(#gA)"></path>
                      <path class="line-primary" d=${pathA} fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"></path>
                    `
                  : ''}
                ${pathB
                  ? svg`
                      <path d="${pathB} L 300 72 L 0 72 Z" fill="url(#gB)"></path>
                      <path class="line-secondary" d=${pathB} fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"></path>
                    `
                  : ''}
              </svg>
            `
          : this._loading
            ? html`<div class="chart-empty"><div class="mm-shimmer" style="width:100%;height:52px;"></div></div>`
            : html`<div class="chart-empty">
                <span class="mm-inline-msg ${this._error ? 'error' : ''}">
                  <ha-icon icon=${this._error ? 'mdi:alert-circle-outline' : 'mdi:chart-line-variant'} style="--mdc-icon-size:15px;"></ha-icon>
                  ${this._error ? 'History unavailable' : 'No history data yet'}
                </span>
              </div>`}

        <div class="axis">
          <span>${this._config.hours || 24}h ago</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('matte-trend-card')) {
  customElements.define('matte-trend-card', MatteTrendCard);
}