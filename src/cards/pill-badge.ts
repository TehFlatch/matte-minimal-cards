import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ACCENTS,
  accentTextColor,
  ActionConfig,
  HassEntity,
  HomeAssistant,
} from '../types';
import { ActionGestureController, executeAction, hasAction } from '../utils/actions';
import { ServiceFeedbackController } from '../utils/feedback';
import {
  defineCustomElement,
  getLockAccentKey,
  getLockIcon,
  resolveEntityIcon,
  shouldUpdateForHass,
} from '../utils/entities';
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
} from '../utils/editor';
import {
  formatPersonLocation,
  getBinarySensorIcon,
  highlightedPillStyle,
  isEntityActive,
  resolveColorHex,
  resolvePersonLocationIcon,
  resolvePillAccent,
} from './pill-bar';

export interface MattePillBadgeConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  color?: string;
  highlight_when_active?: boolean;
  show_entity_picture?: boolean;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export class MattePillBadge extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MattePillBadgeConfig;
  private _feedback = new ServiceFeedbackController(this);

  private _effectiveTapAction(): ActionConfig | undefined {
    if (!this._config) return undefined;
    if (this._config.tap_action !== undefined) return this._config.tap_action;
    return { action: 'more-info' };
  }

  private _gesture = new ActionGestureController({
    onTap: () => {
      const tap = this._effectiveTapAction();
      if (!this.hass || !this._config || !hasAction(tap)) return;
      executeAction(
        this,
        this.hass,
        tap,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    onHold: () => {
      if (!this.hass || !this._config || !hasAction(this._config.hold_action)) return;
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
      if (!this.hass || !this._config || !hasAction(this._config.double_tap_action)) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._effectiveTapAction()),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gesture.clear();
    this._feedback.clear();
  }

  static styles = [
    matteTokens,
    css`
      :host {
        display: inline-block;
        width: auto;
        height: auto;
        max-width: 100%;
      }
      .pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 0 13px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        cursor: default;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill.interactive {
        cursor: pointer;
      }
      .pill.interactive:active {
        transform: scale(0.96);
      }
      .pill:focus-visible {
        outline: none;
        box-shadow: var(--mm-focus-ring);
      }
      .pill.missing {
        border-style: dashed;
        color: var(--mm-muted);
      }
      .pill.has-avatar {
        padding-left: 7px;
      }
      .pill ha-icon {
        flex-shrink: 0;
        transition:
          color var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .pill-avatar-wrap {
        position: relative;
        width: 22px;
        height: 22px;
        flex-shrink: 0;
      }
      .pill-avatar {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        object-fit: cover;
        display: block;
        outline: 1px solid var(--mm-img-outline);
        outline-offset: -1px;
        box-sizing: border-box;
      }
      .pill-avatar-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1.5px solid var(--mm-bg);
        box-sizing: border-box;
      }
      .pill-text {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pill-sub {
        color: var(--mm-muted);
        font-weight: 400;
      }
    `,
  ];

  setConfig(config: MattePillBadgeConfig) {
    if (!config.entity) throw new Error('Entity is required');
    this._config = {
      highlight_when_active: false,
      show_entity_picture: false,
      ...config,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    return shouldUpdateForHass(changedProps, this.hass, [this._config?.entity]);
  }

  static getStubConfig(): MattePillBadgeConfig {
    return {
      type: 'custom:matte-pill-badge',
      entity: 'sensor.living_room_temperature',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: {} } },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Appearance', 'mdi:palette-outline', [
          {
            name: 'color',
            selector: {
              select: {
                options: ACCENT_OPTIONS,
                custom_value: true,
                mode: 'dropdown',
              },
            },
          },
          gridRow(
            { name: 'highlight_when_active', selector: { boolean: {} } },
            { name: 'show_entity_picture', selector: { boolean: {} } },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        color: 'Icon / Highlight Color',
        highlight_when_active: 'Highlight When Active',
        show_entity_picture: 'Show Entity Picture',
      }),
      computeHelper: makeHelperComputer({
        color: 'Pick an accent name or enter a custom hex color.',
        highlight_when_active: 'Adds a tinted border and glow while the entity is active.',
        show_entity_picture: 'Displays circular entity_picture avatar on person entities.',
        tap_action: 'Defaults to More Info if not set.',
      }),
    };
  }

  private _describe(e: HassEntity): { icon: string; color: string; text: string; sub?: string } {
    const domain = e.entity_id.split('.')[0];
    const dc = String(e.attributes?.device_class || '').toLowerCase();
    const customName = this._config.name?.trim();
    const name = customName || e.attributes.friendly_name || e.entity_id;
    const active = isEntityActive(e);

    if (domain === 'person') {
      return {
        icon: resolvePersonLocationIcon(this.hass, e.state),
        color: 'var(--mm-icon-color)',
        text: name,
        sub: formatPersonLocation(e.state),
      };
    }
    if (domain === 'lock') {
      const locked = e.state === 'locked';
      return {
        icon: getLockIcon(e.state),
        color: ACCENTS[getLockAccentKey(e.state)].hex,
        text: customName || (locked ? 'Locked' : 'Unlocked'),
        sub: customName ? (locked ? 'Locked' : 'Unlocked') : undefined,
      };
    }
    if (domain === 'scene') {
      return {
        icon: e.attributes.icon || 'mdi:palette',
        color: ACCENTS.amber.hex,
        text: name,
      };
    }
    if (domain === 'sensor') {
      const num = Number(e.state);
      const unit = e.attributes.unit_of_measurement || '';
      let icon = e.attributes.icon || 'mdi:gauge';
      let color = 'var(--mm-icon-color)';
      let valText = `${e.state} ${unit}`.trim();

      if (dc === 'temperature') {
        icon = 'mdi:thermometer';
        color = ACCENTS.amber.hex;
        valText = `${Number.isNaN(num) ? e.state : num.toFixed(1)}${unit}`;
      } else if (dc === 'humidity') {
        icon = 'mdi:water';
        color = ACCENTS.blue.hex;
        valText = `${Number.isNaN(num) ? e.state : Math.round(num)}${unit}`;
      } else if (dc === 'carbon_dioxide' || e.entity_id.includes('co2')) {
        icon = 'mdi:molecule-co2';
        color = Number.isNaN(num)
          ? 'var(--mm-icon-color)'
          : num < 800
            ? ACCENTS.green.hex
            : num < 1200
              ? ACCENTS.amber.hex
              : ACCENTS.red.hex;
        valText = Number.isNaN(num) ? `CO₂ ${e.state}` : `CO₂ ${Math.round(num)} ppm`;
      } else if (
        dc === 'volatile_organic_compounds' ||
        dc === 'volatile_organic_compounds_parts' ||
        e.entity_id.includes('tvoc')
      ) {
        icon = 'mdi:weather-windy';
        color = '#2DD4BF';
        valText = Number.isNaN(num) ? `TVOC ${e.state}` : `TVOC ${Math.round(num)}`;
      }
      return customName
        ? { icon, color, text: customName, sub: valText }
        : { icon, color, text: valText };
    }
    if (domain === 'binary_sensor') {
      return {
        icon: resolveEntityIcon(
          e.entity_id,
          e.state,
          e.attributes.icon,
          getBinarySensorIcon(dc, e.state),
          dc,
        ),
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    if (domain === 'climate') {
      return {
        icon: e.attributes.icon || 'mdi:thermostat',
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    if (domain === 'water_heater') {
      return {
        icon: e.attributes.icon || 'mdi:water-boiler',
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    if (domain === 'cover') {
      return {
        icon: resolveEntityIcon(
          e.entity_id,
          e.state,
          e.attributes.icon,
          active ? 'mdi:blinds-open' : 'mdi:blinds',
          dc,
        ),
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    if (domain === 'media_player') {
      return {
        icon: e.attributes.icon || (active ? 'mdi:play-circle-outline' : 'mdi:television'),
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    if (domain === 'alarm_control_panel') {
      return {
        icon: e.attributes.icon || (active ? 'mdi:shield-alert' : 'mdi:shield-check'),
        color: active ? resolvePillAccent(e) : ACCENTS.green.hex,
        text: name,
      };
    }
    if (domain === 'vacuum') {
      return {
        icon: e.attributes.icon || 'mdi:robot-vacuum',
        color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
        text: name,
      };
    }
    return {
      icon: e.attributes.icon || 'mdi:circle-medium',
      color: active ? resolvePillAccent(e) : 'var(--mm-icon-color)',
      text: name,
    };
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const e = this.hass.states[this._config.entity];
    if (!e) {
      return html`
        <div class="pill missing" title=${`Entity not found: ${this._config.entity}`}>
          <ha-icon .icon=${'mdi:alert-circle-outline'} style="color:var(--mm-subtle);"></ha-icon>
          <span class="pill-text">${this._config.entity}</span>
        </div>
      `;
    }

    const isUnavailable = e.state === 'unavailable' || e.state === 'unknown';
    const base = isUnavailable
      ? {
          icon: e.attributes.icon || 'mdi:alert-circle-outline',
          color: 'var(--mm-subtle)',
          text: this._config.name?.trim() || e.attributes.friendly_name || e.entity_id,
          sub: undefined as string | undefined,
        }
      : this._describe(e);

    const icon = this._config.icon?.trim() || base.icon;
    const active = !isUnavailable && isEntityActive(e);
    const customColorHex = this._config.color?.trim()
      ? resolveColorHex(this._config.color, ACCENTS.blue.hex)
      : undefined;
    const highlight = Boolean(this._config.highlight_when_active) && active;
    const accentHex = customColorHex || resolvePillAccent(e);
    const iconColor = isUnavailable
      ? 'var(--mm-subtle)'
      : highlight
        ? accentTextColor(accentHex)
        : customColorHex || base.color;
    const pillStyle = highlight ? highlightedPillStyle(accentHex) : nothing;

    const domain = e.entity_id.split('.')[0];
    const entityPic =
      this._config.show_entity_picture &&
      domain === 'person' &&
      !isUnavailable &&
      typeof e.attributes?.entity_picture === 'string' &&
      e.attributes.entity_picture.trim()
        ? e.attributes.entity_picture.trim()
        : undefined;
    const avatarDotColor =
      String(e.state).toLowerCase() === 'home'
        ? ACCENTS.green.hex
        : String(e.state).toLowerCase() === 'not_home'
          ? 'var(--mm-subtle)'
          : ACCENTS.blue.hex;

    const interactive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    const friendly = this._config.name?.trim() || e.attributes.friendly_name || e.entity_id;
    const label = base.sub
      ? `${friendly}: ${base.sub}`
      : base.text === friendly
        ? friendly
        : `${friendly}: ${base.text}`;

    return html`
      <div
        class="pill ${isUnavailable ? 'unavailable' : ''} ${entityPic ? 'has-avatar' : ''} ${interactive ? 'interactive' : ''} ${this._feedback.stateClass}"
        style=${pillStyle}
        role=${interactive ? 'button' : nothing}
        tabindex=${interactive ? '0' : nothing}
        aria-label=${label}
        title=${label}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointercancel=${this._gesture.onPointerCancel}
        @pointerup=${this._gesture.onPointerUp}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${entityPic
          ? html`
              <span class="pill-avatar-wrap">
                <img class="pill-avatar" src=${entityPic} alt="" />
                <span class="pill-avatar-dot" style="background:${avatarDotColor};"></span>
              </span>
            `
          : html`<ha-icon .icon=${icon} style="color:${iconColor};"></ha-icon>`}
        <span class="pill-text"
          >${base.text}${base.sub ? html`<span class="pill-sub"> · ${base.sub}</span>` : nothing}</span
        >
      </div>
    `;
  }
}

defineCustomElement('matte-pill-badge', MattePillBadge);
