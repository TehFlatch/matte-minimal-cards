import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  accentTextColor,
  ACCENTS,
  activeIconStyle,
  fireMoreInfo,
  HomeAssistant,
  parseRgb,
} from '../types';
import { fireHaptic } from '../utils/actions';
import { defineCustomElement, isEntityUnavailable } from '../utils/entities';
import {
  expandableSection,
  gridRow,
  makeHelperComputer,
  makeLabelComputer,
} from '../utils/editor';

export interface MatteBatteryCardConfig {
  type: string;
  title?: string;
  entities?: string[];
  exclude_entities?: string[];
  auto_discover?: boolean;
  warning_threshold?: number;
  critical_threshold?: number;
  collapse_healthy?: boolean;
  max_items?: number;
}

interface BatteryItem {
  entityId: string;
  name: string;
  level: number | null;
  label: string;
  unavailable: boolean;
}

function getBatteryIcon(item: BatteryItem): string {
  if (item.unavailable) return 'mdi:alert-circle-outline';
  if (item.level === null) return 'mdi:battery-unknown';
  if (item.level <= 15) return 'mdi:battery-10';
  if (item.level <= 35) return 'mdi:battery-30';
  if (item.level <= 65) return 'mdi:battery-60';
  if (item.level <= 85) return 'mdi:battery-80';
  return 'mdi:battery';
}

