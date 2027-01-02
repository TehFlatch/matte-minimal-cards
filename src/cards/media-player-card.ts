import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import { labeledPillSectionStyles, powerButtonStyles, scheduleDialogStyles } from '../styles/shared';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  HapticType,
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

export interface MatteMediaPlayerCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  accent?: string;
  show_artwork?: boolean;
  show_volume?: boolean;
  show_steppers?: boolean;
  show_sources?: boolean;
  show_sound_modes?: boolean;
  show_shuffle_repeat?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const FALLBACK_BLUE_RGB: [number, number, number] = [96, 165, 250];
const MUTE_RED_RGB: [number, number, number] = [248, 113, 113];
const VOLUME_DEBOUNCE_MS = 250;

// Home Assistant MediaPlayerEntityFeature bitmask flags
const FEATURE_PAUSE = 1;
const FEATURE_VOLUME_SET = 4;
const FEATURE_VOLUME_MUTE = 8;
const FEATURE_PREVIOUS_TRACK = 16;
const FEATURE_NEXT_TRACK = 32;
const FEATURE_SELECT_SOURCE = 2048;
const FEATURE_PLAY = 16384;
const FEATURE_SHUFFLE_SET = 32768;
const FEATURE_SELECT_SOUND_MODE = 65536;
const FEATURE_REPEAT_SET = 262144;

