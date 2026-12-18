import { LitElement, html, css, PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import {
  ACCENTS,
  fireMoreInfo,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
} from '../types';

export interface MatteLightCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  dimmable?: boolean;
  color_support?: boolean;
  accent?: string;
}

interface ColorPreset {
  label: string;
  rgb: [number, number, number];
}

const COLOR_PRESETS: ColorPreset[] = [
  { label: 'Warm', rgb: [255, 196, 120] },
  { label: 'Amber', rgb: [245, 158, 11] },
  { label: 'Coral', rgb: [248, 113, 113] },
  { label: 'Rose', rgb: [244, 114, 182] },
  { label: 'Violet', rgb: [167, 139, 250] },
  { label: 'Blue', rgb: [96, 165, 250] },
  { label: 'Cyan', rgb: [56, 189, 248] },
  { label: 'Mint', rgb: [52, 211, 153] },
];

const FALLBACK_AMBER_RGB: [number, number, number] = [245, 158, 11];

function isSameRgb(a: [number, number, number], b: [number, number, number]): boolean {
  return Math.abs(a[0] - b[0]) <= 10 && Math.abs(a[1] - b[1]) <= 10 && Math.abs(a[2] - b[2]) <= 10;
}

/** Dedicated minimalist matte card for Home Assistant `light` entities. */
export class MatteLightCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftPct: { state: true },
    _draftRgb: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteLightCardConfig;
  declare private _draftPct: number | null;
  declare private _draftRgb: [number, number, number] | null;

  private _isDragging = false;
  private _lastEntityRef: unknown = null;
  private _clearDraftTimer: number | null = null;

  constructor() {
    super();
    this._draftPct = null;
    this._draftRgb = null;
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
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.compact {
        min-height: 56px;
        padding: 7px 16px;
        justify-content: center;
        gap: 0;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        user-select: none;
        outline: none;
      }
      .header:active .icon-circle {
        transform: scale(0.93);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .card.compact .title {
        font-size: 14px;
        line-height: 1.2;
      }
      .card.compact .sub {
        font-size: 12px;
        line-height: 1.2;
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 22px;
      }
      .bubble {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        pointer-events: none;
        transition:
          left var(--mm-dur) var(--mm-ease),
          color var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur) var(--mm-ease),
          text-shadow var(--mm-dur-glow) ease;
      }
      .bubble.hidden {
        opacity: 0;
        transform: translateX(-50%) translateY(4px) scale(0.85);
      }
      .slider-track-wrap {
        position: relative;
        height: 20px;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .bubble,
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .color-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding-top: 2px;
      }
      .swatches {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .swatch {
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--mm-border);
        cursor: pointer;
        flex-shrink: 0;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease);
      }
      .swatch:hover {
        transform: scale(1.1);
      }
      .swatch:active {
        transform: scale(0.92);
      }
      .color-picker-wrap {
        position: relative;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        flex-shrink: 0;
        overflow: hidden;
        cursor: pointer;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease);
      }
      .color-picker-wrap:hover {
        transform: scale(1.08);
        color: var(--mm-text);
      }
      .color-picker-wrap input[type='color'] {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        padding: 0;
        border: none;
        cursor: pointer;
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (
      !this._isDragging &&
      this._draftPct !== null &&
      changedProps.has('hass') &&
      this._config?.entity &&
      this.hass?.states[this._config.entity] !== this._lastEntityRef
    ) {
      this._draftPct = null;
    }
  }

  setConfig(config: MatteLightCardConfig) {
    if (!config.entity) throw new Error('Light entity is required');
    this._config = {
      ...config,
      dimmable: config.dimmable ?? true,
      color_support: config.color_support ?? false,
      accent: config.accent || 'amber',
    };
  }

  getGridOptions() {
    const compact = this._config?.dimmable === false && !this._config?.color_support;
    return compact
      ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 }
      : { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteLightCardConfig {
    return {
      type: 'custom:matte-light-card',
      entity: 'light.living_room',
      name: 'Living Room Light',
      icon: 'mdi:lightbulb',
      dimmable: true,
      color_support: false,
      accent: 'amber',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'light' } },
        },
        { name: 'name', selector: { text: {} } },
        { name: 'icon', selector: { icon: {} } },
        { name: 'dimmable', selector: { boolean: {} } },
        { name: 'color_support', selector: { boolean: {} } },
        {
          name: 'accent',
          selector: {
            select: {
              options: ['amber', 'blue', 'cyan', 'green', 'red'],
              mode: 'dropdown',
            },
          },
        },
      ],
      computeLabel: (s: { name: string }) => {
        const map: Record<string, string> = {
          entity: 'Light Entity',
          name: 'Name',
          icon: 'Icon',
          dimmable: 'Dimmable (Brightness Slider)',
          color_support: 'Color Support (Swatches & Picker)',
          accent: 'Accent Color',
        };
        return map[s.name] ?? s.name;
      },
    };
  }

  private _handleToggle() {
    const entity = this.hass?.states[this._config.entity];
    if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') {
      fireMoreInfo(this, this._config.entity);
      return;
    }
    this.hass.callService('light', 'toggle', {
      entity_id: this._config.entity,
    });
  }

  private _handleHeaderKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this._handleToggle();
    }
  }

  private _handleContext(e: Event) {
    e.preventDefault();
    fireMoreInfo(this, this._config.entity);
  }

  private _onBrightnessInput(e: Event) {
    this._isDragging = true;
    this._draftPct = Number((e.target as HTMLInputElement).value);
  }

  private _onBrightnessChange(e: Event) {
    const pct = Math.min(100, Math.max(0, Math.round(Number((e.target as HTMLInputElement).value))));
    this._isDragging = false;
    this._draftPct = pct;
    this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;

    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
    }
    this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null;
      this._clearDraftTimer = null;
    }, 1500);

    this.hass.callService('light', 'turn_on', {
      entity_id: this._config.entity,
      brightness_pct: pct,
    });
  }

  private _setRgbColor(rgb: [number, number, number]) {
    this._draftRgb = null;
    this.hass.callService('light', 'turn_on', {
      entity_id: this._config.entity,
      rgb_color: rgb,
    });
  }

  private _onColorInput(e: Event, fallback: [number, number, number]) {
    const hex = (e.target as HTMLInputElement).value;
    this._draftRgb = parseRgb(hex, fallback);
  }

  private _onColorChange(e: Event, fallback: [number, number, number]) {
    const hex = (e.target as HTMLInputElement).value;
    const rgb = parseRgb(hex, fallback);
    this._setRgbColor(rgb);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return html``;

    const isOn = entity.state === 'on';
    const isUnavailable = entity.state === 'unavailable' || entity.state === 'unknown';
    const dimmable = this._config.dimmable !== false;
    const colorSupport = Boolean(this._config.color_support);

    const accentObj = ACCENTS[this._config.accent || 'amber'] || ACCENTS.amber;
    const accentRgb = parseRgb(accentObj.hex, FALLBACK_AMBER_RGB);

    const rawRgb = entity.attributes.rgb_color;
    const hasLiveRgb =
      isOn &&
      Array.isArray(rawRgb) &&
      rawRgb.length >= 3 &&
      !rawRgb.slice(0, 3).some((v) => Number.isNaN(Number(v)));
    const liveRgb = hasLiveRgb
      ? parseRgb(rawRgb as [number, number, number], accentRgb)
      : null;

    const activeRgb = this._draftRgb ?? liveRgb ?? accentRgb;
    const activeHex = rgbToHex(activeRgb);

    const rawBrightness = entity.attributes.brightness;
    const hasBrightness =
      rawBrightness !== null &&
      rawBrightness !== undefined &&
      rawBrightness !== '' &&
      !Number.isNaN(Number(rawBrightness));
    const entityPct = hasBrightness
      ? Math.min(100, Math.max(0, Math.round((Number(rawBrightness) / 255) * 100)))
      : isOn
        ? 100
        : 0;
    const pct = Math.min(100, Math.max(0, this._draftPct ?? entityPct));

    const showSliderFill = isOn || this._draftPct !== null;
    const showCardGlow = isOn || this._draftRgb !== null;

    const cardStyle = showCardGlow
      ? `border-color:${rgba(activeRgb, 0.42)};background:color-mix(in srgb, ${activeHex} 6%, var(--mm-bg));box-shadow:0 0 18px ${rgba(activeRgb, 0.18)};`
      : '';
    const iconStyle = showCardGlow
      ? `background:${rgba(activeRgb, 0.18)};color:${activeHex};box-shadow:0 0 14px ${rgba(activeRgb, 0.34)};`
      : '';
    const fillStyle = showSliderFill
      ? `width:${pct}%;opacity:1;background:linear-gradient(to right, ${rgba(activeRgb, 0.65)} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(activeRgb, 0.55)}, 0 0 24px ${rgba(activeRgb, 0.28)};`
      : 'width:0%;opacity:0;box-shadow:none;';

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const icon =
      this._config.icon || entity.attributes.icon || 'mdi:lightbulb';
    const stateLabel = isUnavailable
      ? entity.state
      : isOn
        ? dimmable && hasBrightness
          ? `On · ${pct}%`
          : 'On'
        : 'Off';

    const compact = !dimmable && !colorSupport;

    return html`
      <div
        class="card ${compact ? 'compact' : ''} ${isUnavailable ? 'unavailable' : ''}"
        style=${cardStyle}
        @contextmenu=${this._handleContext}
      >
        <div
          class="header"
          role="button"
          tabindex="0"
          @click=${this._handleToggle}
          @keydown=${this._handleHeaderKeydown}
        >
          <div class="icon-circle" style=${iconStyle}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            <div class="sub" style=${isOn ? `color:${activeHex};` : ''}>
              ${stateLabel}
            </div>
          </div>
          ${dimmable && showSliderFill
            ? html`<div class="right-pct" style="color:${activeHex};">
                ${pct}%
              </div>`
            : ''}
        </div>

        ${dimmable
          ? html`
              <div class="slider-wrap ${this._isDragging ? 'dragging' : ''}">
                <div
                  class="bubble ${showSliderFill ? '' : 'hidden'}"
                  style="left:${pct}%;color:${activeHex};text-shadow:0 0 10px ${rgba(activeRgb, 0.45)};"
                >
                  ${showSliderFill ? `${pct}%` : ''}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${fillStyle}></div>
                  </div>
                  <input
                    type="range"
                    class=${showSliderFill ? '' : 'hidden-thumb'}
                    ?disabled=${isUnavailable}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(pct)}
                    aria-label="Brightness"
                    style="--thumb-color:${activeHex};--thumb-glow:${rgba(activeRgb, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            `
          : ''}
        ${colorSupport
          ? html`
              <div class="color-row">
                <div class="swatches">
                  ${COLOR_PRESETS.map((preset) => {
                    const presetHex = rgbToHex(preset.rgb);
                    const selected =
                      isOn && liveRgb !== null && isSameRgb(liveRgb, preset.rgb);
                    const swatchStyle = selected
                      ? `background:${presetHex};border-color:${presetHex};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${presetHex}, 0 0 12px ${rgba(preset.rgb, 0.45)};`
                      : `background:${presetHex};`;
                    return html`
                      <button
                        type="button"
                        class="swatch"
                        style=${swatchStyle}
                        title=${preset.label}
                        aria-label=${preset.label}
                        @click=${() => this._setRgbColor(preset.rgb)}
                      ></button>
                    `;
                  })}
                </div>
                <label
                  class="color-picker-wrap"
                  title="Custom color"
                  style=${showCardGlow && liveRgb
                    ? `border-color:${rgba(activeRgb, 0.6)};box-shadow:0 0 10px ${rgba(activeRgb, 0.3)};color:${activeHex};`
                    : ''}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    aria-label="Custom color"
                    .value=${activeHex}
                    @input=${(e: Event) => this._onColorInput(e, activeRgb)}
                    @change=${(e: Event) => this._onColorChange(e, activeRgb)}
                  />
                </label>
              </div>
            `
          : ''}
      </div>
    `;
  }
}

if (!customElements.get('matte-light-card')) {
  customElements.define('matte-light-card', MatteLightCard);
}
