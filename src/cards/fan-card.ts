import { LitElement, html, css, PropertyValues, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import { labeledPillSectionStyles, powerButtonStyles, scheduleDialogStyles } from '../styles/shared';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  HomeAssistant,
  parseRgb,
  rgba,
  rgbToHex,
  SecondaryInfoMode,
  sliderBubbleVars,
  sliderThumbPos,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  OptimisticToggleController,
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  getAutoScheduleIds,
  ScheduleTimerController,
} from '../utils/schedule';
import { defineCustomElement, isEntityUnavailable, shouldUpdateForHass } from '../utils/entities';
import {
  ACCENT_OPTIONS,
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface MatteFanCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: 'cyan' | 'blue' | 'amber' | 'green' | 'red' | string;
  show_power?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  show_percentage?: boolean;
  show_oscillate?: boolean;
  show_direction?: boolean;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const FALLBACK_CYAN_RGB: [number, number, number] = [56, 189, 248];

const FanFeature = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8,
} as const;

/** Dedicated minimalist matte card for Home Assistant `fan` entities. */
export class MatteFanCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftPct: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteFanCardConfig;
  declare private _draftPct: number | null;

  private _isDragging = false;
  private _lastEntityRef: unknown = null;
  private _clearDraftTimer: number | null = null;
  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _optimistic = new OptimisticToggleController(this);

  private _isEntityUnavailable(): boolean {
    return isEntityUnavailable(this.hass?.states?.[this._config?.entity ?? '']);
  }

  private _effectiveTapAction(): ActionConfig | undefined {
    if (!this._config) return undefined;
    if (this._config.tap_action !== undefined) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: 'more-info' };
    return undefined;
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

  constructor() {
    super();
    this._draftPct = null;
  }

  static styles = [
    matteTokens,
    powerButtonStyles,
    labeledPillSectionStyles,
    scheduleDialogStyles,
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
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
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
      .icon-circle.spinning ha-icon {
        animation: mm-fan-spin 2.2s linear infinite;
      }
      @keyframes mm-fan-spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.spinning ha-icon {
          animation: none;
        }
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
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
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
      @media (hover: hover) and (pointer: fine) {
        input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
          transform: scale(1.12);
        }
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
      .pills-row {
        padding-top: 2px;
      }
      .pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 11px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .pill:hover {
          color: var(--mm-text);
        }
      }
      .pill:active {
        transform: scale(0.95);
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
    this._schedule.clear();
    this._optimistic.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    this._ticker.clear();
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (changedProps.has('hass') && this._config?.entity) {
      const entity = this.hass?.states[this._config.entity];
      this._optimistic.reconcile(entity);
      if (!this._isDragging && this._draftPct !== null && entity !== this._lastEntityRef) {
        this._draftPct = null;
      }
    }
  }

  setConfig(config: MatteFanCardConfig) {
    if (!config.entity) throw new Error('Fan entity is required');
    this._config = {
      ...config,
      accent: config.accent || 'cyan',
      show_percentage: config.show_percentage ?? true,
      show_oscillate: config.show_oscillate ?? true,
      show_direction: config.show_direction ?? true,
    };
    this._ticker.sync(this._config.secondary_info);
  }

  public getCardSize(): number {
    const compact =
      this._config?.show_percentage === false &&
      this._config?.show_oscillate === false &&
      this._config?.show_direction === false;
    return compact ? 1 : 3;
  }

  getGridOptions() {
    const compact =
      this._config?.show_percentage === false &&
      this._config?.show_oscillate === false &&
      this._config?.show_direction === false;
    return compact
      ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 }
      : { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteFanCardConfig {
    return {
      type: 'custom:matte-fan-card',
      entity: 'fan.bedroom_fan',
      name: 'Bedroom Fan',
      icon: 'mdi:fan',
      accent: 'cyan',
      show_percentage: true,
      show_oscillate: true,
      show_direction: true,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
    ]);
  }

  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    this._schedule.syncHaTimer(this.hass, this._config?.entity);
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'fan' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Controls', 'mdi:tune-variant', [
          gridRow(
            { name: 'show_power', selector: { boolean: {} } },
            { name: 'show_schedule', selector: { boolean: {} } },
          ),
          gridRow(
            { name: 'show_percentage', selector: { boolean: {} } },
            { name: 'show_oscillate', selector: { boolean: {} } },
          ),
          { name: 'show_direction', selector: { boolean: {} } },
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          gridRow(
            {
              name: 'accent',
              selector: {
                select: {
                  options: ACCENT_OPTIONS,
                  mode: 'dropdown',
                },
              },
            },
            {
              name: 'secondary_info',
              selector: {
                select: {
                  options: SECONDARY_INFO_OPTIONS,
                  mode: 'dropdown',
                },
              },
            },
          ),
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Fan Entity',
        show_power: 'Show Header Power Toggle',
        show_schedule: 'Show Schedule Button',
        show_percentage: 'Show Speed Slider',
        show_oscillate: 'Show Oscillate Toggle',
        show_direction: 'Show Direction Toggle',
      }),
      computeHelper: makeHelperComputer({
        show_percentage: 'Automatically hidden if the fan only supports on/off.',
      }),
    };
  }

  private _togglePower(currentlyOn: boolean) {
    const entity = this.hass?.states[this._config.entity];
    this._optimistic.callService(
      !currentlyOn,
      entity,
      this._feedback,
      this.hass,
      'fan',
      'toggle',
      {},
      'light',
      { entity_id: this._config.entity },
    );
  }

  private _onPercentageInput(e: Event) {
    this._isDragging = true;
    this._draftPct = Number((e.target as HTMLInputElement).value);
  }

  private _onPercentageChange(e: Event) {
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

    fireHaptic(this, 'light');
    const res = this.hass.callService(
      'fan',
      'set_percentage',
      { percentage: pct },
      { entity_id: this._config.entity },
    );
    if (res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftPct = null;
      });
    }
    this._feedback.track(res);
  }

  private _toggleOscillate(current: boolean) {
    this._feedback.callService(
      this.hass,
      'fan',
      'oscillate',
      { oscillating: !current },
      'selection',
      { entity_id: this._config.entity },
    );
  }

  private _toggleDirection(current: string) {
    const nextDirection = current === 'reverse' ? 'forward' : 'reverse';
    this._feedback.callService(
      this.hass,
      'fan',
      'set_direction',
      { direction: nextDirection },
      'selection',
      { entity_id: this._config.entity },
    );
  }

  private _setPresetMode(mode: string) {
    this._feedback.callService(
      this.hass,
      'fan',
      'set_preset_mode',
      { preset_mode: mode },
      'selection',
      { entity_id: this._config.entity },
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const rawIsOn = entity.state === 'on';
    const isUnavailable = entity.state === 'unavailable' || entity.state === 'unknown';
    const isOn = isUnavailable ? false : (this._optimistic.value ?? rawIsOn);
    const showPower = this._config.show_power !== false;
    const rawSf = entity.attributes.supported_features;
    const hasSf = rawSf !== undefined && rawSf !== null && rawSf !== '' && !Number.isNaN(Number(rawSf));
    const sf = hasSf ? Number(rawSf) : 0;
    const supports = (bit: number) => (hasSf ? (sf & bit) !== 0 : true);

    const showPercentage =
      this._config.show_percentage !== false && supports(FanFeature.SET_SPEED);
    const showOscillate =
      this._config.show_oscillate !== false && supports(FanFeature.OSCILLATE);
    const showDirection =
      this._config.show_direction !== false && supports(FanFeature.DIRECTION);
    const supportsPreset = supports(FanFeature.PRESET_MODE);

    const accentObj = ACCENTS[this._config.accent || 'cyan'] || ACCENTS.cyan;
    const accentRgb = parseRgb(accentObj.hex, FALLBACK_CYAN_RGB);
    const activeHex = rgbToHex(accentRgb);

    const rawPercentage = entity.attributes.percentage;
    const hasPercentage =
      rawPercentage !== null &&
      rawPercentage !== undefined &&
      rawPercentage !== '' &&
      !Number.isNaN(Number(rawPercentage));
    const entityPct = hasPercentage
      ? Math.min(100, Math.max(0, Math.round(Number(rawPercentage))))
      : isOn
        ? 100
        : 0;
    const pct = Math.min(100, Math.max(0, this._draftPct ?? entityPct));

    const showSliderFill = !isUnavailable && (isOn || this._draftPct !== null);

    const iconStyle = isOn ? activeIconStyle(accentRgb, activeHex) : '';
    const fillStyle = showSliderFill
      ? `width:${sliderThumbPos(pct)};opacity:1;background:linear-gradient(to right, ${rgba(accentRgb, 0.65)} 0%, ${activeHex} 100%);box-shadow:0 0 12px ${rgba(accentRgb, 0.55)}, 0 0 24px ${rgba(accentRgb, 0.28)};`
      : 'width:0%;opacity:0;box-shadow:none;';
    const activePillStyle = `background:${rgba(accentRgb, 0.16)};border-color:${rgba(accentRgb, 0.5)};color:${accentTextColor(activeHex)};box-shadow:0 0 12px ${rgba(accentRgb, 0.24)};`;

    const name =
      this._config.name ||
      entity.attributes.friendly_name ||
      this._config.entity;
    const icon =
      this._config.icon || entity.attributes.icon || 'mdi:fan';
    const stateLabel = isUnavailable
      ? entity.state
      : isOn
        ? showPercentage && (hasPercentage || this._draftPct !== null)
          ? `On · ${pct}%`
          : entity.attributes.preset_mode
            ? `On · ${entity.attributes.preset_mode}`
            : 'On'
        : 'Off';

    const rawOscillating = entity.attributes.oscillating;
    const hasOscillate =
      isOn &&
      showOscillate &&
      rawOscillating !== undefined &&
      rawOscillating !== null;
    const isOscillating = Boolean(rawOscillating);

    const rawDirection = entity.attributes.direction;
    const hasDirection =
      isOn &&
      showDirection &&
      rawDirection !== undefined &&
      rawDirection !== null &&
      rawDirection !== '';
    const direction = String(rawDirection || 'forward').toLowerCase();

    const presetModes =
      isOn && supportsPreset && Array.isArray(entity.attributes.preset_modes)
        ? (entity.attributes.preset_modes as string[])
        : [];
    const currentPreset = entity.attributes.preset_mode;

    const showPills = hasOscillate || hasDirection || presetModes.length > 0;
    const compact = !showPercentage && !showPills;

    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isTimeMode =
      (secMode === 'last-changed' || secMode === 'last-updated') &&
      secondaryText !== stateLabel;

    const headerInteractive =
      hasAction(this._effectiveTapAction()) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action);

    return html`
      <div
        class="card ${compact ? 'compact' : ''} ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${headerInteractive ? 'interactive' : ''}"
          role=${headerInteractive ? 'button' : nothing}
          tabindex=${headerInteractive ? '0' : nothing}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${isOn ? 'spinning' : ''}" style=${iconStyle}>
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${(() => {
              const scheduleSubBadge = this._config.show_schedule
                ? this._schedule.renderSubtitleBadge({
                    disabled: isUnavailable,
                    hass: this.hass,
                    targetEntityId: this._config.entity,
                    hasPrefix: Boolean(secondaryText),
                    onOpen: () =>
                      this._schedule.openDialog({
                        minutes: 30,
                        action: isOn ? 'turn_off' : 'turn_on',
                        level: pct > 0 ? pct : 100,
                      }),
                  })
                : nothing;
              return secondaryText || scheduleSubBadge !== nothing
                ? html`<div
                    class="sub"
                    style=${isTimeMode
                      ? 'text-transform:none;'
                      : isOn
                        ? `color:${accentTextColor(activeHex)};`
                        : ''}
                  >
                    ${secondaryText}${scheduleSubBadge}
                  </div>`
                : '';
            })()}
          </div>
          ${(showPercentage && showSliderFill && (hasPercentage || this._draftPct !== null)) || showPower || this._config.show_schedule
            ? html`
                <div class="header-right">
                  ${showPercentage && showSliderFill && (hasPercentage || this._draftPct !== null)
                    ? html`<div class="right-pct" style="color:${accentTextColor(activeHex)};">
                        ${pct}%
                      </div>`
                    : nothing}
                  ${showPower
                    ? html`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${isUnavailable}
                          aria-label=${isOn ? 'Turn off' : 'Turn on'}
                          aria-pressed=${isOn ? 'true' : 'false'}
                          style=${isOn
                            ? `background:${rgba(accentRgb, 0.18)};border-color:${rgba(accentRgb, 0.45)};color:${accentTextColor(activeHex)};box-shadow:0 0 10px ${rgba(accentRgb, 0.25)};`
                            : ''}
                          @pointerdown=${(e: Event) => e.stopPropagation()}
                          @pointerup=${(e: Event) => e.stopPropagation()}
                          @contextmenu=${(e: Event) => e.stopPropagation()}
                          @keydown=${(e: Event) => e.stopPropagation()}
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            if (!isUnavailable) this._togglePower(isOn);
                          }}
                        >
                          <ha-icon .icon=${'mdi:power'}></ha-icon>
                        </button>
                      `
                    : nothing}
                  ${this._config.show_schedule
                    ? this._schedule.renderButton({
                        disabled: isUnavailable,
                        hass: this.hass,
                        targetEntityId: this._config.entity,
                        feedback: this._feedback,
                        onOpen: () =>
                          this._schedule.openDialog({
                            minutes: 30,
                            action: isOn ? 'turn_off' : 'turn_on',
                            level: pct > 0 ? pct : 100,
                          }),
                      })
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        ${showPercentage
          ? html`
              <div class="slider-wrap ${this._isDragging ? 'dragging' : ''}">
                <div
                  class="mm-drag-bubble ${this._isDragging && showSliderFill ? '' : 'hidden'}"
                  style="${sliderBubbleVars(pct)}color:${accentTextColor(activeHex)};--mm-bubble-border:${rgba(accentRgb, 0.48)};--mm-bubble-glow:0 0 12px ${rgba(accentRgb, 0.22)};"
                >
                  ${this._isDragging && showSliderFill ? `${pct}%` : ''}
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
                    aria-label="Fan Speed"
                    aria-valuetext=${`${pct}%`}
                    style="--thumb-color:${activeHex};--thumb-glow:${rgba(accentRgb, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            `
          : ''}
        ${showPills
          ? html`
              <div class="pills-row mm-pill-list">
                ${hasOscillate
                  ? html`
                      <button
                        type="button"
                        class="pill"
                        style=${isOscillating ? activePillStyle : ''}
                        aria-pressed=${isOscillating ? 'true' : 'false'}
                        @click=${() => this._toggleOscillate(isOscillating)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    `
                  : ''}
                ${hasDirection
                  ? html`
                      <button
                        type="button"
                        class="pill"
                        style=${direction === 'reverse' ? activePillStyle : ''}
                        aria-pressed=${direction === 'reverse' ? 'true' : 'false'}
                        @click=${() => this._toggleDirection(direction)}
                      >
                        <ha-icon
                          .icon=${direction === 'reverse'
                            ? 'mdi:rotate-left'
                            : 'mdi:rotate-right'}
                        ></ha-icon>
                        <span>${direction === 'reverse' ? 'Reverse' : 'Forward'}</span>
                      </button>
                    `
                  : ''}
                ${presetModes.map((mode) => {
                  const active = currentPreset === mode;
                  return html`
                    <button
                      type="button"
                      class="pill"
                      style=${active ? activePillStyle : ''}
                      aria-pressed=${active ? 'true' : 'false'}
                      @click=${() => this._setPresetMode(mode)}
                    >
                      <span>${mode}</span>
                    </button>
                  `;
                })}
              </div>
            `
          : ''}
      </div>
      ${this._config.show_schedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: this._config.entity,
            title: `Schedule ${name}`,
            actions: [
              { value: 'turn_off', label: 'Turn Off' },
              { value: 'turn_on', label: 'Turn On' },
            ],
            levelLabel: showPercentage ? 'Speed (%)' : undefined,
            levelMin: 1,
            levelMax: 100,
            levelStep: 1,
            showLevelForActions: ['turn_on'],
            onSubmit: ({ minutes, action, level }) => {
              const label = action === 'turn_on' ? (showPercentage ? `On ${Math.round(level)}%` : 'Turn on') : 'Turn off';
              const data: Record<string, any> = {};
              if (action === 'turn_on' && showPercentage && level > 0) {
                data.percentage = Math.min(100, Math.max(1, Math.round(level)));
              }
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: this._config.entity,
                aliasName: name,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps: [
                  {
                    action: `fan.${action === 'turn_off' ? 'turn_off' : 'turn_on'}`,
                    target: { entity_id: this._config.entity },
                    ...(Object.keys(data).length > 0 ? { data } : {}),
                  },
                ],
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement('matte-fan-card', MatteFanCard);
