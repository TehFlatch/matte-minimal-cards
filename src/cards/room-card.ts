import { LitElement, html, css } from 'lit';
import { matteTokens } from '../styles/tokens';
import { HomeAssistant, navigateTo } from '../types';

export interface MatteRoomCardConfig {
  type: string;
  name: string;
  icon?: string;
  layout?: 'vertical' | 'horizontal';
  navigation_path?: string;
  temperature_entity?: string;
  humidity_entity?: string;
  status_entity?: string;
}

export class MatteRoomCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteRoomCardConfig;

  static styles = [
    matteTokens,
    css`
      :host {
        height: 100%;
      }
      .card {
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) ease;
      }
      .card.horizontal {
        height: 100%;
        min-height: 56px;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 12px;
        padding: 7px 16px;
        border-radius: 18px;
      }
      .card:active {
        transform: scale(0.98);
      }
      .icon-circle {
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
        margin-bottom: 12px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.horizontal .icon-circle {
        width: 40px;
        height: 40px;
        --mdc-icon-size: 20px;
        margin-bottom: 0;
      }
      .meta {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
      }
      .card.horizontal .name {
        font-size: 15px;
      }
      .metrics {
        font-size: 13px;
        color: var(--mm-muted);
        line-height: 1.25;
      }
      .badge {
        margin-top: 8px;
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 8px;
        display: inline-block;
        align-self: flex-start;
        line-height: 1.2;
        transition:
          background var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .badge.muted {
        padding: 4px 0;
        font-weight: 500;
        color: var(--mm-subtle);
        background: transparent;
      }
      .chevron {
        color: var(--mm-subtle);
        font-size: 20px;
        line-height: 1;
        flex-shrink: 0;
      }
    `,
  ];

  setConfig(config: MatteRoomCardConfig) {
    if (!config.name) throw new Error('You need to define a room name');
    this._config = { layout: 'vertical', ...config };
  }

  getGridOptions() {
    if (this._config?.layout === 'horizontal') {
      return { columns: 12, rows: 'auto' as const, min_columns: 6 };
    }
    return { columns: 6, rows: 3, min_columns: 6, min_rows: 2 };
  }

  static getStubConfig(): MatteRoomCardConfig {
    return {
      type: 'custom:matte-room-card',
      name: 'Living Room',
      icon: 'mdi:sofa',
      layout: 'vertical',
      navigation_path: 'living-room',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'name', required: true, selector: { text: {} } },
        { name: 'icon', selector: { icon: {} } },
        {
          name: 'layout',
          selector: { select: { options: ['vertical', 'horizontal'], mode: 'dropdown' } },
        },
        { name: 'navigation_path', selector: { text: {} } },
        {
          name: 'temperature_entity',
          selector: { entity: { domain: 'sensor', device_class: 'temperature' } },
        },
        {
          name: 'humidity_entity',
          selector: { entity: { domain: 'sensor', device_class: 'humidity' } },
        },
        {
          name: 'status_entity',
          selector: {
            entity: {
              domain: ['climate', 'light', 'lock', 'water_heater', 'binary_sensor', 'alarm_control_panel'],
            },
          },
        },
      ],
      computeLabel: (schema: { name: string }) => {
        const labels: Record<string, string> = {
          name: 'Room Name',
          icon: 'Icon',
          layout: 'Card Layout',
          navigation_path: 'Room Subview Path (e.g. living-room)',
          temperature_entity: 'Temperature Sensor',
          humidity_entity: 'Humidity Sensor',
          status_entity: 'Status Entity',
        };
        return labels[schema.name] ?? schema.name;
      },
    };
  }

  private _getStatusVisual() {
    const id = this._config.status_entity;
    const entity = id ? this.hass.states[id] : undefined;
    if (!entity) return { label: '', color: '', bg: '' };

    const domain = id!.split('.')[0];
    const s = entity.state;
    if (s === 'unavailable') return { label: 'Unavailable', color: '', bg: '' };
    const cap = s.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

    if (domain === 'climate') {
      if (s === 'heat') return { label: 'Heating', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)' };
      if (s === 'cool') return { label: 'Cooling', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.18)' };
      if (s !== 'off' && s !== 'unavailable')
        return { label: cap, color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)' };
      return { label: 'Off', color: '', bg: '' };
    }
    if (domain === 'lock') {
      return s === 'locked'
        ? { label: 'Locked', color: '', bg: '' }
        : { label: 'Unlocked', color: '#F87171', bg: 'rgba(248, 113, 113, 0.18)' };
    }
    if (domain === 'alarm_control_panel') {
      return s === 'disarmed'
        ? { label: 'Disarmed', color: '', bg: '' }
        : { label: cap, color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)' };
    }
    if (domain === 'light') {
      return s === 'on'
        ? { label: 'Lights On', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)' }
        : { label: 'Lights Off', color: '', bg: '' };
    }
    if (domain === 'binary_sensor') {
      return s === 'on'
        ? { label: 'Active', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)' }
        : { label: 'Idle', color: '', bg: '' };
    }
    if (domain === 'water_heater') {
      const curr = entity.attributes.current_temperature;
      return {
        label: curr != null ? `Boiler ${Math.round(Number(curr))}°C` : cap,
        color: s !== 'off' ? '#38BDF8' : '',
        bg: s !== 'off' ? 'rgba(56, 189, 248, 0.18)' : '',
      };
    }
    return { label: cap, color: '', bg: '' };
  }

  private _getMetricsText(): string {
    const parts: string[] = [];
    const tId = this._config.temperature_entity;
    const hId = this._config.humidity_entity;

    const tVal = tId ? Number(this.hass.states[tId]?.state) : NaN;
    if (!Number.isNaN(tVal)) parts.push(`${tVal.toFixed(1)}°C`);

    const hVal = hId ? Number(this.hass.states[hId]?.state) : NaN;
    if (!Number.isNaN(hVal)) parts.push(`${Math.round(hVal)}%`);

    return parts.join(' · ');
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const horizontal = this._config.layout === 'horizontal';
    const status = this._getStatusVisual();
    const metrics = this._getMetricsText();
    const trackedIds = [
      this._config.temperature_entity,
      this._config.humidity_entity,
      this._config.status_entity,
    ].filter((id): id is string => Boolean(id));
    const isUnavailable =
      trackedIds.length > 0 &&
      trackedIds.every((id) => {
        const st = this.hass.states[id];
        return !st || st.state === 'unavailable';
      });
    const iconBg = status.bg || 'var(--mm-icon-bg)';
    const iconColor = status.color || 'var(--mm-icon-color)';
    const inlineSub = [metrics, status.label].filter(Boolean).join(' · ');

    return html`
      <div
        class="card ${horizontal ? 'horizontal' : ''} ${isUnavailable ? 'unavailable' : ''}"
        @click=${() => navigateTo(this._config.navigation_path)}
      >
        <div
          class="icon-circle"
          style="background:${iconBg};color:${iconColor};${status.color ? `box-shadow:0 0 14px ${status.bg};` : ''}"
        >
          <ha-icon .icon=${this._config.icon || 'mdi:home'}></ha-icon>
        </div>

        <div class="meta">
          <div class="name">${this._config.name}</div>
          ${horizontal
            ? html`${inlineSub ? html`<div class="metrics">${inlineSub}</div>` : ''}`
            : html`
                ${metrics ? html`<div class="metrics">${metrics}</div>` : ''}
                ${status.label
                  ? html`
                      <span
                        class="badge ${status.color ? '' : 'muted'}"
                        style=${status.color ? `background:${status.bg};color:${status.color};box-shadow:0 0 10px ${status.bg};` : ''}
                      >
                        ${status.label}
                      </span>
                    `
                  : ''}
              `}
        </div>

        ${horizontal ? html`<div class="chevron">›</div>` : ''}
      </div>
    `;
  }
}

if (!customElements.get('matte-room-card')) {
  customElements.define('matte-room-card', MatteRoomCard);
}