function formatStateLabel(state: string): string {
  if (!state) return '';
  return state.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Dedicated minimalist matte card for Home Assistant `media_player` entities. */
export class MatteMediaPlayerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draftVolume: { state: true },
    _brokenImgSrc: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteMediaPlayerCardConfig;
  declare private _draftVolume: number | null;
  declare private _brokenImgSrc: string | null;

  private _isDragging = false;
  private _lastEntityRef: unknown = null;
  private _clearDraftTimer: number | null = null;
  private _volDebounceTimer: number | null = null;
  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _optimistic = new OptimisticToggleController(this);

  private _isEntityUnavailable(): boolean {
    return isEntityUnavailable(this.hass?.states?.[this._config?.entity ?? '']);
  }

  private _gestures = new ActionGestureController({
    onTap: () => {
      if (!this.hass || !this._config) return;
      if (hasAction(this._config.tap_action)) {
        executeAction(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          'light',
          this._feedback.actionCallbacks,
        );
      } else if (this._isEntityUnavailable()) {
        executeAction(this, this.hass, { action: 'more-info' }, this._config.entity, 'light');
      }
    },
    onHold: () => {
      if (!this.hass || !this._config) return;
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
      if (!this.hass || !this._config) return;
      executeAction(
        this,
        this.hass,
        this._config.double_tap_action,
        this._config.entity,
        'light',
        this._feedback.actionCallbacks,
      );
    },
    hasTap: () => hasAction(this._config?.tap_action) || this._isEntityUnavailable(),
    hasHold: () => hasAction(this._config?.hold_action),
    hasDoubleTap: () => hasAction(this._config?.double_tap_action),
  });

  constructor() {
    super();
    this._draftVolume = null;
    this._brokenImgSrc = null;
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
      .header.interactive:active .icon-circle,
      .header.interactive:active .artwork {
        transform: scale(0.95);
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
      .artwork {
        width: 40px;
        height: 40px;
        border-radius: var(--mm-radius-tile);
        object-fit: cover;
        flex-shrink: 0;
        outline: 1px solid var(--mm-img-outline);
        outline-offset: -1px;
        background: var(--mm-bg-inner);
        box-sizing: border-box;
        transition:
          border-color var(--mm-dur) var(--mm-ease),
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
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .power-btn {
        --mm-power-btn-size: 36px;
        display: flex;
      }
      .controls-row {
        display: grid;
        grid-template-columns: 1fr 1.35fr 1fr;
        gap: 8px;
        align-items: center;
      }
      .ctrl-btn {
        appearance: none;
        font-family: inherit;
        height: 38px;
        border-radius: var(--mm-radius-btn);
        padding: 0 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .ctrl-btn.primary {
        --mdc-icon-size: 22px;
      }
      .ctrl-btn.secondary {
        --mdc-icon-size: 18px;
      }
      @media (hover: hover) and (pointer: fine) {
        .ctrl-btn:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .ctrl-btn:not(:disabled):active {
        transform: scale(0.95);
      }
      .ctrl-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .volume-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .vol-pct {
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        min-width: 34px;
        text-align: right;
        color: var(--mm-muted);
        white-space: nowrap;
        flex-shrink: 0;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .stepper-btn {
        appearance: none;
        font-family: inherit;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        --mdc-icon-size: 16px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          transform 100ms ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .stepper-btn:hover:not(:disabled) {
          background: var(--mm-icon-bg);
          color: var(--mm-text);
        }
      }
      .stepper-btn:active:not(:disabled) {
        transform: scale(0.94);
      }
      .stepper-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .mute-btn {
        appearance: none;
        font-family: inherit;
        width: 32px;
        height: 32px;
        border-radius: var(--mm-radius-btn);
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        --mdc-icon-size: 18px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .mute-btn:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .mute-btn:not(:disabled):active {
        transform: scale(0.93);
      }
      .mute-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .slider-wrap {
        position: relative;
        flex: 1;
        min-width: 0;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -2px 0;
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
      .source-pill {
        appearance: none;
        font-family: inherit;
        padding: 5px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .source-pill:hover {
          color: var(--mm-text);
        }
      }
      .source-pill:active {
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
    this._gestures.clear();
    this._feedback.clear();
    this._schedule.clear();
    this._optimistic.clear();
    this._ticker.clear();
    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    if (this._volDebounceTimer !== null) {
      window.clearTimeout(this._volDebounceTimer);
      this._volDebounceTimer = null;
    }
  }

  protected willUpdate(changedProps: PropertyValues) {
    if (changedProps.has('hass') && this._config?.entity) {
      const nextEntity = this.hass?.states[this._config.entity];
      this._optimistic.reconcile(nextEntity);
      if (
        !this._isDragging &&
        this._volDebounceTimer === null &&
        this._draftVolume !== null &&
        nextEntity !== this._lastEntityRef
      ) {
        this._draftVolume = null;
      }
      if (
        this._brokenImgSrc !== null &&
        nextEntity?.attributes?.entity_picture !== this._brokenImgSrc
      ) {
        this._brokenImgSrc = null;
      }
    }
  }

  setConfig(config: MatteMediaPlayerCardConfig) {
    if (!config.entity) throw new Error('Media player entity is required');
    this._config = {
      ...config,
      accent: config.accent || 'blue',
      show_artwork: config.show_artwork ?? true,
      show_volume: config.show_volume ?? true,
      show_steppers: config.show_steppers ?? true,
      show_sources: config.show_sources ?? true,
      show_sound_modes: config.show_sound_modes ?? true,
      show_shuffle_repeat: config.show_shuffle_repeat ?? true,
    };
    this._ticker.sync(this._config.secondary_info);
  }

  public getCardSize(): number {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteMediaPlayerCardConfig {
    return {
      type: 'custom:matte-media-player-card',
      entity: 'media_player.living_room_tv',
      name: 'Living Room Media',
      icon: 'mdi:cast',
      accent: 'blue',
      show_artwork: true,
      show_volume: true,
      show_sources: true,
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
          selector: { entity: { domain: 'media_player' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Controls', 'mdi:tune-variant', [
          gridRow(
            { name: 'show_artwork', selector: { boolean: {} } },
            { name: 'show_volume', selector: { boolean: {} } },
          ),
          gridRow(
            { name: 'show_steppers', selector: { boolean: {} } },
            { name: 'show_schedule', selector: { boolean: {} } },
          ),
          gridRow(
            { name: 'show_sources', selector: { boolean: {} } },
            { name: 'show_sound_modes', selector: { boolean: {} } },
          ),
          { name: 'show_shuffle_repeat', selector: { boolean: {} } },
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
        entity: 'Media Player Entity',
        show_artwork: 'Show Artwork',
        show_volume: 'Show Volume Slider',
        show_steppers: 'Show Volume Steppers (− / +)',
        show_sources: 'Show Source Selector',
        show_sound_modes: 'Show Sound Mode Selector',
        show_shuffle_repeat: 'Show Shuffle & Repeat',
        show_schedule: 'Show Schedule Button',
      }),
      computeHelper: makeHelperComputer({
        show_artwork: 'Displays entity_picture thumbnail while active.',
      }),
    };
  }

  private _handlePowerToggle(e: Event) {
    e.stopPropagation();
    const entity = this.hass?.states[this._config.entity];
    const rawIsOff = !entity || entity.state === 'off' || entity.state === 'standby';
    const currentIsOn = this._optimistic.value ?? !rawIsOff;
    this._optimistic.callService(
      !currentIsOn,
      entity,
      this._feedback,
      this.hass,
      'media_player',
      'toggle',
      {},
      'light',
      { entity_id: this._config.entity },
    );
  }

  private _handlePowerKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  }

  private _callMediaService(
    service: string,
    data?: Record<string, any>,
    haptic: HapticType = 'light',
  ) {
    fireHaptic(this, haptic);
    const res = this.hass.callService(
      'media_player',
      service,
      { ...data },
      { entity_id: this._config.entity },
    );
    if (service === 'volume_set' && res && typeof (res as Promise<any>).catch === 'function') {
      (res as Promise<any>).catch(() => {
        this._draftVolume = null;
      });
    }
    this._feedback.track(res);
  }

  private _onVolumeInput(e: Event) {
    this._isDragging = true;
    this._draftVolume = Number((e.target as HTMLInputElement).value);
  }

  private _onVolumeChange(e: Event) {
    const pct = Math.min(
      100,
      Math.max(0, Math.round(Number((e.target as HTMLInputElement).value))),
    );
    this._isDragging = false;
    this._draftVolume = pct;
    this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;

    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
    }
    this._clearDraftTimer = window.setTimeout(() => {
      this._draftVolume = null;
      this._clearDraftTimer = null;
    }, 1500);

    this._callMediaService('volume_set', {
      volume_level: Math.round(pct) / 100,
    });
  }

  private _stepVolume(currentPct: number, delta: number) {
    if (!this.hass || !this._config) return;
    const next = Math.min(100, Math.max(0, Math.round(currentPct + delta)));
    if (next === Math.round(currentPct)) return;
    this._draftVolume = next;
    this._lastEntityRef = this.hass.states[this._config.entity] ?? null;

    if (this._clearDraftTimer !== null) {
      window.clearTimeout(this._clearDraftTimer);
      this._clearDraftTimer = null;
    }
    fireHaptic(this, 'selection');
    if (this._volDebounceTimer !== null) {
      window.clearTimeout(this._volDebounceTimer);
    }
    this._volDebounceTimer = window.setTimeout(() => {
      this._volDebounceTimer = null;
      this._lastEntityRef = this.hass?.states[this._config.entity] ?? null;
      if (this._clearDraftTimer !== null) {
        window.clearTimeout(this._clearDraftTimer);
      }
      this._clearDraftTimer = window.setTimeout(() => {
        this._draftVolume = null;
        this._clearDraftTimer = null;
      }, 1500);
      this._callMediaService('volume_set', {
        volume_level: next / 100,
      });
    }, VOLUME_DEBOUNCE_MS);
  }

  private _buildSubtitle(
    state: string,
    attrs: Record<string, any>,
    isUnavailable: boolean,
    isOff: boolean,
  ): string {
    if (isUnavailable || isOff) {
      return formatStateLabel(state);
    }

    const title =
      typeof attrs.media_title === 'string' ? attrs.media_title.trim() : '';
    const artist =
      typeof attrs.media_artist === 'string' ? attrs.media_artist.trim() : '';
    const app =
      typeof attrs.app_name === 'string' ? attrs.app_name.trim() : '';

    if (title && artist) return `${title} · ${artist}`;
    if (title && app) return `${title} · ${app}`;
    if (title) return title;
    if (artist && app) return `${artist} · ${app}`;
    if (artist) return artist;
    if (app) return `${formatStateLabel(state)} · ${app}`;
    return formatStateLabel(state);
  }

  private _volumeIcon(isMuted: boolean, volPct: number, hasVolume: boolean): string {
    if (isMuted) return 'mdi:volume-off';
    if (!hasVolume || volPct >= 66) return 'mdi:volume-high';
    if (volPct >= 33) return 'mdi:volume-medium';
    return 'mdi:volume-low';
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const state = entity.state;
    const attrs = entity.attributes;
    const isUnavailable = state === 'unavailable' || state === 'unknown';
    const rawIsOff = state === 'off' || state === 'standby';
    const isOn = isUnavailable ? false : (this._optimistic.value ?? !rawIsOff);
    const isOff = !isOn;
    const isPlaying = isOn && (state === 'playing' || state === 'buffering');

    const showArtwork = this._config.show_artwork !== false;
    const showVolume = this._config.show_volume !== false;
    const showSteppers = this._config.show_steppers !== false;
    const showSources = this._config.show_sources !== false;
    const showSoundModes = this._config.show_sound_modes !== false;
    const showShuffleRepeat = this._config.show_shuffle_repeat !== false;

    const accentObj = ACCENTS[this._config.accent || 'blue'] || ACCENTS.blue;
    const accentRgb = parseRgb(accentObj.hex, FALLBACK_BLUE_RGB);
    const accentHex = rgbToHex(accentRgb);

    const rawFeatures = attrs.supported_features;
    const hasFeatures =
      typeof rawFeatures === 'number' && !Number.isNaN(rawFeatures) && rawFeatures > 0;
    const features = hasFeatures ? rawFeatures : 0;

    const canPrev = hasFeatures ? (features & FEATURE_PREVIOUS_TRACK) !== 0 : true;
    const canPlayPause = hasFeatures
      ? (features & (FEATURE_PLAY | FEATURE_PAUSE)) !== 0
      : true;
    const canNext = hasFeatures ? (features & FEATURE_NEXT_TRACK) !== 0 : true;
    const canVolumeSet = hasFeatures ? (features & FEATURE_VOLUME_SET) !== 0 : true;
    const canMute = hasFeatures ? (features & FEATURE_VOLUME_MUTE) !== 0 : true;
    const canSelectSource = hasFeatures
      ? (features & FEATURE_SELECT_SOURCE) !== 0
      : true;
    const canShuffle = hasFeatures
      ? (features & FEATURE_SHUFFLE_SET) !== 0
      : attrs.shuffle !== undefined;
    const canRepeat = hasFeatures
      ? (features & FEATURE_REPEAT_SET) !== 0
      : attrs.repeat !== undefined;
    const canSelectSoundMode = hasFeatures
      ? (features & FEATURE_SELECT_SOUND_MODE) !== 0
      : true;

    const showShuffle = showShuffleRepeat && canShuffle && attrs.shuffle !== undefined;
    const showRepeat = showShuffleRepeat && canRepeat && attrs.repeat !== undefined;
    const isShuffled = Boolean(attrs.shuffle);
    const repeatMode = typeof attrs.repeat === 'string' ? attrs.repeat.toLowerCase() : 'off';
    const nextRepeat = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
    const controlsCols = [
      ...(showShuffle ? ['0.78fr'] : []),
      '1fr',
      '1.35fr',
      '1fr',
      ...(showRepeat ? ['0.78fr'] : []),
    ].join(' ');

    const name =
      this._config.name || attrs.friendly_name || this._config.entity;
    const icon = this._config.icon || attrs.icon || 'mdi:cast';
    const defaultSubtitle = this._buildSubtitle(
      state,
      attrs,
      isUnavailable,
      isOff,
    );
    const subtitle = formatSecondaryInfo(
      entity,
      this._config.secondary_info,
      defaultSubtitle,
    );

    const entityPicture =
      typeof attrs.entity_picture === 'string' && attrs.entity_picture.trim()
        ? attrs.entity_picture.trim()
        : '';
    const renderArtwork =
      showArtwork &&
      Boolean(entityPicture) &&
      isOn &&
      this._brokenImgSrc !== entityPicture;

    const iconStyle = isPlaying || isOn ? activeIconStyle(accentRgb, accentHex) : '';

    const artworkStyle = isPlaying
      ? `border-color:${accentObj.border};box-shadow:0 0 14px ${rgba(accentRgb, 0.36)};`
      : isOn
        ? `border-color:${rgba(accentRgb, 0.35)};`
        : '';

    const powerStyle = isOn
      ? `background:${accentObj.bg};border-color:${accentObj.border};color:${accentHex};box-shadow:0 0 12px ${rgba(accentRgb, 0.25)};`
      : '';

    const playBtnStyle = isPlaying
      ? `background:${accentObj.bg};border-color:${accentObj.border};color:${accentTextColor(accentHex)};box-shadow:0 0 16px ${rgba(accentRgb, 0.35)};`
      : '';

    // Volume state
    const rawVol = attrs.volume_level;
    const hasVolume =
      rawVol !== null &&
      rawVol !== undefined &&
      rawVol !== '' &&
      !Number.isNaN(Number(rawVol));
    const entityPct = hasVolume
      ? Math.min(100, Math.max(0, Math.round(Number(rawVol) * 100)))
      : 0;
    const volPct = Math.min(100, Math.max(0, this._draftVolume ?? entityPct));
    const isMuted = Boolean(attrs.is_volume_muted);
    const showVolActive =
      isOn && (hasVolume || this._draftVolume !== null);

    const fillStyle = showVolActive
      ? `width:${sliderThumbPos(volPct)};opacity:${isMuted ? 0.45 : 1};background:linear-gradient(to right, ${rgba(accentRgb, 0.65)} 0%, ${accentHex} 100%);box-shadow:0 0 12px ${rgba(accentRgb, isMuted ? 0.25 : 0.55)}, 0 0 24px ${rgba(accentRgb, isMuted ? 0.12 : 0.28)};`
      : 'width:0%;opacity:0;box-shadow:none;';

    const muteBtnStyle =
      isOn && isMuted
        ? `background:${rgba(MUTE_RED_RGB, 0.18)};border-color:${rgba(MUTE_RED_RGB, 0.45)};color:${rgbToHex(MUTE_RED_RGB)};box-shadow:0 0 12px ${rgba(MUTE_RED_RGB, 0.25)};`
        : '';

    const sourceList: string[] = Array.isArray(attrs.source_list)
      ? attrs.source_list.filter((s: unknown) => typeof s === 'string' && s.length > 0)
      : [];
    const currentSource = typeof attrs.source === 'string' ? attrs.source : '';

    const soundModeList: string[] = Array.isArray(attrs.sound_mode_list)
      ? attrs.sound_mode_list.filter((s: unknown) => typeof s === 'string' && s.length > 0)
      : [];
    const currentSoundMode = typeof attrs.sound_mode === 'string' ? attrs.sound_mode : '';
    const activeChipStyle = `background:${accentObj.bg};border-color:${accentObj.border};color:${accentTextColor(accentHex)};box-shadow:0 0 10px ${rgba(accentRgb, 0.25)};`;

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    return html`
      <div class="card ${isUnavailable ? 'unavailable' : ''} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${hasHeaderAction ? 'interactive' : ''}"
          role=${hasHeaderAction ? 'button' : nothing}
          tabindex=${hasHeaderAction ? '0' : nothing}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${renderArtwork
            ? html`
                <img
                  class="artwork"
                  src=${entityPicture}
                  alt=${name}
                  style=${artworkStyle}
                  @error=${() => {
                    this._brokenImgSrc = entityPicture;
                  }}
                />
              `
            : html`
                <div class="icon-circle" style=${iconStyle}>
                  <ha-icon .icon=${icon}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${name}</div>
            ${(() => {
              const scheduleSubBadge = this._config.show_schedule
                ? this._schedule.renderSubtitleBadge({
                    disabled: isUnavailable,
                    hass: this.hass,
                    targetEntityId: this._config.entity,
                    hasPrefix: Boolean(subtitle),
                    onOpen: () =>
                      this._schedule.openDialog({
                        minutes: 30,
                        action: isPlaying ? 'media_pause' : isOn ? 'turn_off' : 'turn_on',
                      }),
                  })
                : nothing;
              return subtitle || scheduleSubBadge !== nothing
                ? html`<div class="sub" style=${isPlaying ? `color:${accentTextColor(accentHex)};` : ''}>
                    ${subtitle}${scheduleSubBadge}
                  </div>`
                : '';
            })()}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${powerStyle}
            ?disabled=${isUnavailable}
            title=${isOn ? 'Turn off' : 'Turn on'}
            aria-label=${isOn ? 'Turn off' : 'Turn on'}
            @pointerdown=${(e: Event) => e.stopPropagation()}
            @contextmenu=${(e: Event) => e.stopPropagation()}
            @click=${this._handlePowerToggle}
            @keydown=${this._handlePowerKeydown}
          >
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
          ${this._config.show_schedule
            ? this._schedule.renderButton({
                disabled: isUnavailable,
                title: 'Sleep timer / schedule',
                hass: this.hass,
                targetEntityId: this._config.entity,
                feedback: this._feedback,
                onOpen: () =>
                  this._schedule.openDialog({
                    minutes: 30,
                    action: isPlaying ? 'media_pause' : isOn ? 'turn_off' : 'turn_on',
                  }),
              })
            : nothing}
        </div>

        <div class="controls-row" style="grid-template-columns:${controlsCols};">
          ${showShuffle
            ? html`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${isOn && isShuffled ? activeChipStyle : ''}
                  ?disabled=${!isOn}
                  aria-pressed=${isShuffled ? 'true' : 'false'}
                  title=${isShuffled ? 'Disable shuffle' : 'Enable shuffle'}
                  aria-label=${isShuffled ? 'Disable shuffle' : 'Enable shuffle'}
                  @click=${() =>
                    this._callMediaService(
                      'shuffle_set',
                      { shuffle: !isShuffled },
                      'selection',
                    )}
                >
                  <ha-icon .icon=${'mdi:shuffle'}></ha-icon>
                </button>
              `
            : nothing}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!isOn || !canPrev}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService('media_previous_track')}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${playBtnStyle}
            ?disabled=${!isOn || !canPlayPause}
            title=${isPlaying ? 'Pause' : 'Play'}
            aria-label=${isPlaying ? 'Pause' : 'Play'}
            @click=${() => this._callMediaService('media_play_pause')}
          >
            <ha-icon
              icon=${isPlaying ? 'mdi:pause' : 'mdi:play'}
              style=${isPlaying ? '' : 'transform: translateX(1.5px);'}
            ></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!isOn || !canNext}
            title="Next track"
            aria-label="Next track"
            @click=${() => this._callMediaService('media_next_track')}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
          ${showRepeat
            ? html`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${isOn && repeatMode !== 'off' ? activeChipStyle : ''}
                  ?disabled=${!isOn}
                  aria-label=${`Repeat: ${repeatMode}`}
                  title=${`Repeat: ${repeatMode}`}
                  @click=${() =>
                    this._callMediaService(
                      'repeat_set',
                      { repeat: nextRepeat },
                      'selection',
                    )}
                >
                  <ha-icon
                    .icon=${repeatMode === 'one'
                      ? 'mdi:repeat-once'
                      : repeatMode === 'all'
                        ? 'mdi:repeat'
                        : 'mdi:repeat-off'}
                  ></ha-icon>
                </button>
              `
            : nothing}
        </div>

        ${showVolume
          ? html`
              <div class="volume-row">
                <button
                  type="button"
                  class="mute-btn"
                  style=${muteBtnStyle}
                  ?disabled=${!isOn || !canMute}
                  title=${isMuted ? 'Unmute' : 'Mute'}
                  aria-label=${isMuted ? 'Unmute' : 'Mute'}
                  @click=${() =>
                    this._callMediaService('volume_mute', {
                      is_volume_muted: !isMuted,
                    })}
                >
                  <ha-icon
                    class="icon-directional"
                    icon=${this._volumeIcon(isMuted, volPct, showVolActive)}
                  ></ha-icon>
                </button>
                ${showSteppers
                  ? html`
                      <button
                        type="button"
                        class="stepper-btn"
                        aria-label="Decrease volume"
                        ?disabled=${!isOn || !hasVolume || !canVolumeSet || volPct <= 0}
                        @click=${() => this._stepVolume(volPct, -5)}
                      >
                        <ha-icon icon="mdi:minus"></ha-icon>
                      </button>
                    `
                  : nothing}
                <div class="slider-wrap ${this._isDragging ? 'dragging' : ''}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && showVolActive ? '' : 'hidden'}"
                    style="${sliderBubbleVars(volPct)}color:${accentTextColor(accentHex)};--mm-bubble-border:${rgba(accentRgb, 0.48)};--mm-bubble-glow:0 0 12px ${rgba(accentRgb, 0.22)};"
                  >
                    ${this._isDragging && showVolActive ? `${volPct}%` : ''}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${fillStyle}></div>
                    </div>
                    <input
                      type="range"
                      class=${showVolActive ? '' : 'hidden-thumb'}
                      ?disabled=${!isOn || !hasVolume || !canVolumeSet}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(volPct)}
                      aria-label="Volume"
                      aria-valuetext=${`${volPct}%`}
                      style="--thumb-color:${accentHex};--thumb-glow:${rgba(accentRgb, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${showSteppers
                  ? html`
                      <button
                        type="button"
                        class="stepper-btn"
                        aria-label="Increase volume"
                        ?disabled=${!isOn || !hasVolume || !canVolumeSet || volPct >= 100}
                        @click=${() => this._stepVolume(volPct, 5)}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>
                      </button>
                    `
                  : nothing}
                ${showVolActive
                  ? html`<span class="vol-pct" style=${isMuted ? '' : `color:${accentTextColor(accentHex)};`}>${volPct}%</span>`
                  : html`<span class="vol-pct">--</span>`}
              </div>
            `
          : ''}
        ${showSources && isOn && canSelectSource && sourceList.length > 0
          ? html`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${sourceList.map((source) => {
                    const selected = source === currentSource;
                    const pillStyle = selected
                      ? `background:${accentObj.bg};border-color:${accentObj.border};color:${accentTextColor(accentHex)};box-shadow:0 0 10px ${rgba(accentRgb, 0.25)};`
                      : '';
                    return html`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${selected ? 'true' : 'false'}
                        style=${pillStyle}
                        @click=${() =>
                          this._callMediaService(
                            'select_source',
                            { source },
                            'selection',
                          )}
                      >
                        ${source}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : ''}
        ${showSoundModes && isOn && canSelectSoundMode && soundModeList.length > 0
          ? html`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${'mdi:equalizer'}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${soundModeList.map((mode) => {
                    const selected = mode === currentSoundMode;
                    return html`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${selected ? 'true' : 'false'}
                        style=${selected ? activeChipStyle : ''}
                        @click=${() =>
                          this._callMediaService(
                            'select_sound_mode',
                            { sound_mode: mode },
                            'selection',
                          )}
                      >
                        ${mode}
                      </button>
                    `;
                  })}
                </div>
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
              { value: 'media_pause', label: 'Pause' },
              { value: 'media_play', label: 'Play' },
              { value: 'turn_on', label: 'Turn On' },
            ],
            onSubmit: ({ minutes, action }) => {
              const label =
                action === 'media_pause'
                  ? 'Pause'
                  : action === 'media_play'
                    ? 'Play'
                    : action === 'turn_on'
                      ? 'Turn on'
                      : 'Turn off';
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
                    action: `media_player.${action}`,
                    target: { entity_id: this._config.entity },
                  },
                ],
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement('matte-media-player-card', MatteMediaPlayerCard);
