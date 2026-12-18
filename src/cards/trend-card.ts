import { LitElement, html, css } from 'lit';
import { matteTokens } from '../styles/tokens';
import { HomeAssistant } from '../types';

export interface MatteTrendCardConfig {
  type: string;
  primary_entity: string;
  primary_label?: string;
  secondary_entity?: string;
  secondary_label?: string;
  hours?: number;
}

export class MatteTrendCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _seriesA: { state: true },
    _seriesB: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTrendCardConfig;
  declare private _seriesA: number[];
  declare private _seriesB: number[];
  private _lastFetch = 0;

  constructor() {
    super();
    this._seriesA = [];
    this._seriesB = [];
  }

  static styles = [
    matteTokens,
    css`
      .card {
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 14px;
        box-sizing: border-box;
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
      }
      .val {
        color: var(--mm-text);
        font-weight: 500;
      }
      svg {
        width: 100%;
        height: 76px;
        display: block;
        overflow: visible;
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
      ],
    };
  }

  updated() {
    if (this.hass && this._config && Date.now() - this._lastFetch > 300_000) {
      this._fetchHistory();
    }
  }

  private async _fetchHistory() {
    this._lastFetch = Date.now();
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
      // Keep previous points if WS call fails transiently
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

    const pathA = this._buildSmoothPath(this._seriesA, 8, 36);
    const pathB = this._buildSmoothPath(this._seriesB, 34, 66);

    return html`
      <div class="card">
        <div class="legend">
          ${eA
            ? html`<span>
                <span class="dot" style="background:#F59E0B;"></span>
                ${this._config.primary_label} ·
                <span class="val">${Number(eA.state || 0).toFixed(1)}${eA.attributes.unit_of_measurement || ''}</span>
              </span>`
            : ''}
          ${eB
            ? html`<span>
                <span class="dot" style="background:#60A5FA;"></span>
                ${this._config.secondary_label} ·
                <span class="val">${Math.round(Number(eB.state || 0))}${eB.attributes.unit_of_measurement || ''}</span>
              </span>`
            : ''}
        </div>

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
            ? html`
                <path d="${pathA} L 300 72 L 0 72 Z" fill="url(#gA)"></path>
                <path d=${pathA} fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"></path>
              `
            : ''}
          ${pathB
            ? html`
                <path d="${pathB} L 300 72 L 0 72 Z" fill="url(#gB)"></path>
                <path d=${pathB} fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"></path>
              `
            : ''}
        </svg>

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