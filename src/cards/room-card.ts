import { LitElement, html, svg, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  HassEntity,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  RelativeTimeTicker,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  capitalizeState,
  defineCustomElement,
  getLockAccentKey,
  getLockIcon,
  getOpeningIcon,
  HAZARD_BINARY_CLASSES,
  isEntityUnavailable,
  isNumericState,
  MOTION_BINARY_CLASSES,
  OPENING_BINARY_CLASSES,
  resolveEntityIcon,
} from '../utils/entities';
import { SparklineController } from '../utils/history';
import {
  buildSmoothSvgPath,
  resolveSensorSeverity,
} from '../utils/thresholds';
import {
  ACCENT_OPTIONS,
  emitConfigChanged,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface RoomBadgeConfig {
  entity: string;
  icon?: string;
  accent?: string;
  show_when_inactive?: boolean;
}

export type RoomBadgeEntry = string | RoomBadgeConfig;

export interface MatteRoomCardConfig {
  type: string;
  name?: string;
  area_id?: string;
  icon?: string;
  layout?: 'vertical' | 'horizontal';
  navigation_path?: string;
  temperature_entity?: string;
  humidity_entity?: string;
  status_entity?: string;
  badges?: RoomBadgeEntry[];
  exclude_entities?: string[];
  include_badges_in_status?: boolean;
  active_only_badges?: boolean;
  show_sparkline?: boolean;
  sparkline_entity?: string;
  sparkline_hours?: number;
  sparkline_color?: string;
  secondary_info?: SecondaryInfoMode;
  icon_tap_action?: ActionConfig;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface ResolvedRoomContext {
  areaId: string;
  name: string;
  icon: string;
  temperatureEntity?: string;
  humidityEntity?: string;
  statusEntity?: string;
  badges: RoomBadgeConfig[];
  autoBadges: boolean;
}

function normalizeBadge(entry: RoomBadgeEntry): RoomBadgeConfig | null {
  if (typeof entry === 'string') {
    const entity = entry.trim();
    return entity ? { entity } : null;
  }
  if (entry && typeof entry === 'object' && typeof entry.entity === 'string') {
    const entity = entry.entity.trim();
    if (!entity) return null;
    const icon = typeof entry.icon === 'string' ? entry.icon.trim() : '';
    const accent = typeof entry.accent === 'string' ? entry.accent.trim() : '';
    const out: RoomBadgeConfig = { entity };
    if (icon) out.icon = icon;
    if (accent) out.accent = accent;
    if (entry.show_when_inactive === true) out.show_when_inactive = true;
    return out;
  }
  return null;
}

function serializeBadge(badge: RoomBadgeConfig): RoomBadgeEntry {
  const entity = badge.entity.trim();
  const icon = badge.icon?.trim();
  const accent = badge.accent?.trim();
  if (icon || accent || badge.show_when_inactive === true) {
    return {
      entity,
      ...(icon ? { icon } : {}),
      ...(accent ? { accent } : {}),
      ...(badge.show_when_inactive === true ? { show_when_inactive: true } : {}),
    };
  }
  return entity;
}

const AUTO_BADGE_DOMAINS = new Set([
  'light',
  'climate',
  'fan',
  'media_player',
  'lock',
  'cover',
  'water_heater',
  'vacuum',
  'alarm_control_panel',
]);

function isAutoBadgeCandidate(entityId: string, entity: HassEntity): boolean {
  const domain = entityId.split('.')[0];
  if (AUTO_BADGE_DOMAINS.has(domain)) return true;
  if (domain === 'binary_sensor') {
    const dc = String(entity.attributes?.device_class || '').toLowerCase();
    return (
      HAZARD_BINARY_CLASSES.has(dc) ||
      OPENING_BINARY_CLASSES.has(dc) ||
      MOTION_BINARY_CLASSES.has(dc) ||
      dc === 'running'
    );
  }
  return false;
}

function getAutoBadgeRank(entityId: string, entity: HassEntity): number {
  const domain = entityId.split('.')[0];
  if (domain === 'lock' || domain === 'alarm_control_panel') return 0;
  if (domain === 'binary_sensor') {
    const dc = String(entity.attributes?.device_class || '').toLowerCase();
    if (HAZARD_BINARY_CLASSES.has(dc)) return 0;
    return 4;
  }
  if (domain === 'climate' || domain === 'water_heater') return 1;
  if (domain === 'light') return 2;
  return 3;
}

interface EntityStatusVisual {
  entityId?: string;
  label: string;
  color: string;
  bg: string;
  border: string;
  active: boolean;
  critical: boolean;
  unavailable: boolean;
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

function getDomainFallbackIcon(
  entityId: string,
  state?: string,
  deviceClass?: string,
): string {
  const domain = entityId.split('.')[0];
  switch (domain) {
    case 'light':
      return 'mdi:lightbulb';
    case 'climate':
      return 'mdi:thermostat';
    case 'lock':
      return getLockIcon(state);
    case 'binary_sensor':
      return getOpeningIcon(deviceClass, state) ?? 'mdi:motion-sensor';
    case 'switch':
      return 'mdi:toggle-switch';
    case 'fan':
      return 'mdi:fan';
    case 'cover':
      return getOpeningIcon(deviceClass, state) ?? 'mdi:window-shutter';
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

  private _ticker = new RelativeTimeTicker(this);
  private _sparkline = new SparklineController(this);
  private _feedback = new ServiceFeedbackController(this);

  private _hasCardTap(): boolean {
    return (
      hasAction(this._config?.tap_action) ||
      Boolean(this._config?.navigation_path?.trim())
    );
  }

  private _hasCardAction(): boolean {
    return (
      this._hasCardTap() ||
      hasAction(this._config?.hold_action) ||
      hasAction(this._config?.double_tap_action)
    );
  }

  private _gesture = new ActionGestureController({
    onTap: () => this._executeCardTap(),
    onHold: () => {
      if (!this.hass || !this._config || !hasAction(this._config.hold_action)) return;
      executeAction(
        this,
        this.hass,
        this._config.hold_action,
        this._config.status_entity,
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
        this._config.status_entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => this._hasCardTap(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  static styles = [
    matteTokens,
    css`
      :host {
        height: 100%;
      }
      .card {
        position: relative;
        overflow: hidden;
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        cursor: default;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.horizontal {
        height: 100%;
        min-height: 56px;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 12px;
        padding: 7px 16px;
        border-radius: var(--mm-radius-card);
      }
      .card.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        position: relative;
        z-index: 1;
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
          border-color var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.interactive {
        cursor: pointer;
      }
      @media (hover: hover) and (pointer: fine) {
        .icon-circle.interactive:hover {
          transform: scale(1.06);
        }
      }
      .icon-circle.interactive:active {
        transform: scale(0.93);
      }
      .top-row {
        position: relative;
        z-index: 1;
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
        position: relative;
        z-index: 1;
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
        flex-shrink: 0;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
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
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        flex: 1;
        min-width: 0;
        max-width: 100%;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .card.horizontal .name {
        font-size: var(--mm-title-size);
      }
      .metrics {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        line-height: 1.25;
        min-height: 1.25em;
        font-variant-numeric: tabular-nums;
      }
      .metrics.empty {
        visibility: hidden;
      }
      .card.horizontal .metrics {
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .badge {
        margin-top: 8px;
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: var(--mm-radius-btn);
        display: inline-block;
        align-self: flex-start;
        max-width: 100%;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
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
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
      .chevron {
        position: relative;
        z-index: 1;
        color: var(--mm-subtle);
        font-size: 20px;
        line-height: 1;
        flex-shrink: 0;
      }
      .spark-bg {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 42%;
        pointer-events: none;
        z-index: 0;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.08) 28%,
          rgba(0, 0, 0, 0.55) 62%,
          rgba(0, 0, 0, 0.92) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.08) 28%,
          rgba(0, 0, 0, 0.55) 62%,
          rgba(0, 0, 0, 0.92) 100%
        );
      }
      .card.horizontal .spark-bg {
        height: 65%;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.12) 28%,
          rgba(0, 0, 0, 0.58) 60%,
          rgba(0, 0, 0, 0.92) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.12) 28%,
          rgba(0, 0, 0, 0.58) 60%,
          rgba(0, 0, 0, 0.92) 100%
        );
      }
      .spark-bg svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .spark-bg-skeleton {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        opacity: 0.5;
        pointer-events: none;
        z-index: 0;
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
    this._ticker.clear();
  }

  private _resolveAreaData(cfg?: MatteRoomCardConfig): ResolvedRoomContext {
    const c = cfg ?? this._config;
    const areaId = c?.area_id?.trim() || '';
    const area = areaId && this.hass ? this.hass.areas?.[areaId] : undefined;
    const name = c?.name?.trim() || area?.name || areaId || '';
    const icon = c?.icon?.trim() || area?.icon?.trim() || 'mdi:home';
    const statusEntity = c?.status_entity?.trim() || undefined;

    const configuredBadges = (c?.badges ?? [])
      .map(normalizeBadge)
      .filter((b): b is RoomBadgeConfig => Boolean(b));

    let temperatureEntity = c?.temperature_entity?.trim() || undefined;
    let humidityEntity = c?.humidity_entity?.trim() || undefined;
    let badges = configuredBadges;
    let autoBadges = false;

    if (areaId && this.hass) {
      const excludeSet = new Set(
        (c?.exclude_entities ?? [])
          .map((e) => (typeof e === 'string' ? e.trim() : ''))
          .filter(Boolean),
      );
      const areaEntities: Array<{ id: string; state: HassEntity }> = [];
      for (const reg of Object.values(this.hass.entities ?? {})) {
        if (!reg?.entity_id) continue;
        if (excludeSet.has(reg.entity_id)) continue;
        if (reg.hidden || reg.disabled) continue;
        if (reg.entity_category === 'diagnostic' || reg.entity_category === 'config') continue;
        // device_id is ephemeral (changes on device re-add in HA); read-only runtime lookup only,
        // never stored in config, editors, service calls, or triggers.
        const resolvedArea =
          reg.area_id || (reg.device_id ? this.hass.devices?.[reg.device_id]?.area_id : null);
        if (resolvedArea !== areaId) continue;
        const state = this.hass.states[reg.entity_id];
        if (!state) continue;
        areaEntities.push({ id: reg.entity_id, state });
      }

      const pickSensor = (deviceClass: string): string | undefined => {
        const matches = areaEntities.filter(
          (item) =>
            item.id.startsWith('sensor.') &&
            String(item.state.attributes?.device_class || '').toLowerCase() === deviceClass,
        );
        if (matches.length === 0) return undefined;
        matches.sort((a, b) => {
          const aOk = isNumericState(a.state) ? 0 : 1;
          const bOk = isNumericState(b.state) ? 0 : 1;
          return aOk - bOk || a.id.localeCompare(b.id);
        });
        return matches[0].id;
      };

      if (!temperatureEntity) {
        temperatureEntity = pickSensor('temperature');
      }
      if (!humidityEntity) {
        humidityEntity = pickSensor('humidity');
      }
      if (configuredBadges.length === 0) {
        autoBadges = true;
        badges = areaEntities
          .filter((item) => item.id !== statusEntity && isAutoBadgeCandidate(item.id, item.state))
          .sort(
            (a, b) =>
              getAutoBadgeRank(a.id, a.state) - getAutoBadgeRank(b.id, b.state) ||
              a.id.localeCompare(b.id),
          )
          .map((item) => ({ entity: item.id }));
      }
    }

    return {
      areaId,
      name,
      icon,
      temperatureEntity,
      humidityEntity,
      statusEntity,
      badges,
      autoBadges,
    };
  }

  private _resolveSparkEntityId(
    cfg?: MatteRoomCardConfig,
    ctx?: ResolvedRoomContext,
  ): string | undefined {
    const c = cfg ?? this._config;
    if (!c) return undefined;
    const explicit = c.sparkline_entity?.trim();
    if (explicit) return explicit;
    if (ctx) return ctx.temperatureEntity || ctx.humidityEntity;
    if (c.temperature_entity || c.humidity_entity) {
      return c.temperature_entity || c.humidity_entity;
    }
    if (this.hass && c.area_id?.trim()) {
      const resolved = this._resolveAreaData(c);
      return resolved.temperatureEntity || resolved.humidityEntity;
    }
    return undefined;
  }

  setConfig(config: MatteRoomCardConfig) {
    if (!config.name?.trim() && !config.area_id?.trim()) {
      throw new Error('You need to define a room name or area_id');
    }
    const prevId = this._resolveSparkEntityId(this._config);
    const prevArea = this._config?.area_id?.trim() || '';
    const prevHours = this._config?.sparkline_hours ?? 12;
    const prevShow = Boolean(this._config?.show_sparkline);
    this._config = {
      layout: 'vertical',
      show_sparkline: false,
      sparkline_hours: 12,
      ...config,
    };
    const nextId = this._resolveSparkEntityId(this._config);
    const nextArea = this._config.area_id?.trim() || '';
    const nextHours = this._config.sparkline_hours ?? 12;
    const nextShow = Boolean(this._config.show_sparkline);
    if (
      prevId !== nextId ||
      prevArea !== nextArea ||
      prevHours !== nextHours ||
      (!prevShow && nextShow)
    ) {
      this._sparkline.reset();
    }
    this._ticker.sync(this._config.secondary_info);
  }

  updated() {
    if (!this.hass || !this._config?.show_sparkline) return;
    const id = this._resolveSparkEntityId();
    if (!id) return;
    void this._sparkline.maybeFetch(
      this.hass,
      id,
      this._config.sparkline_hours ?? 12,
      { requireNumeric: true, minHours: 1, maxHours: 72 },
    );
  }

  private _resolveSparkColor(sparkEntity: HassEntity | undefined, statusColor: string): string {
    const custom = this._config.sparkline_color?.trim();
    if (custom) {
      const key = custom.toLowerCase();
      if (key in ACCENTS) return ACCENTS[key].hex;
      return rgbToHex(parseRgb(custom, [245, 158, 11]));
    }
    if (sparkEntity) {
      const severity = resolveSensorSeverity(sparkEntity, undefined, true);
      if (severity) return severity.hex;
      const dc = String(sparkEntity.attributes?.device_class || '').toLowerCase();
      if (dc === 'temperature') return ACCENTS.amber.hex;
      if (dc === 'humidity') return ACCENTS.blue.hex;
    }
    if (statusColor) return statusColor;
    return ACCENTS.cyan.hex;
  }

  private _renderSparkBg(sparkPath: string, sparkColor: string) {
    const areaPath = `${sparkPath} L 200 40 L 0 40 Z`;
    return html`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${svg`
            <defs>
              <linearGradient id="mm-room-spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${sparkColor}" stop-opacity="0.24"></stop>
                <stop offset="100%" stop-color="${sparkColor}" stop-opacity="0.02"></stop>
              </linearGradient>
            </defs>
            <path d=${areaPath} fill="url(#mm-room-spark-grad)"></path>
            <path
              d=${sparkPath}
              fill="none"
              stroke=${sparkColor}
              stroke-width="1.75"
              stroke-opacity="0.52"
              stroke-linecap="round"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            ></path>
          `}
        </svg>
      </div>
    `;
  }

  getCardSize() {
    return this._config?.layout === 'horizontal' ? 2 : 3;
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

  static getConfigElement() {
    return document.createElement('matte-room-card-editor');
  }

  private _executeCardTap() {
    if (!this.hass || !this._config) return;
    if (hasAction(this._config.tap_action)) {
      executeAction(
        this,
        this.hass,
        this._config.tap_action,
        this._config.status_entity,
        'light',
        this._feedback.actionCallbacks,
      );
      return;
    }
    const navPath = this._config.navigation_path?.trim();
    if (navPath) {
      executeAction(
        this,
        this.hass,
        { action: 'navigate', navigation_path: navPath },
        this._config.status_entity,
        'light',
        this._feedback.actionCallbacks,
      );
    }
  }

  private _onIconClick(e: Event) {
    if (!this.hass || !this._config || !hasAction(this._config.icon_tap_action)) {
      return;
    }
    e.stopPropagation();
    executeAction(
      this,
      this.hass,
      this._config.icon_tap_action,
      this._config.status_entity,
      'light',
      this._feedback.actionCallbacks,
    );
  }

  private _renderBadges(ctx: ResolvedRoomContext) {
    const badges = ctx.badges;
    if (badges.length === 0) return '';

    const evaluated = badges.map((badge) => {
      const ent: HassEntity | undefined = this.hass.states[badge.entity];
      const s = ent?.state ?? 'unavailable';
      const visual = this._describeEntityStatus(badge.entity);
      const isUnavailable = !ent || !visual || visual.unavailable;
      const isActive = !isUnavailable && visual.active;
      return { badge, ent, s, visual, isUnavailable, isActive };
    });

    const activeOnly =
      this._config.active_only_badges !== undefined
        ? this._config.active_only_badges === true
        : ctx.autoBadges;

    const visible = activeOnly
      ? evaluated.filter((item) => item.isActive || item.badge.show_when_inactive === true)
      : evaluated;

    if (visible.length === 0) return '';

    return html`
      <div class="badges-row">
        ${visible.map(({ badge, ent, s, visual, isUnavailable, isActive }) => {
          const dc = String(ent?.attributes.device_class || '');
          const icon = resolveEntityIcon(
            badge.entity,
            s,
            badge.icon || ent?.attributes.icon,
            getDomainFallbackIcon(badge.entity, s, dc),
            dc,
          );
          let style = '';
          if (isActive) {
            const customAccent = badge.accent?.trim();
            if (customAccent) {
              const named = ACCENTS[customAccent.toLowerCase()];
              if (named) {
                style = `background:${named.bg};color:${named.hex};border-color:${named.border};box-shadow:0 0 10px ${named.bg};`;
              } else {
                const rgb = parseRgb(customAccent, [56, 189, 248]);
                const bg = rgba(rgb, 0.18);
                style = `background:${bg};color:${rgbToHex(rgb)};border-color:${rgba(rgb, 0.45)};box-shadow:0 0 10px ${bg};`;
              }
            } else if (visual?.color) {
              style = `background:${visual.bg};color:${visual.color};border-color:${visual.border};box-shadow:0 0 10px ${visual.bg};`;
            }
          }
          const title = ent?.attributes.friendly_name
            ? `${ent.attributes.friendly_name}: ${s}`
            : badge.entity;

          return html`
            <span
              class="mini-badge ${isUnavailable ? 'unavailable' : ''}"
              style=${style}
              title=${title}
              aria-label=${title}
            >
              <ha-icon .icon=${icon}></ha-icon>
            </span>
          `;
        })}
      </div>
    `;
  }

  private _getStatusDeviceName(entityId: string, entity: HassEntity): string {
    const regEntry = this.hass.entities?.[entityId];
    // device_id is ephemeral (changes on device re-add in HA); read-only runtime lookup only,
    // never stored in config, editors, service calls, or triggers.
    const device = regEntry?.device_id
      ? this.hass.devices?.[regEntry.device_id]
      : undefined;
    const raw =
      device?.name_by_user ||
      device?.name ||
      regEntry?.name ||
      entity.attributes.friendly_name ||
      '';
    return raw.trim();
  }

  private _describeEntityStatus(entityId: string): EntityStatusVisual | null {
    const entity = this.hass.states[entityId];
    if (!entity) return null;

    const domain = entityId.split('.')[0];
    const s = entity.state;
    const deviceName = this._getStatusDeviceName(entityId, entity);
    const fmt = (stateText: string) =>
      deviceName ? `${deviceName}: ${stateText}` : stateText;
    const idle = (label: string, unavailable = false): EntityStatusVisual => ({
      entityId,
      label,
      color: '',
      bg: '',
      border: '',
      active: false,
      critical: false,
      unavailable,
    });
    const active = (
      label: string,
      accent: { hex: string; bg: string; border: string },
      critical = false,
    ): EntityStatusVisual => ({
      entityId,
      label,
      color: accent.hex,
      bg: accent.bg,
      border: accent.border,
      active: true,
      critical,
      unavailable: false,
    });

    if (s === 'unavailable' || s === 'unknown') {
      return idle(fmt('Unavailable'), true);
    }

    const cap = capitalizeState(s);

    if (domain === 'climate') {
      if (s === 'off') return idle(fmt('Off'));
      if (s === 'fan_only') return active(fmt('Fan'), ACCENTS.cyan);
      if (s === 'dry') return active(fmt('Drying'), ACCENTS.cyan);

      const hvacAction = String(entity.attributes?.hvac_action ?? '').toLowerCase();
      if (hvacAction === 'heating') return active(fmt('Heating'), ACCENTS.amber);
      if (hvacAction === 'preheating') return active(fmt('Preheating'), ACCENTS.amber);
      if (hvacAction === 'cooling') return active(fmt('Cooling'), ACCENTS.blue);
      if (hvacAction === 'drying') return active(fmt('Drying'), ACCENTS.cyan);
      if (hvacAction === 'fan') return active(fmt('Fan'), ACCENTS.cyan);
      if (hvacAction === 'defrosting') return active(fmt('Defrosting'), ACCENTS.cyan);
      if (hvacAction === 'idle') return idle(fmt('Idle'));
      if (hvacAction === 'off') return idle(fmt('Off'));

      // Fallback to hvac_mode when hvac_action is missing or unhelpful
      const hvacMode = String(entity.attributes?.hvac_mode ?? '').toLowerCase();
      if (hvacMode === 'heat') return active(fmt('Heating'), ACCENTS.amber);
      if (hvacMode === 'cool') return active(fmt('Cooling'), ACCENTS.blue);
      if (hvacMode === 'dry') return active(fmt('Drying'), ACCENTS.cyan);
      if (hvacMode === 'fan_only') return active(fmt('Fan'), ACCENTS.cyan);
      if (hvacMode === 'auto') return active(fmt('Auto'), ACCENTS.cyan);
      if (hvacMode === 'heat_cool') return active(fmt('Auto'), ACCENTS.cyan);

      if (s === 'heat') return active(fmt('Heating'), ACCENTS.amber);
      if (s === 'cool') return active(fmt('Cooling'), ACCENTS.blue);
      if (s === 'heat_cool' || s === 'auto') return active(fmt('Auto'), ACCENTS.cyan);
      return active(fmt(cap), ACCENTS.cyan);
    }
    if (domain === 'lock') {
      if (s === 'locked') return idle(fmt('Locked'));
      const lockAccent = getLockAccentKey(s);
      return active(
        fmt(s === 'unlocked' ? 'Unlocked' : cap),
        ACCENTS[lockAccent],
        lockAccent === 'red',
      );
    }
    if (domain === 'alarm_control_panel') {
      if (s === 'disarmed') return idle(fmt('Disarmed'));
      if (s === 'triggered') return active(fmt('Triggered'), ACCENTS.red, true);
      return active(fmt(cap), ACCENTS.amber);
    }
    if (domain === 'light') {
      return s === 'on'
        ? active(deviceName ? `${deviceName}: On` : 'Lights On', ACCENTS.amber)
        : idle(deviceName ? `${deviceName}: Off` : 'Lights Off');
    }
    if (domain === 'binary_sensor') {
      if (s !== 'on') return idle(fmt('Idle'));
      const dc = String(entity.attributes.device_class || '').toLowerCase();
      if (HAZARD_BINARY_CLASSES.has(dc)) {
        const dcLabel = dc.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
        return active(fmt(dcLabel || 'Alert'), ACCENTS.red, true);
      }
      if (OPENING_BINARY_CLASSES.has(dc)) {
        return active(fmt('Open'), ACCENTS.amber);
      }
      if (MOTION_BINARY_CLASSES.has(dc)) {
        return active(fmt(dc === 'occupancy' ? 'Occupied' : 'Motion'), ACCENTS.cyan);
      }
      if (dc === 'running') {
        return active(fmt('Running'), ACCENTS.cyan);
      }
      return active(fmt('Active'), ACCENTS.cyan);
    }
    if (domain === 'water_heater') {
      const curr = entity.attributes.current_temperature;
      const hasCurr = curr != null && curr !== '' && !Number.isNaN(Number(curr));
      const label = hasCurr
        ? `${deviceName || 'Boiler'}: ${Math.round(Number(curr))}°C`
        : s === 'off'
          ? fmt('Off')
          : fmt(cap);
      return s !== 'off' ? active(label, ACCENTS.cyan) : idle(label);
    }
    if (domain === 'media_player') {
      if (s === 'playing' || s === 'buffering') {
        return active(fmt(cap), ACCENTS.blue);
      }
      return idle(fmt(s === 'paused' ? 'Paused' : cap));
    }
    if (domain === 'fan') {
      return s === 'on' ? active(fmt('On'), ACCENTS.cyan) : idle(fmt('Off'));
    }
    if (domain === 'cover') {
      if (s === 'open' || s === 'opening' || s === 'closing') {
        return active(fmt(cap), ACCENTS.blue);
      }
      return idle(fmt(s === 'closed' ? 'Closed' : cap));
    }
    if (domain === 'vacuum') {
      if (s === 'error') return active(fmt('Error'), ACCENTS.red, true);
      if (s === 'cleaning' || s === 'returning') {
        return active(fmt(cap), ACCENTS.cyan);
      }
      return idle(fmt(cap));
    }
    if (domain === 'switch' || domain === 'input_boolean') {
      return s === 'on' ? active(fmt('On'), ACCENTS.amber) : idle(fmt('Off'));
    }
    if (BADGE_ACTIVE_STATES.has(s)) {
      return active(fmt(cap), ACCENTS.amber);
    }
    return idle(fmt(cap));
  }

  private _getStatusVisual(ctx: ResolvedRoomContext): EntityStatusVisual {
    const empty: EntityStatusVisual = {
      entityId: undefined,
      label: '',
      color: '',
      bg: '',
      border: '',
      active: false,
      critical: false,
      unavailable: false,
    };

    const mainId = ctx.statusEntity;
    const mainStatus = mainId ? this._describeEntityStatus(mainId) : null;

    if (this._config.include_badges_in_status === false) {
      return mainStatus ?? empty;
    }

    const badgeIds = ctx.badges.map((b) => b.entity).filter((id) => id !== mainId);

    const badgeStatuses = badgeIds
      .map((id) => this._describeEntityStatus(id))
      .filter((st): st is EntityStatusVisual => Boolean(st));

    // 1. Critical security/hazard alert (main first, then badges in configured order)
    if (mainStatus?.critical) return mainStatus;
    const criticalBadge = badgeStatuses.find((st) => st.critical);
    if (criticalBadge) return criticalBadge;

    // 2. Active main entity
    if (mainStatus?.active) return mainStatus;

    // 3. First active badge entity in configured order
    const activeBadge = badgeStatuses.find((st) => st.active);
    if (activeBadge) return activeBadge;

    // 4. Idle fallback
    if (mainStatus) return mainStatus;
    if (badgeIds.length > 0) {
      const hasAvailableBadge = badgeStatuses.some((st) => !st.unavailable);
      return {
        entityId: badgeIds[0],
        label: hasAvailableBadge ? 'Off' : 'Unavailable',
        color: '',
        bg: '',
        border: '',
        active: false,
        critical: false,
        unavailable: !hasAvailableBadge,
      };
    }

    return empty;
  }

  private _getMetricsText(ctx: ResolvedRoomContext): string {
    const parts: string[] = [];
    const tId = ctx.temperatureEntity;
    const hId = ctx.humidityEntity;

    const tEnt = tId ? this.hass.states[tId] : undefined;
    const tVal = tEnt ? Number(tEnt.state) : NaN;
    if (!Number.isNaN(tVal)) {
      const unit =
        tEnt?.attributes?.unit_of_measurement ||
        this.hass.config?.unit_system?.temperature ||
        '°C';
      parts.push(`${tVal.toFixed(1)}${unit}`);
    }

    const hVal = hId ? Number(this.hass.states[hId]?.state) : NaN;
    if (!Number.isNaN(hVal)) parts.push(`${Math.round(hVal)}%`);

    return parts.join(' · ');
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const ctx = this._resolveAreaData();
    const horizontal = this._config.layout === 'horizontal';
    const status = this._getStatusVisual(ctx);
    const rawMetrics = this._getMetricsText(ctx);
    const secMode = this._config.secondary_info;
    const badgeEntityIds = ctx.badges.map((b) => b.entity);
    const primaryId =
      status.entityId ||
      ctx.statusEntity ||
      ctx.temperatureEntity ||
      ctx.humidityEntity ||
      badgeEntityIds[0];
    const primaryEntity = primaryId ? this.hass.states[primaryId] : undefined;
    const useFormatSecondary =
      secMode === 'last-changed' || secMode === 'last-updated' || secMode === 'none';
    const isRelativeSec = secMode === 'last-changed' || secMode === 'last-updated';

    const statusText = useFormatSecondary
      ? formatSecondaryInfo(primaryEntity, secMode, status.label)
      : status.label;
    const metrics = secMode === 'none' ? '' : rawMetrics;

    const baseTrackedIds = [
      ctx.temperatureEntity,
      ctx.humidityEntity,
      ctx.statusEntity,
    ].filter((id): id is string => Boolean(id));
    const trackedIds = baseTrackedIds.length > 0 ? baseTrackedIds : badgeEntityIds;
    const isUnavailable =
      trackedIds.length > 0 &&
      trackedIds.every((id) => {
        const st = this.hass.states[id];
        return !st || st.state === 'unavailable';
      });
    const iconStyle = status.color
      ? activeIconStyle(parseRgb(status.color, [245, 158, 11]), status.color)
      : '';
    const inlineSub =
      secMode === 'none' ? '' : [metrics, statusText].filter(Boolean).join(' · ');
    const iconInteractive = hasAction(this._config.icon_tap_action);
    const cardInteractive = this._hasCardAction();

    const statusEntity = status.entityId ? this.hass.states[status.entityId] : undefined;
    const statusDomain = status.entityId?.split('.')[0];
    const openingIcon =
      statusDomain === 'binary_sensor' || statusDomain === 'cover'
        ? getOpeningIcon(String(statusEntity?.attributes.device_class || ''), statusEntity?.state)
        : null;
    const roomIcon = status.entityId?.startsWith('lock.')
      ? getLockIcon(statusEntity?.state)
      : openingIcon ?? ctx.icon;

    const iconCircle = html`
      <div
        class="icon-circle ${iconInteractive ? 'interactive' : ''}"
        role=${iconInteractive ? 'button' : nothing}
        tabindex=${iconInteractive ? '0' : nothing}
        aria-label=${iconInteractive ? `${ctx.name} icon action` : nothing}
        style=${iconStyle}
        @pointerdown=${iconInteractive ? (e: Event) => e.stopPropagation() : nothing}
        @click=${this._onIconClick}
        @keydown=${iconInteractive
          ? (e: KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this._onIconClick(e);
              }
            }
          : nothing}
      >
        <ha-icon .icon=${roomIcon}></ha-icon>
      </div>
    `;
    const badgesHtml = this._renderBadges(ctx);

    const showSpark = Boolean(this._config.show_sparkline);
    const sparkEntityId = showSpark ? this._resolveSparkEntityId(this._config, ctx) : undefined;
    const sparkEntity = sparkEntityId ? this.hass.states[sparkEntityId] : undefined;
    const sparkUnavailable = isEntityUnavailable(sparkEntity);
    let sparkPath = '';
    if (showSpark && !sparkUnavailable && this._sparkline.points.length >= 2) {
      const min = Math.min(...this._sparkline.points);
      const max = Math.max(...this._sparkline.points);
      sparkPath =
        min === max
          ? 'M 0 20 L 200 20'
          : buildSmoothSvgPath(this._sparkline.points, 200, 40, 5);
    }
    const sparkColor = this._resolveSparkColor(sparkEntity, status.color);
    const showSparkSkeleton =
      showSpark && Boolean(sparkEntityId) && !sparkUnavailable && this._sparkline.loading && !sparkPath;

    return html`
      <div
        class="card ${horizontal ? 'horizontal' : ''} ${cardInteractive ? 'interactive' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
        role=${cardInteractive ? 'button' : nothing}
        tabindex=${cardInteractive ? '0' : nothing}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${sparkPath
          ? this._renderSparkBg(sparkPath, sparkColor)
          : showSparkSkeleton
            ? html`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>`
            : ''}
        ${horizontal
          ? iconCircle
          : html`<div class="top-row">${iconCircle}${badgesHtml}</div>`}

        <div class="meta">
          <div class="name" title=${ctx.name}>${ctx.name}</div>
          ${horizontal
            ? html`${inlineSub ? html`<div class="metrics" title=${inlineSub}>${inlineSub}</div>` : ''}`
            : html`
                <div
                  class="metrics ${metrics ? '' : 'empty'}"
                  aria-hidden=${metrics ? nothing : 'true'}
                >
                  ${metrics || '\u00A0'}
                </div>
                ${statusText
                  ? html`
                      <span
                        class="badge ${status.color && !isRelativeSec ? '' : 'muted'}"
                        title=${statusText}
                        style=${status.color && !isRelativeSec
                          ? `background:color-mix(in srgb, ${status.color} 18%, var(--mm-bg));color:${accentTextColor(status.color)};box-shadow:0 0 10px ${status.bg};`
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

const computeEditorLabel = makeLabelComputer({
  area_id: 'Area (Auto-Discovery)',
  name: 'Room Name',
  layout: 'Card Layout',
  navigation_path: 'Room Subview Path',
  temperature_entity: 'Temperature Sensor',
  humidity_entity: 'Humidity Sensor',
  status_entity: 'Status Entity',
  exclude_entities: 'Excluded Auto-Discovered Entities',
  include_badges_in_status: 'Include Secondary Entities in Status Pill',
  active_only_badges: 'Only Show Active Mini Badges',
  show_when_inactive: 'Keep Visible When Inactive',
  show_sparkline: 'Show Background Sparkline',
  sparkline_entity: 'Sparkline Sensor',
  sparkline_color: 'Sparkline Color',
  icon_tap_action: 'Icon Tap Action',
});

const computeEditorHelper = makeHelperComputer({
  area_id: 'Auto-populates name, icon, temp/humidity sensors, sparkline, and active room badges.',
  name: 'Optional when an Area is selected.',
  navigation_path: 'Dashboard path opened on card tap (e.g. living-room).',
  status_entity: 'Drives active highlight, icon glow, and status pill label.',
  exclude_entities: 'Hides selected entities from area auto-discovery.',
  show_when_inactive: 'Pins this badge even when Only Show Active Mini Badges is enabled.',
  include_badges_in_status: 'Promotes active secondary entities into the main status pill.',
  active_only_badges: 'Hides idle/off mini badges while keeping active alerts visible (defaults to on for area auto-discovery).',
  sparkline_entity: 'Defaults to Temperature or Humidity sensor if omitted.',
  sparkline_color: 'Pick an accent name or enter a custom hex color.',
  icon_tap_action: 'Action triggered when tapping the room icon circle.',
});

const TOP_KEYS: Array<keyof MatteRoomCardConfig> = [
  'area_id',
  'name',
  'icon',
  'layout',
  'navigation_path',
  'status_entity',
];

const TOP_SCHEMA = [
  { name: 'area_id', selector: { area: {} } },
  { name: 'name', selector: { text: {} } },
  gridRow(
    { name: 'icon', selector: { icon: {} } },
    {
      name: 'layout',
      selector: {
        select: {
          options: [
            { value: 'vertical', label: 'Vertical' },
            { value: 'horizontal', label: 'Horizontal' },
          ],
          mode: 'dropdown',
        },
      },
    },
  ),
  { name: 'navigation_path', selector: { text: {} } },
  {
    name: 'status_entity',
    selector: {
      entity: {
        domain: [
          'climate',
          'light',
          'lock',
          'water_heater',
          'binary_sensor',
          'alarm_control_panel',
          'fan',
          'cover',
          'media_player',
          'vacuum',
          'switch',
          'input_boolean',
        ],
      },
    },
  },
];

const BADGE_ROW_SCHEMA = [
  gridRow(
    { name: 'entity', selector: { entity: {} } },
    { name: 'icon', selector: { icon: {} } },
  ),
  gridRow(
    {
      name: 'accent',
      selector: { select: { options: ACCENT_OPTIONS, mode: 'dropdown' } },
    },
    { name: 'show_when_inactive', selector: { boolean: {} } },
  ),
];

const BOTTOM_KEYS: Array<keyof MatteRoomCardConfig> = [
  'temperature_entity',
  'humidity_entity',
  'show_sparkline',
  'sparkline_entity',
  'sparkline_hours',
  'sparkline_color',
  'include_badges_in_status',
  'active_only_badges',
  'exclude_entities',
  'secondary_info',
  'icon_tap_action',
  'tap_action',
  'hold_action',
  'double_tap_action',
];

const BOTTOM_SCHEMA = [
  expandableSection('Sensors & Sparkline', 'mdi:chart-line', [
    gridRow(
      {
        name: 'temperature_entity',
        selector: { entity: { domain: 'sensor', device_class: 'temperature' } },
      },
      {
        name: 'humidity_entity',
        selector: { entity: { domain: 'sensor', device_class: 'humidity' } },
      },
    ),
    { name: 'show_sparkline', selector: { boolean: {} } },
    { name: 'sparkline_entity', selector: { entity: { domain: 'sensor' } } },
    gridRow(
      { name: 'sparkline_hours', selector: { number: { min: 1, max: 72, mode: 'box' } } },
      {
        name: 'sparkline_color',
        selector: {
          select: {
            options: ACCENT_OPTIONS,
            custom_value: true,
            mode: 'dropdown',
          },
        },
      },
    ),
  ]),
  expandableSection('Appearance', 'mdi:palette-outline', [
    { name: 'include_badges_in_status', selector: { boolean: {} } },
    { name: 'active_only_badges', selector: { boolean: {} } },
    { name: 'exclude_entities', selector: { entity: { multiple: true } } },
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
  interactionsSection([{ name: 'icon_tap_action', selector: { ui_action: {} } }]),
];

export class MatteRoomCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _pendingRows: { state: true },
    _badgesExpanded: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteRoomCardConfig;
  declare private _pendingRows: RoomBadgeConfig[];
  declare private _badgesExpanded: boolean;

  constructor() {
    super();
    this._pendingRows = [];
    this._badgesExpanded = false;
  }

  static styles = css`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .accordion {
      border-radius: 6px;
      border: 1px solid var(--outline-color, var(--divider-color, rgba(255, 255, 255, 0.14)));
      background: transparent;
      overflow: hidden;
    }
    .accordion-header {
      appearance: none;
      width: 100%;
      box-sizing: border-box;
      border: none;
      background: transparent;
      color: var(--primary-text-color, #f1f5f9);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .accordion-header:hover {
        background: color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent);
      }
    }
    .accordion-header ha-icon {
      color: var(--secondary-text-color, #94a3b8);
      flex-shrink: 0;
    }
    .accordion-title {
      flex: 1;
      min-width: 0;
    }
    .badges-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 12px 12px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    }
    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
      padding-top: 6px;
    }
    .badge-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: var(--mm-radius-btn);
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .badge-form {
      flex: 1;
      min-width: 0;
    }
    .row-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }
    .icon-btn {
      appearance: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
      transition: background 120ms ease, color 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn:hover:not(:disabled) {
        background: var(--divider-color, rgba(255, 255, 255, 0.08));
        color: var(--primary-text-color, #f1f5f9);
      }
    }
    @media (hover: hover) and (pointer: fine) {
      .icon-btn.danger:hover:not(:disabled) {
        color: var(--error-color, #f87171);
      }
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .add-btn {
      appearance: none;
      font-family: inherit;
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #38bdf8);
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      --mdc-icon-size: 16px;
      transition: background 120ms ease;
    }
    @media (hover: hover) and (pointer: fine) {
      .add-btn:hover {
        background: color-mix(in srgb, var(--primary-color, #38bdf8) 12%, transparent);
      }
    }
  `;

  setConfig(config: MatteRoomCardConfig) {
    this._config = { ...config };
  }

  private _emitConfig(next: MatteRoomCardConfig) {
    this._config = next;
    emitConfigChanged(this, next);
  }

  private _getSavedBadges(): RoomBadgeConfig[] {
    return (this._config?.badges ?? [])
      .map(normalizeBadge)
      .filter((b): b is RoomBadgeConfig => Boolean(b));
  }

  private _emitBadges(badges: RoomBadgeConfig[]) {
    const next: MatteRoomCardConfig = { ...this._config };
    if (badges.length === 0) {
      delete next.badges;
    } else {
      next.badges = badges.map(serializeBadge);
    }
    this._emitConfig(next);
  }

  private _pickFormData(keys: Array<keyof MatteRoomCardConfig>): Record<string, any> {
    const out: Record<string, any> = {};
    for (const k of keys) {
      if (k === 'include_badges_in_status' && this._config[k] === undefined) {
        out[k] = true;
      } else if (k === 'show_sparkline' && this._config[k] === undefined) {
        out[k] = false;
      } else if (k === 'active_only_badges' && this._config[k] === undefined) {
        out[k] = Boolean(this._config.area_id?.trim());
      } else if (k === 'sparkline_hours' && this._config[k] === undefined) {
        out[k] = 12;
      } else if (this._config[k] !== undefined) {
        out[k] = this._config[k];
      }
    }
    return out;
  }

  private _handleSectionChanged(keys: Array<keyof MatteRoomCardConfig>, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as Record<string, any>;
    const next: MatteRoomCardConfig = { ...this._config };
    for (const k of keys) {
      const v = val[k];
      if (k === 'name') {
        const trimmed = typeof v === 'string' ? v : '';
        const hasArea = Boolean(
          (typeof val.area_id === 'string' ? val.area_id : next.area_id)?.trim(),
        );
        if (!trimmed.trim() && hasArea) {
          delete next.name;
        } else {
          next.name = trimmed;
        }
      } else if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) {
        delete next[k];
      } else {
        (next as Record<string, any>)[k] = v;
      }
    }
    this._emitConfig(next);
  }

  private _onSavedBadgeChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as {
      entity?: string;
      icon?: string;
      accent?: string;
      show_when_inactive?: boolean;
    };
    const entity = typeof val.entity === 'string' ? val.entity.trim() : '';
    const icon = typeof val.icon === 'string' ? val.icon.trim() : '';
    const accent = typeof val.accent === 'string' ? val.accent.trim() : '';
    const badges = this._getSavedBadges();
    if (!entity) {
      badges.splice(index, 1);
    } else {
      const keepInactive =
        val.show_when_inactive !== undefined
          ? val.show_when_inactive === true
          : badges[index]?.show_when_inactive === true;
      const updated: RoomBadgeConfig = { entity };
      if (icon) updated.icon = icon;
      if (accent) updated.accent = accent;
      if (keepInactive) updated.show_when_inactive = true;
      badges[index] = updated;
    }
    this._emitBadges(badges);
  }

  private _moveSavedBadge(index: number, delta: -1 | 1) {
    const badges = this._getSavedBadges();
    const target = index + delta;
    if (target < 0 || target >= badges.length) return;
    const next = [...badges];
    [next[index], next[target]] = [next[target], next[index]];
    this._emitBadges(next);
  }

  private _removeSavedBadge(index: number) {
    const badges = this._getSavedBadges();
    badges.splice(index, 1);
    this._emitBadges(badges);
  }

  private _onPendingBadgeChanged(index: number, ev: CustomEvent) {
    ev.stopPropagation();
    const val = (ev.detail?.value ?? {}) as {
      entity?: string;
      icon?: string;
      accent?: string;
      show_when_inactive?: boolean;
    };
    const entity = typeof val.entity === 'string' ? val.entity.trim() : '';
    const icon = typeof val.icon === 'string' ? val.icon.trim() : '';
    const accent = typeof val.accent === 'string' ? val.accent.trim() : '';
    const keepInactive = val.show_when_inactive === true;

    if (entity) {
      const pending = this._pendingRows.filter((_, i) => i !== index);
      this._pendingRows = pending;
      const badges = this._getSavedBadges();
      const nextBadge: RoomBadgeConfig = { entity };
      if (icon) nextBadge.icon = icon;
      if (accent) nextBadge.accent = accent;
      if (keepInactive) nextBadge.show_when_inactive = true;
      badges.push(nextBadge);
      this._emitBadges(badges);
    } else {
      this._pendingRows = this._pendingRows.map((row, i) =>
        i === index
          ? {
              entity: '',
              ...(icon ? { icon } : {}),
              ...(accent ? { accent } : {}),
              ...(keepInactive ? { show_when_inactive: true } : {}),
            }
          : row,
      );
    }
  }

  private _removePendingBadge(index: number) {
    this._pendingRows = this._pendingRows.filter((_, i) => i !== index);
  }

  private _addPendingBadge() {
    this._pendingRows = [...this._pendingRows, { entity: '' }];
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const savedBadges = this._getSavedBadges();
    const badgeCount = savedBadges.length;

    return html`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(TOP_KEYS)}
          .schema=${TOP_SCHEMA}
          .computeLabel=${computeEditorLabel}
          .computeHelper=${computeEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(TOP_KEYS, ev)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._badgesExpanded ? 'true' : 'false'}
            @click=${() => {
              this._badgesExpanded = !this._badgesExpanded;
            }}
          >
            <ha-icon icon="mdi:tag-multiple-outline"></ha-icon>
            <span class="accordion-title">
              Secondary Entities${badgeCount > 0 ? ` (${badgeCount})` : ''}
            </span>
            <ha-icon
              .icon=${this._badgesExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}
            ></ha-icon>
          </button>

          ${this._badgesExpanded
            ? html`
                <div class="badges-section">
                  <div class="section-hint">
                    Choose an entity, optional custom icon, accent color, and visibility override for each mini badge.
                  </div>

                  ${savedBadges.map(
                    (badge, i) => html`
                      <div class="badge-row">
                        <ha-form
                          class="badge-form"
                          .hass=${this.hass}
                          .data=${{
                            entity: badge.entity,
                            icon: badge.icon ?? '',
                            accent: badge.accent ?? '',
                            show_when_inactive: badge.show_when_inactive === true,
                          }}
                          .schema=${BADGE_ROW_SCHEMA}
                          .computeLabel=${computeEditorLabel}
                          .computeHelper=${computeEditorHelper}
                          @value-changed=${(ev: CustomEvent) => this._onSavedBadgeChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move badge up"
                            ?disabled=${i === 0}
                            @click=${() => this._moveSavedBadge(i, -1)}
                          >
                            <ha-icon icon="mdi:arrow-up"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move badge down"
                            ?disabled=${i === savedBadges.length - 1}
                            @click=${() => this._moveSavedBadge(i, 1)}
                          >
                            <ha-icon icon="mdi:arrow-down"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove badge"
                            @click=${() => this._removeSavedBadge(i)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  ${this._pendingRows.map(
                    (row, i) => html`
                      <div class="badge-row">
                        <ha-form
                          class="badge-form"
                          .hass=${this.hass}
                          .data=${{
                            entity: row.entity,
                            icon: row.icon ?? '',
                            accent: row.accent ?? '',
                            show_when_inactive: row.show_when_inactive === true,
                          }}
                          .schema=${BADGE_ROW_SCHEMA}
                          .computeLabel=${computeEditorLabel}
                          .computeHelper=${computeEditorHelper}
                          @value-changed=${(ev: CustomEvent) => this._onPendingBadgeChanged(i, ev)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending badge"
                            @click=${() => this._removePendingBadge(i)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `,
                  )}

                  <button type="button" class="add-btn" @click=${this._addPendingBadge}>
                    <ha-icon icon="mdi:plus"></ha-icon>
                    <span>Add Secondary Entity</span>
                  </button>
                </div>
              `
            : nothing}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(BOTTOM_KEYS)}
          .schema=${BOTTOM_SCHEMA}
          .computeLabel=${computeEditorLabel}
          .computeHelper=${computeEditorHelper}
          @value-changed=${(ev: CustomEvent) => this._handleSectionChanged(BOTTOM_KEYS, ev)}
        ></ha-form>
      </div>
    `;
  }
}

defineCustomElement('matte-room-card-editor', MatteRoomCardEditor);
defineCustomElement('matte-room-card', MatteRoomCard);