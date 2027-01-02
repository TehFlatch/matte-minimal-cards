import { LitElement, html, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ACCENTS,
  accentTextColor,
  ActionConfig,
  fireMoreInfo,
  HassEntity,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  hasAction,
  toggleEntity,
} from '../utils/actions';
import { ServiceFeedbackController } from '../utils/feedback';
import {
  defineCustomElement,
  getLockAccentKey,
  getLockIcon,
  getOpeningIcon,
  HAZARD_BINARY_CLASSES,
  MOTION_BINARY_CLASSES,
  OPENING_BINARY_CLASSES,
  resolveEntityIcon,
} from '../utils/entities';
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
} from '../utils/editor';

export type CountDomainPreset =
  | 'light'
  | 'door'
  | 'window'
  | 'lock'
  | 'climate'
  | 'cover'
  | 'media_player'
  | 'person';

export interface CountPillConfig {
  name?: string;
  icon?: string;
  domain?: string;
  device_class?: string;
  entities?: string[];
  state?: string;
  color?: string;
  hide_when_zero?: boolean;
  tap_action?: ActionConfig;
}

export interface MattePillBarConfig {
  type: string;
  entities?: string[];
  active_only_entities?: string[];
  count_domains?: CountDomainPreset[];
  count_pills?: CountPillConfig[];
  exclude_entities?: string[];
  include_groups?: boolean;
  layout?: 'wrap' | 'scroll';
  align?: 'left' | 'center' | 'right';
  show_person_picture?: boolean;
  hide_when_empty?: boolean;
  empty_text?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface CountPillItem {
  key: string;
  icon: string;
  color: string;
  text: string;
  tooltip: string;
  count: number;
  highlighted: boolean;
  firstEntityId?: string;
  tapAction?: ActionConfig;
  matches: HassEntity[];
}

const CONTROLLABLE_DOMAINS = new Set([
  'light',
  'switch',
  'fan',
  'input_boolean',
  'lock',
  'cover',
  'climate',
  'water_heater',
  'media_player',
  'vacuum',
  'valve',
  'siren',
  'humidifier',
]);

const TURN_OFF_DOMAINS = new Set([
  'light',
  'switch',
  'fan',
  'input_boolean',
  'climate',
  'water_heater',
  'media_player',
  'siren',
  'humidifier',
]);

const ACTIVE_SENSOR_STATES = new Set([
  'on',
  'running',
  'active',
  'heating',
  'cooling',
  'open',
  'detected',
]);

export function formatPersonLocation(state: string): string {
  const s = state.trim();
  if (!s) return 'Unknown';
  const lower = s.toLowerCase();
  if (lower === 'home') return 'Home';
  if (lower === 'not_home') return 'Away';
  if (lower === 'unknown') return 'Unknown';
  const cleaned = s.replace(/_/g, ' ');
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function isEntityActive(e: HassEntity): boolean {
  const s = String(e.state ?? '').trim().toLowerCase();
  if (!s || s === 'unavailable' || s === 'unknown') return false;
  const domain = e.entity_id.split('.')[0];
  switch (domain) {
    case 'light':
    case 'switch':
    case 'fan':
    case 'input_boolean':
    case 'siren':
    case 'humidifier':
    case 'binary_sensor':
      return s === 'on';
    case 'valve':
      return s === 'open' || s === 'opening' || s === 'on';
    case 'lock':
      return s === 'unlocked' || s === 'unlocking' || s === 'jammed';
    case 'cover':
      return s === 'open' || s === 'opening';
    case 'climate':
    case 'water_heater':
      return s !== 'off';
    case 'media_player':
      return s === 'playing' || s === 'buffering';
    case 'vacuum':
      return s === 'cleaning' || s === 'returning' || s === 'error';
    case 'alarm_control_panel':
      return s !== 'disarmed';
    case 'person':
      return s === 'home';
    case 'timer':
      return s === 'active';
    case 'sensor': {
      if (ACTIVE_SENSOR_STATES.has(s)) return true;
      const n = Number(s);
      return !Number.isNaN(n) && n > 0;
    }
    default:
      return s === 'on' || s === 'active' || s === 'open' || s === 'running';
  }
}

export function resolveColorHex(color?: string, fallback = ACCENTS.blue.hex): string {
  if (color) {
    const key = color.trim().toLowerCase();
    if (key in ACCENTS) return ACCENTS[key].hex;
    return rgbToHex(parseRgb(color, parseRgb(fallback, [96, 165, 250])));
  }
  return fallback;
}

export function resolvePillAccent(e: HassEntity): string {
  const domain = e.entity_id.split('.')[0];
  const s = String(e.state ?? '').trim().toLowerCase();
  const dc = String(e.attributes?.device_class ?? '').toLowerCase();
  const hvacAction = String(e.attributes?.hvac_action ?? '').toLowerCase();

  // Lock: green locked, amber transitioning, red unlocked/jammed
  if (domain === 'lock') {
    return ACCENTS[getLockAccentKey(s)].hex;
  }
  if (domain === 'binary_sensor' && (HAZARD_BINARY_CLASSES.has(dc) || dc === 'battery')) {
    return ACCENTS.red.hex;
  }
  if (domain === 'alarm_control_panel' && s === 'triggered') {
    return ACCENTS.red.hex;
  }
  if (domain === 'vacuum' && s === 'error') {
    return ACCENTS.red.hex;
  }

  // Amber: lights, heating, openings, armed alarms
  if (domain === 'light') return ACCENTS.amber.hex;
  if (domain === 'climate' && (s === 'heat' || hvacAction === 'heating')) {
    return ACCENTS.amber.hex;
  }
  if (domain === 'binary_sensor' && OPENING_BINARY_CLASSES.has(dc)) {
    return ACCENTS.amber.hex;
  }
  if (domain === 'alarm_control_panel') return ACCENTS.amber.hex;

  // Cyan: water heaters, fans, covers, vacuums, motion/occupancy/running
  if (
    domain === 'water_heater' ||
    domain === 'fan' ||
    domain === 'cover' ||
    domain === 'vacuum'
  ) {
    return ACCENTS.cyan.hex;
  }
  if (domain === 'binary_sensor' && (MOTION_BINARY_CLASSES.has(dc) || dc === 'running')) {
    return ACCENTS.cyan.hex;
  }

  // Green: people home
  if (domain === 'person' && s === 'home') return ACCENTS.green.hex;

  // Blue: cooling, media, generic active fallback
  if (domain === 'climate' && (s === 'cool' || hvacAction === 'cooling')) {
    return ACCENTS.blue.hex;
  }
  if (domain === 'media_player') return ACCENTS.blue.hex;
  return ACCENTS.blue.hex;
}

export function highlightedPillStyle(hex: string): string {
  const rgb = parseRgb(hex, [96, 165, 250]);
  return `background:color-mix(in srgb, ${hex} 16%, var(--mm-bg));border-color:${rgba(rgb, 0.48)};box-shadow:0 0 12px ${rgba(rgb, 0.22)};`;
}

export function getBinarySensorIcon(dc: string, state?: string): string {
  const openingIcon = getOpeningIcon(dc, state ?? 'on');
  if (openingIcon) return openingIcon;
  switch (dc) {
    case 'moisture':
      return 'mdi:water-alert';
    case 'smoke':
      return 'mdi:smoke-detector-alert';
    case 'gas':
      return 'mdi:gas-cylinder';
    case 'safety':
    case 'tamper':
      return 'mdi:shield-alert';
    case 'problem':
      return 'mdi:alert-circle';
    case 'battery':
      return 'mdi:battery-alert';
    case 'motion':
      return 'mdi:motion-sensor';
    case 'occupancy':
    case 'presence':
      return 'mdi:home-account';
    case 'running':
      return 'mdi:play-circle-outline';
    default:
      return 'mdi:circle-medium';
  }
}

export function resolvePersonLocationIcon(
  hass: HomeAssistant | undefined,
  state: string,
): string {
  const raw = String(state ?? '').trim();
  const lower = raw.toLowerCase();
  const slug = lower.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

  if (!raw || lower === 'unknown' || lower === 'unavailable') {
    return 'mdi:map-marker-question-outline';
  }
  if (lower === 'home') {
    const homeIcon = hass?.states?.['zone.home']?.attributes?.icon;
    return typeof homeIcon === 'string' && homeIcon.trim() ? homeIcon.trim() : 'mdi:home';
  }
  if (lower === 'not_home') {
    return 'mdi:home-export-outline';
  }

  const states = hass?.states;
  if (states) {
    const directZone = slug ? states[`zone.${slug}`] : undefined;
    if (typeof directZone?.attributes?.icon === 'string' && directZone.attributes.icon.trim()) {
      return directZone.attributes.icon.trim();
    }
    for (const z of Object.values(states)) {
      if (!z?.entity_id?.startsWith('zone.')) continue;
      const zoneSlug = z.entity_id.slice(5).toLowerCase();
      const zoneName = String(z.attributes?.friendly_name || '').trim().toLowerCase();
      if (zoneName === lower || zoneSlug === lower || (slug && zoneSlug === slug)) {
        const zIcon = z.attributes?.icon;
        if (typeof zIcon === 'string' && zIcon.trim()) return zIcon.trim();
      }
    }
  }

  const areas = hass?.areas;
  if (areas) {
    const directArea = areas[raw] ?? (slug ? areas[slug] : undefined);
    if (typeof directArea?.icon === 'string' && directArea.icon.trim()) {
      return directArea.icon.trim();
    }
    for (const a of Object.values(areas)) {
      if (!a) continue;
      const areaId = String(a.area_id || '').toLowerCase();
      const areaName = String(a.name || '').trim().toLowerCase();
      if (areaName === lower || areaId === lower || (slug && areaId === slug)) {
        if (typeof a.icon === 'string' && a.icon.trim()) return a.icon.trim();
      }
    }
  }

  return 'mdi:map-marker';
}

interface CountPresetDef {
  label: string;
  singular: string;
  plural: string;
  icon: string;
  color: string;
  match: (e: HassEntity) => boolean;
}

const COUNT_DOMAIN_PRESETS: Record<CountDomainPreset, CountPresetDef> = {
  light: {
    label: 'Lights On',
    singular: 'Light',
    plural: 'Lights',
    icon: 'mdi:lightbulb-group',
    color: ACCENTS.amber.hex,
    match: (e) => e.entity_id.startsWith('light.') && e.state === 'on',
  },
  door: {
    label: 'Doors Open',
    singular: 'Door',
    plural: 'Doors',
    icon: 'mdi:door-open',
    color: ACCENTS.amber.hex,
    match: (e) =>
      e.entity_id.startsWith('binary_sensor.') &&
      ['door', 'garage_door', 'opening'].includes(
        String(e.attributes?.device_class || '').toLowerCase(),
      ) &&
      e.state === 'on',
  },
  window: {
    label: 'Windows Open',
    singular: 'Window',
    plural: 'Windows',
    icon: 'mdi:window-open-variant',
    color: ACCENTS.amber.hex,
    match: (e) =>
      e.entity_id.startsWith('binary_sensor.') &&
      String(e.attributes?.device_class || '').toLowerCase() === 'window' &&
      e.state === 'on',
  },
  lock: {
    label: 'Locks Unlocked',
    singular: 'Unlocked',
    plural: 'Unlocked',
    icon: 'mdi:lock-open-variant',
    color: ACCENTS.red.hex,
    match: (e) =>
      e.entity_id.startsWith('lock.') &&
      ['unlocked', 'jammed', 'unlocking'].includes(String(e.state).toLowerCase()),
  },
  climate: {
    label: 'Climate Active',
    singular: 'Climate',
    plural: 'Climate',
    icon: 'mdi:thermostat',
    color: ACCENTS.amber.hex,
    match: (e) => e.entity_id.startsWith('climate.') && isEntityActive(e),
  },
  cover: {
    label: 'Covers Open',
    singular: 'Open',
    plural: 'Open',
    icon: 'mdi:blinds-open',
    color: ACCENTS.cyan.hex,
    match: (e) => e.entity_id.startsWith('cover.') && isEntityActive(e),
  },
  media_player: {
    label: 'Media Playing',
    singular: 'Playing',
    plural: 'Playing',
    icon: 'mdi:play-circle-outline',
    color: ACCENTS.blue.hex,
    match: (e) => e.entity_id.startsWith('media_player.') && isEntityActive(e),
  },
  person: {
    label: 'People Home',
    singular: 'Home',
    plural: 'Home',
    icon: 'mdi:account-group',
    color: ACCENTS.green.hex,
    match: (e) =>
      e.entity_id.startsWith('person.') && String(e.state).toLowerCase() === 'home',
  },
};

export class MattePillBar extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _expandedCountKey: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MattePillBarConfig;
  declare private _expandedCountKey: string | null;
  private _gestures = new Map<string, ActionGestureController>();
  private _countMeta = new Map<
    string,
    { key: string; tapAction?: ActionConfig; entityId?: string; matchCount: number }
  >();
  private _feedback = new ServiceFeedbackController(this);
  private _expandedFoundInRender = false;

  constructor() {
    super();
    this._expandedCountKey = null;
  }

  updated() {
    if (this._expandedCountKey !== null && !this._expandedFoundInRender) {
      this._expandedCountKey = null;
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._gestures.forEach((g) => g.clear());
    this._gestures.clear();
    this._countMeta.clear();
    this._feedback.clear();
  }

  static styles = [
    matteTokens,
    css`
      :host {
        height: auto;
      }
      :host([hidden]) {
        display: none !important;
      }
      .row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 2px 0;
      }
      .row.scroll {
        flex-wrap: nowrap;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        padding: 4px 2px;
      }
      .row.scroll::-webkit-scrollbar {
        display: none;
      }
      .row.align-center {
        justify-content: center;
        justify-content: safe center;
      }
      .row.align-right {
        justify-content: flex-end;
        justify-content: safe flex-end;
      }
      .pill {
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
        flex-shrink: 0;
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
      .pill ha-icon {
        flex-shrink: 0;
        transition:
          color var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .pill-text {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pill-sub {
        color: var(--mm-muted);
        font-weight: 400;
      }
      .pill-chevron {
        --mdc-icon-size: 14px;
        opacity: 0.72;
        margin-right: -3px;
        transition: transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill-chevron.open {
        transform: rotate(180deg);
      }
      .pill.highlight {
        background: color-mix(in srgb, #60a5fa 16%, var(--mm-bg));
        border-color: rgba(96, 165, 250, 0.48);
        color: var(--mm-text);
        box-shadow: 0 0 12px rgba(96, 165, 250, 0.22);
      }
      .avatar-wrap {
        position: relative;
        width: 22px;
        height: 22px;
        flex-shrink: 0;
        margin-left: -4px;
      }
      .person-avatar {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        object-fit: cover;
        display: block;
        outline: 1px solid var(--mm-img-outline);
        outline-offset: -1px;
        box-sizing: border-box;
      }
      .avatar-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1.5px solid var(--mm-bg);
        box-sizing: border-box;
      }
      .drawer {
        margin-top: 8px;
        padding: 8px;
        border-radius: var(--mm-radius-tile);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        animation: mm-fade-in 0.16s var(--mm-ease);
      }
      .drawer-chip {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        max-width: 100%;
        padding: 0 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .drawer-chip:active {
        transform: scale(0.95);
      }
      .drawer-chip span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .drawer-chip.bulk {
        font-weight: 600;
      }
    `,
  ];

  setConfig(config: MattePillBarConfig) {
    this._config = {
      ...config,
      entities: config.entities ?? [],
      active_only_entities: config.active_only_entities ?? [],
      count_domains: config.count_domains ?? [],
      count_pills: config.count_pills ?? [],
      exclude_entities: config.exclude_entities ?? [],
      layout: config.layout === 'scroll' ? 'scroll' : 'wrap',
      align: config.align ?? 'left',
      show_person_picture: config.show_person_picture ?? false,
      hide_when_empty: config.hide_when_empty ?? true,
    };
    this._expandedCountKey = null;
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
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
        {
          name: 'count_domains',
          selector: {
            select: {
              multiple: true,
              mode: 'dropdown',
              options: (Object.keys(COUNT_DOMAIN_PRESETS) as CountDomainPreset[]).map(
                (key) => ({ value: key, label: COUNT_DOMAIN_PRESETS[key].label }),
              ),
            },
          },
        },
        expandableSection('Auto-Count Filtering', 'mdi:filter-outline', [
          { name: 'exclude_entities', selector: { entity: { multiple: true } } },
          { name: 'include_groups', selector: { boolean: {} } },
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          gridRow(
            {
              name: 'layout',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: [
                    { value: 'wrap', label: 'Wrap (Multiple Rows)' },
                    { value: 'scroll', label: 'Horizontal Scroll' },
                  ],
                },
              },
            },
            {
              name: 'align',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: [
                    { value: 'left', label: 'Left' },
                    { value: 'center', label: 'Center' },
                    { value: 'right', label: 'Right' },
                  ],
                },
              },
            },
          ),
          { name: 'show_person_picture', selector: { boolean: {} } },
          { name: 'hide_when_empty', selector: { boolean: {} } },
          { name: 'empty_text', selector: { text: {} } },
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entities: 'Always-Visible Pills',
        active_only_entities: 'Conditional Pills',
        count_domains: 'Auto-Count Pills',
        exclude_entities: 'Exclude from Auto-Count',
        include_groups: 'Include Group Entities',
        layout: 'Pill Layout',
        align: 'Alignment',
        show_person_picture: 'Show Person Avatars',
        hide_when_empty: 'Hide Bar When Empty',
        empty_text: 'Empty-State Text',
      }),
      computeHelper: makeHelperComputer({
        entities: 'Sensors, people, locks, and scenes shown at all times.',
        active_only_entities: 'Shown only while active (domain-aware: on, open, unlocked, home, etc.).',
        count_domains: 'Scans Home Assistant automatically and hides pills when the count is 0.',
        include_groups: 'Off by default to prevent double-counting group entities.',
        show_person_picture: 'Uses entity_picture with a status dot; falls back to the zone/area icon.',
        hide_when_empty: 'Collapses the card to zero height when no pills are visible.',
        empty_text: 'Shown when Hide Bar When Empty is turned off.',
      }),
    };
  }

  private _resolvePersonLocationIcon(state: string): string {
    return resolvePersonLocationIcon(this.hass, state);
  }

  private _describe(e: HassEntity): { icon: string; color: string; text: string; sub?: string } {
    const domain = e.entity_id.split('.')[0];
    const dc = String(e.attributes.device_class || '').toLowerCase();
    const name = e.attributes.friendly_name || e.entity_id;
    const active = isEntityActive(e);

    if (domain === 'person') {
      return {
        icon: this._resolvePersonLocationIcon(e.state),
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
        text: locked ? 'Locked' : 'Unlocked',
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
      if (dc === 'temperature') {
        return {
          icon: 'mdi:thermometer',
          color: ACCENTS.amber.hex,
          text: `${Number.isNaN(num) ? e.state : num.toFixed(1)}${unit}`,
        };
      }
      if (dc === 'humidity') {
        return {
          icon: 'mdi:water',
          color: ACCENTS.blue.hex,
          text: `${Number.isNaN(num) ? e.state : Math.round(num)}${unit}`,
        };
      }
      if (dc === 'carbon_dioxide' || e.entity_id.includes('co2')) {
        if (Number.isNaN(num)) {
          return {
            icon: 'mdi:molecule-co2',
            color: 'var(--mm-icon-color)',
            text: `CO₂ ${e.state}`,
          };
        }
        const col = num < 800 ? ACCENTS.green.hex : num < 1200 ? ACCENTS.amber.hex : ACCENTS.red.hex;
        return { icon: 'mdi:molecule-co2', color: col, text: `CO₂ ${Math.round(num)} ppm` };
      }
      if (
        dc === 'volatile_organic_compounds' ||
        dc === 'volatile_organic_compounds_parts' ||
        e.entity_id.includes('tvoc')
      ) {
        if (Number.isNaN(num)) {
          return {
            icon: 'mdi:weather-windy',
            color: 'var(--mm-icon-color)',
            text: `TVOC ${e.state}`,
          };
        }
        return { icon: 'mdi:weather-windy', color: '#2DD4BF', text: `TVOC ${Math.round(num)}` };
      }
      return {
        icon: e.attributes.icon || 'mdi:gauge',
        color: 'var(--mm-icon-color)',
        text: `${e.state} ${unit}`.trim(),
      };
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

  private _getAllScannableEntities(): HassEntity[] {
    const excluded = new Set(this._config.exclude_entities ?? []);
    const includeGroups = this._config.include_groups === true;
    return Object.values(this.hass.states).filter((e) => {
      if (!e || excluded.has(e.entity_id)) return false;
      if (!includeGroups && Array.isArray(e.attributes?.entity_id)) return false;
      return true;
    });
  }

  private _collectCountPills(): CountPillItem[] {
    const items: CountPillItem[] = [];
    const scannable = this._getAllScannableEntities();

    for (const presetKey of this._config.count_domains ?? []) {
      const preset = COUNT_DOMAIN_PRESETS[presetKey];
      if (!preset) continue;
      const matches = scannable.filter((e) => preset.match(e));
      if (matches.length === 0) continue;

      const count = matches.length;
      const text = `${count} ${count === 1 ? preset.singular : preset.plural}`;
      const names = matches.map((m) => m.attributes.friendly_name || m.entity_id).join(', ');
      let color = preset.color;
      if (
        presetKey === 'climate' &&
        matches.every(
          (m) =>
            String(m.state).toLowerCase() === 'cool' ||
            String(m.attributes?.hvac_action || '').toLowerCase() === 'cooling',
        )
      ) {
        color = ACCENTS.blue.hex;
      }

      items.push({
        key: `preset:${presetKey}`,
        icon: preset.icon,
        color,
        text,
        tooltip: `${text}: ${names}`,
        count,
        highlighted: true,
        firstEntityId: matches[0]?.entity_id,
        matches,
      });
    }

    (this._config.count_pills ?? []).forEach((cfg, idx) => {
      let pool: HassEntity[];
      if (cfg.entities && cfg.entities.length > 0) {
        pool = cfg.entities
          .map((id) => this.hass.states[id])
          .filter((e): e is HassEntity => Boolean(e));
      } else {
        const domainFilter = cfg.domain?.trim().toLowerCase();
        const dcFilter = cfg.device_class?.trim().toLowerCase();
        pool = scannable.filter((e) => {
          if (domainFilter && e.entity_id.split('.')[0] !== domainFilter) return false;
          if (dcFilter && String(e.attributes?.device_class || '').toLowerCase() !== dcFilter) {
            return false;
          }
          return true;
        });
      }

      const targetState = cfg.state !== undefined ? String(cfg.state).trim().toLowerCase() : undefined;
      const matches = pool.filter((e) =>
        targetState !== undefined
          ? String(e.state ?? '').trim().toLowerCase() === targetState
          : isEntityActive(e),
      );

      if (matches.length === 0 && cfg.hide_when_zero !== false) return;

      const count = matches.length;
      const text = cfg.name ? `${count} ${cfg.name}` : `${count} Active`;
      const names = matches.map((m) => m.attributes.friendly_name || m.entity_id).join(', ');
      const fallbackColor = matches.length > 0 ? resolvePillAccent(matches[0]) : ACCENTS.blue.hex;

      items.push({
        key: `custom:${idx}`,
        icon: cfg.icon || 'mdi:counter',
        color: resolveColorHex(cfg.color, fallbackColor),
        text,
        tooltip: matches.length > 0 ? `${text}: ${names}` : text,
        count,
        highlighted: count > 0,
        firstEntityId: matches[0]?.entity_id,
        tapAction: cfg.tap_action,
        matches,
      });
    });

    return items;
  }

  private _getGesture(entityId: string): ActionGestureController {
    let g = this._gestures.get(entityId);
    if (!g) {
      g = new ActionGestureController({
        onTap: () => {
          if (!this.hass || !this._config) return;
          if (hasAction(this._config.tap_action)) {
            executeAction(
              this,
              this.hass,
              this._config.tap_action,
              entityId,
              'light',
              this._feedback.actionCallbacks,
            );
          } else if (this.hass.states[entityId]?.state === 'unavailable') {
            executeAction(this, this.hass, { action: 'more-info' }, entityId, 'light');
          }
        },
        onHold: () => {
          if (!this.hass || !this._config || !hasAction(this._config.hold_action)) return;
          executeAction(
            this,
            this.hass,
            this._config.hold_action,
            entityId,
            'light',
            this._feedback.actionCallbacks,
          );
        },
        onDoubleTap: () => {
          if (!this.hass || !this._config || !hasAction(this._config.double_tap_action)) return;
          executeAction(
            this,
            this.hass,
            this._config.double_tap_action,
            entityId,
            'light',
            this._feedback.actionCallbacks,
          );
        },
        hasTap: () =>
          hasAction(this._config?.tap_action) ||
          this.hass?.states[entityId]?.state === 'unavailable',
        hasHold: () => hasAction(this._config?.hold_action),
        hasDoubleTap: () => hasAction(this._config?.double_tap_action),
      });
      this._gestures.set(entityId, g);
    }
    return g;
  }

  private _getCountGesture(item: CountPillItem): ActionGestureController {
    const mapKey = `count:${item.key}`;
    this._countMeta.set(mapKey, {
      key: item.key,
      tapAction: item.tapAction,
      entityId: item.firstEntityId,
      matchCount: item.matches.length,
    });
    let g = this._gestures.get(mapKey);
    if (!g) {
      g = new ActionGestureController({
        onTap: () => {
          if (!this.hass || !this._config) return;
          const meta = this._countMeta.get(mapKey);
          const tap = meta?.tapAction ?? this._config.tap_action;
          if (hasAction(tap)) {
            executeAction(
              this,
              this.hass,
              tap,
              meta?.entityId,
              'light',
              this._feedback.actionCallbacks,
            );
          } else if (tap?.action !== 'none' && meta && meta.matchCount > 0) {
            fireHaptic(this, 'selection');
            this._expandedCountKey =
              this._expandedCountKey === meta.key ? null : meta.key;
          }
        },
        onHold: () => {
          if (!this.hass || !this._config || !hasAction(this._config.hold_action)) return;
          const meta = this._countMeta.get(mapKey);
          executeAction(
            this,
            this.hass,
            this._config.hold_action,
            meta?.entityId,
            'light',
            this._feedback.actionCallbacks,
          );
        },
        onDoubleTap: () => {
          if (!this.hass || !this._config || !hasAction(this._config.double_tap_action)) return;
          const meta = this._countMeta.get(mapKey);
          executeAction(
            this,
            this.hass,
            this._config.double_tap_action,
            meta?.entityId,
            'light',
            this._feedback.actionCallbacks,
          );
        },
        hasTap: () => {
          const meta = this._countMeta.get(mapKey);
          const tap = meta?.tapAction ?? this._config?.tap_action;
          return (
            hasAction(tap) ||
            Boolean(tap?.action !== 'none' && meta && meta.matchCount > 0)
          );
        },
        hasHold: () => hasAction(this._config?.hold_action),
        hasDoubleTap: () => hasAction(this._config?.double_tap_action),
      });
      this._gestures.set(mapKey, g);
    }
    return g;
  }

  private _handleDrawerEntityTap(e: HassEntity) {
    const domain = e.entity_id.split('.')[0];
    if (CONTROLLABLE_DOMAINS.has(domain)) {
      fireHaptic(this, 'light');
      this._feedback.run(() => toggleEntity(this.hass, e.entity_id));
    } else {
      fireHaptic(this, 'light');
      fireMoreInfo(this, e.entity_id);
    }
  }

  private _getBulkAction(matches: HassEntity[]): {
    label: string;
    icon: string;
    run: () => void;
  } | null {
    const controllable = matches.filter((e) =>
      CONTROLLABLE_DOMAINS.has(e.entity_id.split('.')[0]),
    );
    if (controllable.length < 2) return null;

    const domains = new Set(controllable.map((e) => e.entity_id.split('.')[0]));

    if (domains.size === 1) {
      const only = [...domains][0];
      if (only === 'lock') {
        const actionable = controllable.filter((e) => e.state !== 'locked');
        if (actionable.length < 2) return null;
        const ids = actionable.map((e) => e.entity_id);
        return {
          label: 'Lock all',
          icon: 'mdi:lock',
          run: () =>
            this._feedback.callService(this.hass, 'lock', 'lock', {}, undefined, {
              entity_id: ids,
            }),
        };
      }
      if (only === 'cover') {
        const actionable = controllable.filter((e) => e.state !== 'closed');
        if (actionable.length < 2) return null;
        const ids = actionable.map((e) => e.entity_id);
        return {
          label: 'Close all',
          icon: 'mdi:blinds',
          run: () =>
            this._feedback.callService(this.hass, 'cover', 'close_cover', {}, undefined, {
              entity_id: ids,
            }),
        };
      }
      if (only === 'valve') {
        const actionable = controllable.filter((e) => e.state !== 'closed');
        if (actionable.length < 2) return null;
        const ids = actionable.map((e) => e.entity_id);
        return {
          label: 'Close all',
          icon: 'mdi:valve-closed',
          run: () =>
            this._feedback.callService(this.hass, 'valve', 'close_valve', {}, undefined, {
              entity_id: ids,
            }),
        };
      }
      if (only === 'vacuum') {
        const actionable = controllable.filter((e) => e.state !== 'docked');
        if (actionable.length < 2) return null;
        const ids = actionable.map((e) => e.entity_id);
        return {
          label: 'Dock all',
          icon: 'mdi:home',
          run: () =>
            this._feedback.callService(this.hass, 'vacuum', 'return_to_base', {}, undefined, {
              entity_id: ids,
            }),
        };
      }
      if (TURN_OFF_DOMAINS.has(only)) {
        const actionable = controllable.filter((e) => e.state !== 'off' && e.state !== 'idle' && e.state !== 'standby');
        if (actionable.length < 2) return null;
        const ids = actionable.map((e) => e.entity_id);
        return {
          label: 'Turn all off',
          icon: only === 'light' ? 'mdi:lightbulb-off-outline' : 'mdi:power',
          run: () =>
            this._feedback.callService(this.hass, only, 'turn_off', {}, undefined, {
              entity_id: ids,
            }),
        };
      }
    }

    const turnOffable = controllable.filter(
      (e) =>
        TURN_OFF_DOMAINS.has(e.entity_id.split('.')[0]) &&
        e.state !== 'off' &&
        e.state !== 'idle' &&
        e.state !== 'standby',
    );
    if (turnOffable.length >= 2) {
      const offIds = turnOffable.map((e) => e.entity_id);
      return {
        label: 'Turn all off',
        icon: 'mdi:power',
        run: () =>
          this._feedback.callService(this.hass, 'homeassistant', 'turn_off', {}, undefined, {
            entity_id: offIds,
          }),
      };
    }

    return null;
  }

  private _renderCountDrawer(item: CountPillItem) {
    const bulk = this._getBulkAction(item.matches);
    const rgb = parseRgb(item.color, [96, 165, 250]);
    const bulkStyle = `background:${rgba(rgb, 0.16)};border-color:${rgba(rgb, 0.45)};color:${accentTextColor(item.color)};`;

    return html`
      <div class="drawer" role="region" aria-label=${`${item.text} entities`}>
        ${item.matches.map((e) => {
          const d = this._describe(e);
          const domain = e.entity_id.split('.')[0];
          const isCtrl = CONTROLLABLE_DOMAINS.has(domain);
          const friendly = e.attributes.friendly_name || e.entity_id;
          return html`
            <button
              type="button"
              class="drawer-chip"
              title=${isCtrl ? `Toggle ${friendly} (right-click for details)` : `View ${friendly}`}
              @click=${() => this._handleDrawerEntityTap(e)}
              @contextmenu=${(ev: Event) => {
                ev.preventDefault();
                fireHaptic(this, 'light');
                fireMoreInfo(this, e.entity_id);
              }}
            >
              <ha-icon
                .icon=${d.icon}
                style="color:${accentTextColor(resolvePillAccent(e))};"
              ></ha-icon>
              <span>${friendly}</span>
            </button>
          `;
        })}
        ${bulk
          ? html`
              <button
                type="button"
                class="drawer-chip bulk"
                style=${bulkStyle}
                @click=${() => {
                  fireHaptic(this, 'medium');
                  bulk.run();
                }}
              >
                <ha-icon .icon=${bulk.icon}></ha-icon>
                <span>${bulk.label}</span>
              </button>
            `
          : nothing}
      </div>
    `;
  }

  private _renderPersonLeading(e: HassEntity, icon: string, iconColor: string) {
    const pic =
      this._config.show_person_picture &&
      e.entity_id.startsWith('person.') &&
      typeof e.attributes.entity_picture === 'string' &&
      e.attributes.entity_picture.trim()
        ? e.attributes.entity_picture.trim()
        : null;
    if (!pic) {
      return html`<ha-icon .icon=${icon} style="color:${iconColor};"></ha-icon>`;
    }
    const lower = String(e.state ?? '').trim().toLowerCase();
    const dotColor =
      lower === 'home'
        ? ACCENTS.green.hex
        : lower === 'not_home' || lower === 'unknown' || lower === 'unavailable' || !lower
          ? 'var(--mm-subtle)'
          : ACCENTS.blue.hex;
    const alt = e.attributes.friendly_name || e.entity_id;
    return html`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${pic} alt=${alt} />
        <span class="avatar-dot" style="background:${dotColor};"></span>
      </span>
    `;
  }

  private _renderPill(
    e: HassEntity,
    cls: string,
    icon: string,
    iconColor: string,
    text: string,
    sub?: string,
    pillStyle?: string,
  ) {
    const g = this._getGesture(e.entity_id);
    const isUnavailable = e.state === 'unavailable';
    const interactive =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;
    const friendly = e.attributes.friendly_name || e.entity_id;
    const label = sub
      ? `${friendly}: ${sub}`
      : text === friendly
        ? friendly
        : `${friendly}: ${text}`;
    return html`
      <div
        class="${cls} ${interactive ? 'interactive' : ''}"
        style=${pillStyle ?? nothing}
        role=${interactive ? 'button' : nothing}
        tabindex=${interactive ? '0' : nothing}
        aria-label=${label}
        title=${label}
        @pointerdown=${g.onPointerDown}
        @pointermove=${g.onPointerMove}
        @pointercancel=${g.onPointerCancel}
        @pointerup=${g.onPointerUp}
        @click=${g.onClick}
        @contextmenu=${g.onContextMenu}
        @keydown=${g.onKeyDown}
      >
        ${this._renderPersonLeading(e, icon, iconColor)}
        <span class="pill-text">${text}${sub ? html`<span class="pill-sub"> · ${sub}</span>` : nothing}</span>
      </div>
    `;
  }

  private _renderCountPill(item: CountPillItem) {
    const g = this._getCountGesture(item);
    const effectiveTap = item.tapAction ?? this._config.tap_action;
    const canExpand =
      effectiveTap?.action !== 'none' &&
      !hasAction(effectiveTap) &&
      item.matches.length > 0;
    const isExpanded = canExpand && this._expandedCountKey === item.key;
    const interactive =
      hasAction(effectiveTap) ||
      canExpand ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);
    const pillStyle = item.highlighted ? highlightedPillStyle(item.color) : nothing;
    const iconColor = item.highlighted ? accentTextColor(item.color) : 'var(--mm-icon-color)';

    return html`
      <div
        class="pill ${item.highlighted ? 'highlight' : ''} ${interactive ? 'interactive' : ''}"
        style=${pillStyle}
        role=${interactive ? 'button' : nothing}
        tabindex=${interactive ? '0' : nothing}
        aria-expanded=${canExpand ? (isExpanded ? 'true' : 'false') : nothing}
        aria-label=${item.tooltip}
        title=${item.tooltip}
        @pointerdown=${g.onPointerDown}
        @pointermove=${g.onPointerMove}
        @pointercancel=${g.onPointerCancel}
        @pointerup=${g.onPointerUp}
        @click=${g.onClick}
        @contextmenu=${g.onContextMenu}
        @keydown=${g.onKeyDown}
      >
        <ha-icon .icon=${item.icon} style="color:${iconColor};"></ha-icon>
        <span class="pill-text">${item.text}</span>
        ${canExpand
          ? html`<ha-icon
              class="pill-chevron ${isExpanded ? 'open' : ''}"
              icon="mdi:chevron-down"
            ></ha-icon>`
          : nothing}
      </div>
    `;
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const regular = (this._config.entities || [])
      .map((id) => this.hass.states[id])
      .filter((e): e is HassEntity => Boolean(e));

    const countPills = this._collectCountPills();

    const activeOnly = (this._config.active_only_entities || [])
      .map((id) => this.hass.states[id])
      .filter((e): e is HassEntity => Boolean(e && isEntityActive(e)));

    const totalPills = regular.length + countPills.length + activeOnly.length;

    const rowClasses = [
      'row',
      this._config.layout === 'scroll' ? 'scroll' : '',
      this._config.align === 'center'
        ? 'align-center'
        : this._config.align === 'right'
          ? 'align-right'
          : '',
      this._feedback.stateClass,
    ]
      .filter(Boolean)
      .join(' ');

    this._expandedFoundInRender = false;
    if (totalPills === 0) {
      if (this._config.hide_when_empty !== false) {
        this.toggleAttribute('hidden', true);
        return html``;
      }
      this.toggleAttribute('hidden', false);
      const emptyLabel = this._config.empty_text || 'All clear';
      return html`
        <div class=${rowClasses}>
          <div class="pill" aria-label=${emptyLabel} title=${emptyLabel}>
            <ha-icon icon="mdi:check-circle-outline" style="color:${ACCENTS.green.hex};"></ha-icon>
            <span class="pill-text">${emptyLabel}</span>
          </div>
        </div>
      `;
    }

    this.toggleAttribute('hidden', false);

    const expandedItem = this._expandedCountKey
      ? countPills.find((item) => {
          const effectiveTap = item.tapAction ?? this._config.tap_action;
          return (
            item.key === this._expandedCountKey &&
            effectiveTap?.action !== 'none' &&
            !hasAction(effectiveTap) &&
            item.matches.length > 0
          );
        })
      : undefined;
    this._expandedFoundInRender = Boolean(expandedItem);

    return html`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${rowClasses}>
          ${regular.map((e) => {
            const isUnavailable = e.state === 'unavailable';
            const d: { icon: string; color: string; text: string; sub?: string } = isUnavailable
              ? {
                  icon: e.attributes.icon || 'mdi:alert-circle-outline',
                  color: 'var(--mm-subtle)',
                  text: e.attributes.friendly_name || e.entity_id,
                }
              : this._describe(e);
            return this._renderPill(
              e,
              `pill ${isUnavailable ? 'unavailable' : ''}`,
              d.icon,
              d.color,
              d.text,
              d.sub,
            );
          })}
          ${countPills.map((item) => this._renderCountPill(item))}
          ${activeOnly.map((e) => {
            const d = this._describe(e);
            const accent = resolvePillAccent(e);
            return this._renderPill(
              e,
              'pill highlight',
              d.icon,
              accentTextColor(accent),
              d.text,
              d.sub,
              highlightedPillStyle(accent),
            );
          })}
        </div>
        ${expandedItem ? this._renderCountDrawer(expandedItem) : nothing}
      </div>
    `;
  }
}

defineCustomElement('matte-pill-bar', MattePillBar);
