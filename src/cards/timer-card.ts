import { LitElement, html, css, nothing } from 'lit';
import { matteTokens } from '../styles/tokens';
import type { HomeAssistant } from '../types';
import { defineCustomElement } from '../utils/entities';
import { ServiceFeedbackController } from '../utils/feedback';
import {
  formatTimerDuration,
  getHaTimerRemaining,
  hasExplicitHvacHelpers,
  resolveHvacHelpers,
  type ScheduleHelperConfig,
} from '../utils/schedule';
import { expandableSection, gridRow, makeHelperComputer, makeLabelComputer } from '../utils/editor';

export interface MatteTimerCardConfig extends ScheduleHelperConfig {
  type: string;
  entity?: string;
  name?: string;
  icon?: string;
}

const DEFAULT_HVAC_MODES = ['off', 'heat', 'cool', 'dry', 'fan_only', 'auto'];
const DEFAULT_FAN_MODES = ['auto', 'low', 'medium', 'high'];

function resolveZoneSlug(entityOrZone: string): string {
  const trimmed = entityOrZone.trim();
  if (!trimmed) return '';
  return trimmed.includes('.') ? trimmed.split('.').pop() || '' : trimmed;
}

/**
 * Timer settings card - provides a dialog/modal for scheduling HVAC actions
 * with configurable delay, mode, temperature, and fan settings.
 */
