import { LitElement, html, css } from 'lit';
import { matteTokens } from '../styles/tokens';
import { fireMoreInfo, HassEntity, HomeAssistant } from '../types';

export interface MattePillBarConfig {
  type: string;
  entities: string[];
  active_only_entities?: string[];
}

export class MattePillBar extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MattePillBarConfig;

  static styles = [
    matteTokens,
    css`
      :host {
        height: auto;
      }
      .row {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 0;
      }
      .row::-webkit-scrollbar {
        display: none;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 13px;
        font-weight: 500;
        white-space: nowrap;
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 16px;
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
      .pill ha-icon {
        transition:
          color var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .pill.highlight {
        background: rgba(59, 130, 246, 0.2);
        border-color: rgba(96, 165, 250, 0.65);
        color: var(--mm-text);
        box-shadow: 0 0 12px rgba(96, 165, 250, 0.28);
      }
    `,
  ];

  setConfig(config: MattePillBarConfig) {
    this._config = {
      ...config,
      entities: config.entities ?? [],
      active_only_entities: config.active_only_entities ?? [],
    };
  }

  getGridOptions() {
    return { columns: 12, rows: 1, min_columns: 6, min_rows: 1 };
  }

  static getStubConfig(): MattePillBarConfig {
    return {
      type: 'custom:matte-pill-bar',
      entities: ['sensor.living_room_temperature', 'sensor.living_room_humidity'],
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entities', selector: { entity: { multiple: true } } },
        { name: 'active_only_entities', selector: { entity: { multiple: true } } },
      ],
      computeLabel: (s: { name: string }) =>
        s.name === 'active_only_entities'
          ? 'Conditional Pills (only shown when active/on)'
          : 'Always-Visible Pills (Sensors, People, Locks, Scenes)',
    };
  }

  private _describe(e: HassEntity): { icon: string; color: string; text: string } {
    const domain = e.entity_id.split('.')[0];
    const dc = e.attributes.device_class;
    const name = e.attributes.friendly_name || e.entity_id;

    if (domain === 'person') {
      return {
        icon: 'mdi:account',
        color: e.state === 'home' ? '#34D399' : 'var(--mm-subtle)',
        text: name,
      };
    }
    if (domain === 'lock') {
      const locked = e.state === 'locked';
      return {
        icon: locked ? 'mdi:lock' : 'mdi:lock-open-variant',
        color: locked ? '#34D399' : '#F87171',
        text: locked ? 'Locked' : 'Unlocked',
      };
    }
    if (domain === 'scene') {
      return {
        icon: e.attributes.icon || 'mdi:palette',
        color: name.toLowerCase().includes('blue') ? '#60A5FA' : '#F59E0B',
        text: name,
      };
    }
    if (domain === 'sensor') {
      const num = Number(e.state);
      const unit = e.attributes.unit_of_measurement || '';
      if (dc === 'temperature') {
        return { icon: 'mdi:thermometer', color: '#F59E0B', text: `${Number.isNaN(num) ? e.state : num.toFixed(1)}${unit}` };
      }
      if (dc === 'humidity') {
        return { icon: 'mdi:water', color: '#60A5FA', text: `${Number.isNaN(num) ? e.state : Math.round(num)}${unit}` };
      }
      if (dc === 'carbon_dioxide' || e.entity_id.includes('co2')) {
        const col = num < 800 ? '#34D399' : num < 1200 ? '#F59E0B' : '#F87171';
        return { icon: 'mdi:molecule-co2', color: col, text: `CO₂ ${Math.round(num)} ppm` };
      }
      if (e.entity_id.includes('tvoc')) {
        return { icon: 'mdi:weather-windy', color: '#2DD4BF', text: `TVOC ${Math.round(num)}` };
      }
      return { icon: e.attributes.icon || 'mdi:gauge', color: 'var(--mm-icon-color)', text: `${e.state} ${unit}`.trim() };
    }
    return {
      icon: e.attributes.icon || 'mdi:circle-medium',
      color: e.state === 'on' ? '#60A5FA' : 'var(--mm-icon-color)',
      text: name,
    };
  }

  private _tap(e: HassEntity) {
    if (e.state === 'unavailable') {
      fireMoreInfo(this, e.entity_id);
      return;
    }
    const domain = e.entity_id.split('.')[0];
    if (domain === 'scene' || domain === 'script') {
      this.hass.callService(domain, 'turn_on', { entity_id: e.entity_id });
    } else {
      fireMoreInfo(this, e.entity_id);
    }
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const regular = (this._config.entities || [])
      .map((id) => this.hass.states[id])
      .filter((e): e is HassEntity => Boolean(e));

    const activeOnly = (this._config.active_only_entities || [])
      .map((id) => this.hass.states[id])
      .filter((e): e is HassEntity => Boolean(e && e.state === 'on'));

    return html`
      <div class="row">
        ${regular.map((e) => {
          const isUnavailable = e.state === 'unavailable';
          const d = isUnavailable
            ? {
                icon: e.attributes.icon || 'mdi:alert-circle-outline',
                color: 'var(--mm-subtle)',
                text: e.attributes.friendly_name || e.entity_id,
              }
            : this._describe(e);
          return html`
            <div class="pill ${isUnavailable ? 'unavailable' : ''}" @click=${() => this._tap(e)}>
              <ha-icon .icon=${d.icon} style="color:${d.color};"></ha-icon>
              <span>${d.text}</span>
            </div>
          `;
        })}
        ${activeOnly.map((e) => {
          const d = this._describe(e);
          return html`
            <div class="pill highlight" @click=${() => this._tap(e)}>
              <ha-icon .icon=${d.icon} style="color:#60A5FA;"></ha-icon>
              <span>${d.text}</span>
            </div>
          `;
        })}
      </div>
    `;
  }
}

if (!customElements.get('matte-pill-bar')) {
  customElements.define('matte-pill-bar', MattePillBar);
}