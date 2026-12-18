import { LitElement, html, css } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ACCENTS,
  ActionConfig,
  fireMoreInfo,
  HassEntity,
  HomeAssistant,
  SecondaryInfoMode,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
} from '../utils/actions';

export interface MatteRoomCardConfig {
  type: string;
  name: string;
  icon?: string;
  layout?: 'vertical' | 'horizontal';
  navigation_path?: string;
  temperature_entity?: string;
  humidity_entity?: string;
  status_entity?: string;
  badges?: string[];
  secondary_info?: SecondaryInfoMode;
  icon_tap_action?: ActionConfig;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const BADGE_ACTIVE_STATES = new Set([
  'on',
  'open',
  'unlocked',
  'active',
  'heating',
  'cooling',
  'heat',
  'cool',
]);

function getDomainFallbackIcon(entityId: string, state?: string): string {
  const domain = entityId.split('.')[0];
  switch (domain) {
    case 'light':
      return 'mdi:lightbulb';
    case 'climate':
      return 'mdi:thermostat';
    case 'lock':
      return state === 'locked' ? 'mdi:lock' : 'mdi:lock-open-variant';
    case 'binary_sensor':
      return 'mdi:motion-sensor';
    case 'switch':
      return 'mdi:toggle-switch';
    case 'fan':
      return 'mdi:fan';
    case 'cover':
      return 'mdi:window-shutter';
    case 'media_player':
      return 'mdi:speaker';
    case 'water_heater':
      return 'mdi:water-boiler';
    case 'alarm_control_panel':
      return 'mdi:shield-home';
    default:
      return 'mdi:circle-small';
  }
}

export class MatteRoomCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteRoomCardConfig;

  private _relativeTimer: number | null = null;