/** Minimalist matte battery monitor card matching existing v1.0.0 tokens and row styling. */
export class MatteBatteryCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _expanded: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteBatteryCardConfig;
  declare private _expanded: boolean;

  constructor() {
    super();
    this._expanded = false;
  }

  static styles = [
    matteTokens,
    css`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
        font-variant-numeric: tabular-nums;
      }
      .right-badge {
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: var(--mm-radius-pill);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .bat-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bat-row {
        appearance: none;
        font-family: inherit;
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 12px;
        border-radius: var(--mm-radius-tile);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        cursor: pointer;
        text-align: left;
        transition:
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .bat-row:hover {
          border-color: color-mix(in srgb, var(--mm-text) 22%, var(--mm-border));
        }
      }
      .bat-row:active {
        transform: scale(0.985);
      }
      .bat-icon {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 15px;
      }
      .bat-info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .bat-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
      }
      .bat-track {
        height: 4px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        overflow: hidden;
      }
      .bat-fill {
        display: block;
        height: 100%;
        border-radius: inherit;
        transition: width var(--mm-dur) var(--mm-ease);
      }
      .bat-pct {
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        flex-shrink: 0;
      }
      .bat-toggle {
        appearance: none;
        font-family: inherit;
        width: 100%;
        min-height: 34px;
        border-radius: var(--mm-radius-pill);
        border: 1px solid var(--mm-border);
        background: transparent;
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition:
          color var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .bat-toggle:hover {
          color: var(--mm-text);
          border-color: var(--mm-muted);
        }
      }
      .empty {
        font-size: 12.5px;
        color: var(--mm-muted);
        text-align: center;
        padding: 10px 0;
      }
    `,
  ];

  setConfig(config: MatteBatteryCardConfig) {
    this._config = {
      title: 'Batteries',
      auto_discover: true,
      warning_threshold: 35,
      critical_threshold: 15,
      collapse_healthy: false,
      max_items: 20,
      ...config,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (changedProps.size > 1 || !changedProps.has('hass')) return true;
    const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
    if (!oldHass || !this.hass) return true;
    if (oldHass.states === this.hass.states) return false;
    return true;
  }

  getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return { columns: 6, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteBatteryCardConfig {
    return {
      type: 'custom:matte-battery-card',
      title: 'Batteries',
      auto_discover: true,
      warning_threshold: 35,
      critical_threshold: 15,
      collapse_healthy: false,
    };
  }

  static getConfigForm() {
    return {
      schema: [
        gridRow(
          { name: 'title', selector: { text: {} } },
          { name: 'auto_discover', selector: { boolean: {} } },
        ),
        gridRow(
          {
            name: 'warning_threshold',
            selector: { number: { min: 5, max: 80, step: 5, mode: 'box', unit_of_measurement: '%' } },
          },
          {
            name: 'critical_threshold',
            selector: { number: { min: 5, max: 50, step: 5, mode: 'box', unit_of_measurement: '%' } },
          },
        ),
        gridRow(
          { name: 'collapse_healthy', selector: { boolean: {} } },
          {
            name: 'max_items',
            selector: { number: { min: 1, max: 50, step: 1, mode: 'box' } },
          },
        ),
        expandableSection('Entity Filtering', 'mdi:filter-outline', [
          { name: 'entities', selector: { entity: { multiple: true, filter: { domain: 'sensor', device_class: 'battery' } } } },
          { name: 'exclude_entities', selector: { entity: { multiple: true, filter: { domain: 'sensor', device_class: 'battery' } } } },
        ]),
      ],
      computeLabel: makeLabelComputer({
        title: 'Card Title',
        auto_discover: 'Auto-Discover Batteries',
        warning_threshold: 'Warning Threshold',
        critical_threshold: 'Critical Threshold',
        collapse_healthy: 'Collapse Healthy Devices',
        max_items: 'Max Devices Shown',
        entities: 'Explicit Entities',
        exclude_entities: 'Exclude Entities',
      }),
      computeHelper: makeHelperComputer({
        auto_discover: 'Automatically lists sensor.* entities with device_class: battery.',
        entities: 'Optional list to override auto-discovery with specific sensors.',
        exclude_entities: 'Hide specific battery sensors from the list.',
      }),
    };
  }

  private _collectItems(): BatteryItem[] {
    if (!this.hass?.states) return [];
    const excluded = new Set(this._config.exclude_entities ?? []);
    const ids =
      this._config.entities && this._config.entities.length > 0
        ? this._config.entities.filter((id) => !excluded.has(id))
        : this._config.auto_discover !== false
          ? Object.keys(this.hass.states).filter((id) => {
              if (excluded.has(id) || !id.startsWith('sensor.')) return false;
              return this.hass.states[id]?.attributes?.device_class === 'battery';
            })
          : [];

    const items: BatteryItem[] = ids.map((id) => {
      const s = this.hass.states[id];
      const unavailable = isEntityUnavailable(s);
      const parsed = !unavailable ? Number(s!.state) : NaN;
      const level = Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : null;
      const name =
        (typeof s?.attributes?.friendly_name === 'string' && s.attributes.friendly_name.trim()) ||
        id.split('.')[1]?.replace(/_/g, ' ') ||
        id;
      return {
        entityId: id,
        name,
        level,
        label: level !== null ? `${Math.round(level)}%` : unavailable ? 'Offline' : String(s?.state ?? '—'),
        unavailable,
      };
    });

    items.sort((a, b) => {
      if (a.unavailable && !b.unavailable) return -1;
      if (!a.unavailable && b.unavailable) return 1;
      return (a.level ?? -1) - (b.level ?? -1);
    });

    return items.slice(0, this._config.max_items ?? 20);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const warn = this._config.warning_threshold ?? 35;
    const crit = this._config.critical_threshold ?? 15;
    const all = this._collectItems();
    const isLow = (item: BatteryItem) =>
      item.unavailable || (item.level !== null && item.level <= warn);
    const isCrit = (item: BatteryItem) =>
      item.unavailable || (item.level !== null && item.level <= crit);

    const lowCount = all.filter(isLow).length;
    const critCount = all.filter(isCrit).length;
    const healthyCount = all.length - lowCount;
    const visible =
      this._config.collapse_healthy && !this._expanded ? all.filter(isLow) : all;

    const headerKey: 'green' | 'amber' | 'red' =
      critCount > 0 ? 'amber' : lowCount > 0 ? 'amber' : 'green';
    const headerAccent = ACCENTS[headerKey];
    const badgeAccent = critCount > 0 ? ACCENTS.red : lowCount > 0 ? ACCENTS.amber : ACCENTS.green;

    return html`
      <div class="card">
        <div class="header">
          <div
            class="icon-circle"
            style=${activeIconStyle(
              parseRgb(headerAccent.hex, headerKey === 'green' ? [52, 211, 153] : [245, 158, 11]),
              headerAccent.hex,
            )}
          >
            <ha-icon icon="mdi:battery"></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${this._config.title || 'Batteries'}</div>
            <div class="sub">
              ${lowCount > 0 ? `${lowCount} below ${warn}% · ${all.length} total` : `${all.length} devices healthy`}
            </div>
          </div>
          <span
            class="right-badge"
            style=${`color:${accentTextColor(badgeAccent.hex)};border-color:${badgeAccent.border};background:${badgeAccent.bg};`}
          >
            ${lowCount > 0 ? `${lowCount} low` : 'All clear'}
          </span>
        </div>

        ${visible.length === 0
          ? html`<div class="empty">${all.length > 0 ? `All ${all.length} devices healthy` : 'No battery sensors found'}</div>`
          : html`
              <div class="bat-list">
                ${visible.map((item) => {
                  const key = isCrit(item) ? 'red' : isLow(item) ? 'amber' : 'green';
                  const a = ACCENTS[key];
                  return html`
                    <button
                      type="button"
                      class="bat-row"
                      @click=${() => {
                        fireHaptic(this, 'light');
                        fireMoreInfo(this, item.entityId);
                      }}
                    >
                      <span class="bat-icon" style=${`background:${a.bg};color:${a.hex};`}>
                        <ha-icon icon=${getBatteryIcon(item)}></ha-icon>
                      </span>
                      <span class="bat-info">
                        <span class="bat-name" title=${item.name}>${item.name}</span>
                        <span class="bat-track">
                          <span
                            class="bat-fill"
                            style=${`width:${item.level ?? 0}%;background:${a.hex};`}
                          ></span>
                        </span>
                      </span>
                      <span class="bat-pct" style=${`color:${accentTextColor(a.hex)};`}>
                        ${item.label}
                      </span>
                    </button>
                  `;
                })}
              </div>
            `}

        ${this._config.collapse_healthy && healthyCount > 0
          ? html`
              <button
                type="button"
                class="bat-toggle"
                aria-expanded=${this._expanded ? 'true' : 'false'}
                @click=${() => {
                  this._expanded = !this._expanded;
                }}
              >
                ${this._expanded ? 'Hide healthy devices' : `Show ${healthyCount} healthy ${healthyCount === 1 ? 'device' : 'devices'}`}
              </button>
            `
          : nothing}
      </div>
    `;
  }
}

defineCustomElement('matte-battery-card', MatteBatteryCard);