export class MatteTimerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _dialogOpen: { state: true },
    _minutes: { state: true },
    _hvacMode: { state: true },
    _temperature: { state: true },
    _fanMode: { state: true },
    _zone: { state: true },
    _scheduleError: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTimerCardConfig;
  declare private _dialogOpen: boolean;
  declare private _minutes: number;
  declare private _hvacMode: string;
  declare private _temperature: number;
  declare private _fanMode: string;
  declare private _zone: string;
  declare private _scheduleError: string | null;

  private _feedback = new ServiceFeedbackController(this);
  private _tickId: number | null = null;
  private _openedInLegacyMode = false;

  constructor() {
    super();
    this._dialogOpen = false;
    this._minutes = 30;
    this._hvacMode = 'off';
    this._temperature = 21;
    this._fanMode = 'auto';
    this._zone = '';
    this._scheduleError = null;
  }

  static styles = [
    matteTokens,
    css`
      :host {
        display: block;
      }

      .card {
        padding: 16px;
        border-radius: var(--mm-radius-card);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .card:hover {
        border-color: var(--mm-border-hover, var(--mm-border));
      }

      .card:active {
        transform: scale(0.99);
      }

      .card:focus-visible {
        outline: none;
        box-shadow: var(--mm-focus-ring);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .card-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .card-subtitle {
        font-size: 13px;
        color: var(--mm-muted);
        margin: 4px 0 0;
      }

      .timer-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-icon-color);
        flex-shrink: 0;
        --mdc-icon-size: 20px;
      }

      .dialog-container {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 16px;
        box-sizing: border-box;
      }

      .dialog {
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 20px;
        width: 100%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      }

      .dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--mm-border);
      }

      .dialog-title {
        font-size: 17px;
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .close-btn {
        appearance: none;
        background: transparent;
        border: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-muted);
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition: background var(--mm-dur-fast) var(--mm-ease), color var(--mm-dur-fast) var(--mm-ease);
      }

      .close-btn:hover {
        background: var(--mm-bg-inner);
        color: var(--mm-text);
      }

      .form-group {
        margin-bottom: 16px;
      }

      .form-label {
        display: block;
        font-size: 12px;
        font-weight: 500;
        color: var(--mm-muted);
        margin-bottom: 6px;
      }

      .form-input,
      .form-select {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-inner, 10px);
        font-size: 14px;
        font-family: inherit;
        background: var(--mm-bg-inner);
        color: var(--mm-text);
        transition: border-color var(--mm-dur-fast) var(--mm-ease);
      }

      .form-input:focus,
      .form-select:focus {
        outline: none;
        border-color: var(--mm-accent, var(--accent-color));
      }

      .form-hint {
        font-size: 11px;
        color: var(--mm-subtle, var(--mm-muted));
        margin-top: 4px;
      }

      .action-buttons {
        display: flex;
        gap: 10px;
        margin-top: 20px;
      }

      .btn {
        flex: 1;
        appearance: none;
        font-family: inherit;
        padding: 11px 16px;
        border: none;
        border-radius: var(--mm-radius-pill);
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition:
          opacity var(--mm-dur-fast) var(--mm-ease),
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .btn:active:not(:disabled) {
        transform: scale(0.97);
      }

      .btn:disabled {
        opacity: 0.6;
        cursor: default;
      }

      .btn-primary {
        background: var(--mm-accent, var(--accent-color, #38bdf8));
        color: #fff;
      }

      .btn-primary:hover:not(:disabled) {
        opacity: 0.92;
      }

      .btn-primary.loading {
        opacity: 0.6;
        pointer-events: none;
      }

      .btn-secondary {
        background: var(--mm-bg-inner);
        color: var(--mm-text);
        border: 1px solid var(--mm-border);
      }

      .btn-secondary:hover:not(:disabled) {
        border-color: var(--mm-muted);
      }

      .error {
        color: #ef4444;
        font-size: 12px;
        margin-top: 10px;
      }

      .timer-icon.active {
        color: var(--mm-accent, #38bdf8);
        border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 45%, transparent);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 14%, var(--mm-bg-inner));
        box-shadow: 0 0 12px color-mix(in srgb, var(--mm-accent, #38bdf8) 28%, transparent);
      }

      .header-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .cancel-timer-btn {
        appearance: none;
        font-family: inherit;
        padding: 6px 12px;
        border-radius: var(--mm-radius-pill);
        border: 1px solid rgba(239, 68, 68, 0.35);
        background: rgba(239, 68, 68, 0.12);
        color: #ef4444;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background var(--mm-dur-fast) var(--mm-ease), border-color var(--mm-dur-fast) var(--mm-ease);
      }

      .cancel-timer-btn:hover:not(:disabled) {
        background: rgba(239, 68, 68, 0.22);
        border-color: rgba(239, 68, 68, 0.55);
      }

      .active-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
        margin-bottom: 16px;
        border-radius: var(--mm-radius-inner, 10px);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 12%, var(--mm-bg-inner));
        border: 1px solid color-mix(in srgb, var(--mm-accent, #38bdf8) 35%, transparent);
        color: var(--mm-text);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    this._feedback.clear();
    if (this._tickId !== null) {
      window.clearInterval(this._tickId);
      this._tickId = null;
    }
  }

  private _resolveHelpers() {
    const fallbackZone = resolveZoneSlug(this._zone) || resolveZoneSlug(this._config?.entity || '');
    return resolveHvacHelpers(this._config || {}, this.hass, fallbackZone);
  }

  private _getClimateEntity() {
    const entityId = this._config?.entity?.trim();
    if (!entityId || !this.hass?.states) return undefined;
    return this.hass.states[entityId];
  }

  private _getHvacModes(resolved: ReturnType<MatteTimerCard['_resolveHelpers']>): string[] {
    const climate = this._getClimateEntity();
    if (Array.isArray(climate?.attributes?.hvac_modes) && climate.attributes.hvac_modes.length > 0) {
      return climate.attributes.hvac_modes;
    }
    const modeHelper = resolved.modeHelper ? this.hass?.states?.[resolved.modeHelper] : undefined;
    if (Array.isArray(modeHelper?.attributes?.options) && modeHelper.attributes.options.length > 0) {
      return modeHelper.attributes.options;
    }
    return DEFAULT_HVAC_MODES;
  }

  private _getFanModes(resolved: ReturnType<MatteTimerCard['_resolveHelpers']>): string[] {
    const climate = this._getClimateEntity();
    if (Array.isArray(climate?.attributes?.fan_modes) && climate.attributes.fan_modes.length > 0) {
      return climate.attributes.fan_modes;
    }
    const fanHelper = resolved.fanHelper ? this.hass?.states?.[resolved.fanHelper] : undefined;
    if (Array.isArray(fanHelper?.attributes?.options) && fanHelper.attributes.options.length > 0) {
      return fanHelper.attributes.options;
    }
    return DEFAULT_FAN_MODES;
  }

  private _getTimerRemaining(): string | null {
    if (!this.hass || !this._config) return null;
    const resolved = this._resolveHelpers();
    if (!resolved.timerEntity) return null;
    return getHaTimerRemaining(this.hass.states[resolved.timerEntity]);
  }

  private _syncTicker() {
    const active = Boolean(this._getTimerRemaining());
    if (active && this.isConnected && this._tickId === null) {
      this._tickId = window.setInterval(() => this.requestUpdate(), 1000);
    } else if (!active && this._tickId !== null) {
      window.clearInterval(this._tickId);
      this._tickId = null;
    }
  }

  protected updated() {
    this._syncTicker();
    if (!this._dialogOpen) return;
    const hvacSelect = this.shadowRoot?.querySelector<HTMLSelectElement>('select[name="hvac_mode"]');
    if (hvacSelect && hvacSelect.value !== this._hvacMode) {
      hvacSelect.value = this._hvacMode;
    }
    const fanSelect = this.shadowRoot?.querySelector<HTMLSelectElement>('select[name="fan_mode"]');
    if (fanSelect && fanSelect.value !== this._fanMode) {
      fanSelect.value = this._fanMode;
    }
  }

  setConfig(config: MatteTimerCardConfig) {
    const hasEntity = typeof config.entity === 'string' && config.entity.trim().length > 0;
    const hasTimer = typeof config.timer_entity === 'string' && config.timer_entity.trim().length > 0;
    const hasScript = typeof config.script_entity === 'string' && config.script_entity.trim().length > 0;
    if (!hasEntity && !hasTimer && !hasScript) {
      throw new Error('Entity is required unless timer_entity or script_entity is set');
    }
    this._config = { ...config };
    this._zone = hasEntity ? resolveZoneSlug(config.entity!) : '';
  }

  public getCardSize(): number {
    return 2;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteTimerCardConfig {
    return {
      type: 'custom:matte-timer-card',
      entity: 'climate.living_room',
      name: 'Timer Settings',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { domain: 'climate' } } },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Schedule Helpers', 'mdi:timer-cog-outline', [
          { name: 'timer_entity', selector: { entity: { domain: 'timer' } } },
          { name: 'mode_helper', selector: { entity: { domain: 'input_select' } } },
          { name: 'temp_helper', selector: { entity: { domain: 'input_number' } } },
          { name: 'fan_helper', selector: { entity: { domain: 'input_select' } } },
          { name: 'script_entity', selector: { entity: { domain: 'script' } } },
        ]),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Climate Entity',
        name: 'Title',
        icon: 'Icon',
        timer_entity: 'Timer Entity',
        mode_helper: 'Queued Mode Helper',
        temp_helper: 'Queued Temperature Helper',
        fan_helper: 'Queued Fan Helper',
        script_entity: 'Schedule Script Entity',
      }),
      computeHelper: makeHelperComputer({
        entity: 'Optional climate entity providing live modes and defaults (optional when Timer Entity or Script Entity is set).',
        timer_entity: 'HA timer.* helper used for cross-device countdowns and cancellation (enable Restore in HA).',
        mode_helper: 'Optional input_select helper storing the queued HVAC mode.',
        temp_helper: 'Optional input_number helper storing the queued target temperature.',
        fan_helper: 'Optional input_select helper storing the queued fan mode.',
        script_entity: 'Optional script.* called with delay/mode/temp/fan variables; supersedes individual queued helpers. Leave all Schedule Helpers blank to fall back only if legacy <zone>_ac_* entities exist.',
      }),
    };
  }

  private _formatOptionLabel(mode: string): string {
    return mode
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private _openDialog() {
    if (!this._config) return;
    this._scheduleError = null;
    const initialZone = resolveZoneSlug(this._config.entity || '');
    this._zone = initialZone;
    this._openedInLegacyMode =
      resolveHvacHelpers(this._config, this.hass, initialZone).mode === 'legacy';
    this._dialogOpen = true;

    const resolved = this._resolveHelpers();
    const climate = this._getClimateEntity();

    const tempEntity = resolved.tempHelper ? this.hass?.states?.[resolved.tempHelper] : undefined;
    const fanEntity = resolved.fanHelper ? this.hass?.states?.[resolved.fanHelper] : undefined;
    const modeEntity = resolved.modeHelper ? this.hass?.states?.[resolved.modeHelper] : undefined;

    const parsedTemp = tempEntity?.state ? parseFloat(tempEntity.state) : NaN;
    if (!Number.isNaN(parsedTemp)) {
      this._temperature = parsedTemp;
    } else if (typeof climate?.attributes?.temperature === 'number') {
      this._temperature = climate.attributes.temperature;
    }

    if (fanEntity?.state && fanEntity.state !== 'unavailable' && fanEntity.state !== 'unknown') {
      this._fanMode = fanEntity.state;
    } else if (typeof climate?.attributes?.fan_mode === 'string') {
      this._fanMode = climate.attributes.fan_mode;
    }

    if (modeEntity?.state && modeEntity.state !== 'unavailable' && modeEntity.state !== 'unknown') {
      this._hvacMode = modeEntity.state;
    } else if (climate?.state && climate.state !== 'unavailable' && climate.state !== 'unknown') {
      this._hvacMode = climate.state;
    }
  }

  private _closeDialog() {
    this._scheduleError = null;
    this._openedInLegacyMode = false;
    this._dialogOpen = false;
  }

  private _executeTimer() {
    if (this._feedback.isInFlight || !this.hass || !this._config) return;

    const resolved = this._resolveHelpers();
    const minutes = Math.min(480, Math.max(1, Math.round(Number(this._minutes)) || 30));
    const duration = formatTimerDuration(minutes);
    const hvacMode = this._hvacMode;
    const temperature = this._temperature;
    const fanMode = this._fanMode;
    this._scheduleError = null;

    if (resolved.mode === 'none') {
      this._scheduleError = 'Configure a Timer Entity, helper entities, or Script Entity in the card editor.';
      return;
    }

    if (resolved.mode === 'script' && resolved.scriptEntity) {
      const scriptEntity = resolved.scriptEntity;
      this._feedback.run(async () => {
        await this.hass.callService(
          'script',
          'turn_on',
          {
            variables: {
              entity_id: this._config.entity,
              minutes,
              duration,
              hvac_mode: hvacMode,
              temperature,
              fan_mode: fanMode,
            },
          },
          { entity_id: scriptEntity },
        );
        this._closeDialog();
      });
      return;
    }

    const steps: Array<{
      domain: string;
      service: string;
      data: Record<string, any>;
      target: Record<string, any>;
    }> = [];

    if (resolved.modeHelper) {
      steps.push({
        domain: 'input_select',
        service: 'select_option',
        data: { option: hvacMode },
        target: { entity_id: resolved.modeHelper },
      });
    }

    if (resolved.tempHelper && hvacMode !== 'off' && !Number.isNaN(temperature)) {
      steps.push({
        domain: 'input_number',
        service: 'set_value',
        data: { value: temperature },
        target: { entity_id: resolved.tempHelper },
      });
    }

    if (resolved.fanHelper && hvacMode !== 'off' && fanMode) {
      steps.push({
        domain: 'input_select',
        service: 'select_option',
        data: { option: fanMode },
        target: { entity_id: resolved.fanHelper },
      });
    }

    if (resolved.timerEntity) {
      steps.push({
        domain: 'timer',
        service: 'start',
        data: { duration },
        target: { entity_id: resolved.timerEntity },
      });
    }

    if (steps.length === 0) {
      this._scheduleError = 'No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.';
      return;
    }

    this._feedback.run(async () => {
      for (const step of steps) {
        await this.hass.callService(step.domain, step.service, step.data, step.target);
      }
      this._closeDialog();
    });
  }

  private _cancelTimer(e?: Event) {
    e?.stopPropagation();
    if (!this.hass || !this._config) return;
    const resolved = this._resolveHelpers();
    if (!resolved.timerEntity) return;
    this._feedback.callService(
      this.hass,
      'timer',
      'cancel',
      {},
      'warning',
      { entity_id: resolved.timerEntity },
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const icon = this._config.icon?.trim() || 'mdi:timer-outline';
    const title = this._config.name || 'Timer Settings';
    const remaining = this._getTimerRemaining();

    return html`
      <div
        class="card ${this._feedback.stateClass}"
        role="button"
        tabindex="0"
        aria-label=${title}
        @click=${this._openDialog}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this._openDialog();
          }
        }}
      >
        <div class="card-header">
          <div>
            <h2 class="card-title">${title}</h2>
            <p class="card-subtitle">
              ${remaining ? `Active · ${remaining} remaining` : 'Schedule HVAC action'}
            </p>
          </div>
          <div class="header-actions">
            ${remaining
              ? html`
                  <button
                    type="button"
                    class="cancel-timer-btn"
                    aria-label="Cancel timer"
                    @click=${this._cancelTimer}
                    @keydown=${(e: KeyboardEvent) => e.stopPropagation()}
                  >
                    Cancel Timer
                  </button>
                `
              : nothing}
            <div class="timer-icon ${remaining ? 'active' : ''}">
              <ha-icon .icon=${remaining ? 'mdi:timer' : icon}></ha-icon>
            </div>
          </div>
        </div>
      </div>

      ${this._dialogOpen ? this._renderDialog() : nothing}
    `;
  }

  private _renderDialog() {
    const resolved = this._resolveHelpers();
    const climate = this._getClimateEntity();
    const unit = this.hass?.config?.unit_system?.temperature || '°C';
    const isFahrenheit = unit === '°F';
    const minTemp = climate?.attributes?.min_temp ?? (isFahrenheit ? 60 : 16);
    const maxTemp = climate?.attributes?.max_temp ?? (isFahrenheit ? 86 : 30);
    const step = climate?.attributes?.target_temp_step ?? 0.5;
    const hvacModes = this._getHvacModes(resolved);
    const fanModes = this._getFanModes(resolved);
    const remaining = this._getTimerRemaining();
    const unconfigured = resolved.mode === 'none';

    return html`
      <div class="dialog-container" @click=${this._closeDialog}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule HVAC Action"
          @click=${(e: Event) => e.stopPropagation()}
        >
          <div class="dialog-header">
            <h2 class="dialog-title">Schedule HVAC Action</h2>
            <button
              type="button"
              class="close-btn"
              aria-label="Close"
              @click=${this._closeDialog}
            >
              <ha-icon .icon=${'mdi:close'}></ha-icon>
            </button>
          </div>

          ${remaining
            ? html`
                <div class="active-banner" role="status">
                  <span>Timer active · ${remaining} remaining</span>
                  <button
                    type="button"
                    class="cancel-timer-btn"
                    @click=${this._cancelTimer}
                  >
                    Cancel Timer
                  </button>
                </div>
              `
            : nothing}

          ${unconfigured
            ? html`
                <div class="error" role="status">
                  Configure a Timer Entity, helper entities, or Script Entity in the card editor.
                </div>
              `
            : nothing}

          ${this._openedInLegacyMode && !hasExplicitHvacHelpers(this._config || {})
            ? html`
                <div class="form-group">
                  <label class="form-label">Zone</label>
                  <input
                    type="text"
                    class="form-input"
                    .value=${this._zone}
                    @input=${(e: Event) => {
                      this._zone = (e.target as HTMLInputElement).value;
                    }}
                    placeholder="e.g., living_room"
                  />
                  <div class="form-hint">Enter zone slug matching your helper names</div>
                </div>
              `
            : nothing}

          <div class="form-group">
            <label class="form-label">Delay (minutes)</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._minutes)}
              @input=${(e: Event) => {
                const val = parseFloat((e.target as HTMLInputElement).value);
                this._minutes = Number.isNaN(val) ? 0 : val;
              }}
              min="1"
              max="480"
            />
            <div class="form-hint">Delay before action executes (1-480 minutes)</div>
          </div>

          <div class="form-group">
            <label class="form-label">HVAC Mode</label>
            <select
              class="form-select"
              name="hvac_mode"
              @change=${(e: Event) => {
                this._hvacMode = (e.target as HTMLSelectElement).value;
              }}
            >
              ${hvacModes.map(
                (mode) => html`
                  <option value=${mode} .selected=${this._hvacMode === mode}>
                    ${this._formatOptionLabel(mode)}
                  </option>
                `,
              )}
            </select>
            <div class="form-hint">Target HVAC mode</div>
          </div>

          <div class="form-group">
            <label class="form-label">Temperature (${unit})</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._temperature)}
              @input=${(e: Event) => {
                const val = parseFloat((e.target as HTMLInputElement).value);
                this._temperature = Number.isNaN(val) ? 21 : val;
              }}
              min=${minTemp}
              max=${maxTemp}
              step=${step}
            />
            <div class="form-hint">Target temperature (ignored when mode is off)</div>
          </div>

          <div class="form-group">
            <label class="form-label">Fan Mode</label>
            <select
              class="form-select"
              name="fan_mode"
              @change=${(e: Event) => {
                this._fanMode = (e.target as HTMLSelectElement).value;
              }}
            >
              ${fanModes.map(
                (mode) => html`
                  <option value=${mode} .selected=${this._fanMode === mode}>
                    ${this._formatOptionLabel(mode)}
                  </option>
                `,
              )}
            </select>
            <div class="form-hint">Optional fan mode (ignored when mode is off)</div>
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="btn btn-primary ${this._feedback.pending ? 'loading' : ''}"
              ?disabled=${this._feedback.isInFlight || unconfigured}
              @click=${this._executeTimer}
            >
              Schedule Action
            </button>
            <button type="button" class="btn btn-secondary" @click=${this._closeDialog}>
              Cancel
            </button>
          </div>

          ${this._scheduleError
            ? html`<div class="error" role="alert">${this._scheduleError}</div>`
            : this._feedback.error
              ? html`<div class="error" role="alert">Failed to schedule action</div>`
              : nothing}
        </div>
      </div>
    `;
  }
}

defineCustomElement('matte-timer-card', MatteTimerCard);