  private _gesture = new ActionGestureController({
    onTap: () => this._executeCardTap(),
    onHold: () => {
      if (!this.hass || !this._config) return;
      const defaultHold: ActionConfig = {
        action: 'more-info',
        entity: this._config.status_entity,
      };
      executeAction(
        this,
        this.hass,
        this._config.hold_action ?? defaultHold,
        this._config.status_entity,
        'medium',
      );
    },
    onDoubleTap: () => {
      if (!this.hass || !this._config || !this._config.double_tap_action) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.status_entity,
        'light',
      );
    },
    hasDoubleTap: () =>
      Boolean(
        this._config?.double_tap_action &&
          this._config.double_tap_action.action !== 'none',
      ),
  });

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
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.interactive {
        cursor: pointer;
      }
      .icon-circle.interactive:hover {
        transform: scale(1.06);
      }
      .icon-circle.interactive:active {
        transform: scale(0.93);
      }
      .top-row {
        width: 100%;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top-row .icon-circle {
        margin-bottom: 0;
      }
      .badges-row {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 6px;
        flex-shrink: 0;
      }
      .mini-badge {
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid transparent;
        background: var(--mm-icon-bg);
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .mini-badge:hover {
        transform: scale(1.1);
      }
      .mini-badge:active {
        transform: scale(0.92);
      }
      .mini-badge.unavailable {
        opacity: 0.4;
        filter: grayscale(0.5);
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

  connectedCallback() {
    super.connectedCallback();
    this._syncRelativeTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  private _syncRelativeTimer() {
    const mode = this._config?.secondary_info;
    const needsTicker = mode === 'last-changed' || mode === 'last-updated';
    if (needsTicker && this.isConnected) {
      if (this._relativeTimer === null) {
        this._relativeTimer = window.setInterval(() => this.requestUpdate(), 30_000);
      }
    } else if (this._relativeTimer !== null) {
      window.clearInterval(this._relativeTimer);
      this._relativeTimer = null;
    }
  }

  setConfig(config: MatteRoomCardConfig) {
    if (!config.name) throw new Error('You need to define a room name');
    this._config = { layout: 'vertical', ...config };
    this._syncRelativeTimer();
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
        {
          name: 'badges',
          selector: { entity: { multiple: true } },
        },
        {
          name: 'secondary_info',
          selector: {
            select: {
              options: ['state', 'last-changed', 'last-updated', 'none'],
              mode: 'dropdown',
            },
          },
        },
        { name: 'icon_tap_action', selector: { ui_action: {} } },
        { name: 'tap_action', selector: { ui_action: {} } },
        { name: 'hold_action', selector: { ui_action: {} } },
        { name: 'double_tap_action', selector: { ui_action: {} } },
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
          badges: 'Mini Entity Badges',
          secondary_info: 'Secondary Info',
          icon_tap_action: 'Icon Tap Action',
          tap_action: 'Tap Action',
          hold_action: 'Hold Action',
          double_tap_action: 'Double Tap Action',
        };
        return labels[schema.name] ?? schema.name;
      },
    };
  }

  private _executeCardTap() {
    if (!this.hass || !this._config) return;
    const defaultTap: ActionConfig = this._config.navigation_path
      ? { action: 'navigate', navigation_path: this._config.navigation_path }
      : { action: 'more-info', entity: this._config.status_entity };
    executeAction(
      this,
      this.hass,
      this._config.tap_action ?? defaultTap,
      this._config.status_entity,
      'light',
    );
  }

  private _onIconClick(e: Event) {
    e.stopPropagation();
    if (!this.hass || !this._config) return;
    if (this._config.icon_tap_action) {
      executeAction(
        this,
        this.hass,
        this._config.icon_tap_action,
        this._config.status_entity,
        'light',
      );
      return;
    }
    if (this._config.status_entity) {
      executeAction(
        this,
        this.hass,
        { action: 'toggle', entity: this._config.status_entity },
        this._config.status_entity,
        'light',
      );
      return;
    }
    this._executeCardTap();
  }

  private _onBadgeClick(e: Event, entityId: string) {
    e.stopPropagation();
    fireHaptic(this, 'light');
    fireMoreInfo(this, entityId);
  }

  private _renderBadges() {
    const badges = this._config.badges;
    if (!badges || badges.length === 0) return '';

    return html`
      <div class="badges-row">
        ${badges.map((entityId) => {
          const ent: HassEntity | undefined = this.hass.states[entityId];
          const s = ent?.state ?? 'unavailable';
          const isUnavailable = !ent || s === 'unavailable' || s === 'unknown';
          const isActive = !isUnavailable && BADGE_ACTIVE_STATES.has(s);
          const icon = ent?.attributes.icon || getDomainFallbackIcon(entityId, s);
          const accent =
            s === 'cooling' || s === 'cool'
              ? ACCENTS.blue
              : s === 'unlocked'
                ? ACCENTS.red
                : s === 'active' || entityId.startsWith('binary_sensor.')
                  ? ACCENTS.cyan
                  : ACCENTS.amber;
          const style = isActive
            ? `background:${accent.bg};color:${accent.hex};border-color:${accent.border};box-shadow:0 0 10px ${accent.bg};`
            : '';
          const title = ent?.attributes.friendly_name
            ? `${ent.attributes.friendly_name}: ${s}`
            : entityId;

          return html`
            <button
              type="button"
              class="mini-badge ${isUnavailable ? 'unavailable' : ''}"
              style=${style}
              title=${title}
              aria-label=${title}
              @pointerdown=${(e: Event) => e.stopPropagation()}
              @click=${(e: Event) => this._onBadgeClick(e, entityId)}
            >
              <ha-icon .icon=${icon}></ha-icon>
            </button>
          `;
        })}
      </div>
    `;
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
    const rawMetrics = this._getMetricsText();
    const secMode = this._config.secondary_info;
    const primaryId =
      this._config.status_entity ||
      this._config.temperature_entity ||
      this._config.humidity_entity ||
      this._config.badges?.[0];
    const primaryEntity = primaryId ? this.hass.states[primaryId] : undefined;
    const useFormatSecondary =
      secMode === 'last-changed' || secMode === 'last-updated' || secMode === 'none';
    const isRelativeSec = secMode === 'last-changed' || secMode === 'last-updated';

    const statusText = useFormatSecondary
      ? formatSecondaryInfo(primaryEntity, secMode, status.label)
      : status.label;
    const metrics = secMode === 'none' ? '' : rawMetrics;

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
    const inlineSub =
      secMode === 'none' ? '' : [metrics, statusText].filter(Boolean).join(' · ');
    const iconInteractive = this._config.icon_tap_action
      ? this._config.icon_tap_action.action !== 'none'
      : Boolean(this._config.status_entity);

    const iconCircle = html`
      <div
        class="icon-circle ${iconInteractive ? 'interactive' : ''}"
        style="background:${iconBg};color:${iconColor};${status.color ? `box-shadow:0 0 14px ${status.bg};` : ''}"
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @click=${this._onIconClick}
      >
        <ha-icon .icon=${this._config.icon || 'mdi:home'}></ha-icon>
      </div>
    `;
    const badgesHtml = this._renderBadges();

    return html`
      <div
        class="card ${horizontal ? 'horizontal' : ''} ${isUnavailable ? 'unavailable' : ''}"
        role="button"
        tabindex="0"
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${horizontal
          ? iconCircle
          : html`<div class="top-row">${iconCircle}${badgesHtml}</div>`}

        <div class="meta">
          <div class="name">${this._config.name}</div>
          ${horizontal
            ? html`${inlineSub ? html`<div class="metrics">${inlineSub}</div>` : ''}`
            : html`
                ${metrics ? html`<div class="metrics">${metrics}</div>` : ''}
                ${statusText
                  ? html`
                      <span
                        class="badge ${status.color && !isRelativeSec ? '' : 'muted'}"
                        style=${status.color && !isRelativeSec
                          ? `background:${status.bg};color:${status.color};box-shadow:0 0 10px ${status.bg};`
                          : ''}
                      >
                        ${statusText}
                      </span>
                    `
                  : ''}
              `}
        </div>

        ${horizontal ? badgesHtml : ''}
        ${horizontal ? html`<div class="chevron">›</div>` : ''}
      </div>
    `;
  }
}

if (!customElements.get('matte-room-card')) {
  customElements.define('matte-room-card', MatteRoomCard);
}