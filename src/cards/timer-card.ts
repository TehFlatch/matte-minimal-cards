import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { scheduleDialogStyles } from '../styles/shared';
import { matteTokens } from '../styles/tokens';
import type { HomeAssistant } from '../types';
import { defineCustomElement, shouldUpdateForHass } from '../utils/entities';
import { ServiceFeedbackController } from '../utils/feedback';
import {
  getAutoScheduleIds,
  ScheduleTimerController,
  type BackendActionStep,
} from '../utils/schedule';
import { formatTimeLeft } from '../utils/time';
import { gridRow, makeHelperComputer, makeLabelComputer } from '../utils/editor';

export interface MatteTimerCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  schedule_notify_service?: string;
}

const DEFAULT_HVAC_MODES = ['off', 'heat', 'cool', 'dry', 'fan_only', 'auto'];
const DEFAULT_FAN_MODES = ['auto', 'low', 'medium', 'high'];

/**
 * Timer settings card - provides a dialog/modal for scheduling HVAC actions
 * with configurable delay, mode, temperature, and fan settings.
 */
export class MatteTimerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTimerCardConfig;

  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);

  static styles = [
    matteTokens,
    scheduleDialogStyles,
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

      @media (hover: hover) and (pointer: fine) {
        .card:hover {
          border-color: var(--mm-border-hover, var(--mm-border));
        }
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .card-subtitle {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        margin: 4px 0 0;
      }

      .timer-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        box-sizing: border-box;
        background: var(--mm-icon-bg);
        border: 1px solid var(--mm-icon-border);
        box-shadow: var(--mm-icon-glow-idle);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-icon-color);
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .timer-icon.active {
        color: var(--mm-accent, #38bdf8);
        border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 55%, #000000 28%);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 18%, transparent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--mm-accent, #38bdf8) 35%, transparent);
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
        border: 1px solid color-mix(in srgb, var(--mm-error) 35%, transparent);
        background: color-mix(in srgb, var(--mm-error) 12%, transparent);
        color: var(--mm-error);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background var(--mm-dur-fast) var(--mm-ease), border-color var(--mm-dur-fast) var(--mm-ease);
      }

      @media (hover: hover) and (pointer: fine) {
        .cancel-timer-btn:hover:not(:disabled) {
          background: color-mix(in srgb, var(--mm-error) 22%, transparent);
          border-color: color-mix(in srgb, var(--mm-error) 55%, transparent);
        }
      }
      .cancel-timer-btn:active:not(:disabled) {
        transform: scale(0.97);
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    this._feedback.clear();
    this._schedule.clear();
  }

  private _getTargetEntityId(): string | undefined {
    const raw = this._config?.entity?.trim() || '';
    if (!raw) return undefined;
    return raw.includes('.') ? raw : `climate.${raw}`;
  }

  private _getClimateEntity() {
    const entityId = this._getTargetEntityId();
    if (!entityId || !this.hass?.states) return undefined;
    return this.hass.states[entityId];
  }

  private _getHvacModes(): string[] {
    const climate = this._getClimateEntity();
    if (Array.isArray(climate?.attributes?.hvac_modes) && climate.attributes.hvac_modes.length > 0) {
      return climate.attributes.hvac_modes;
    }
    return DEFAULT_HVAC_MODES;
  }

  private _getFanModes(): string[] {
    const climate = this._getClimateEntity();
    if (Array.isArray(climate?.attributes?.fan_modes) && climate.attributes.fan_modes.length > 0) {
      return climate.attributes.fan_modes;
    }
    return DEFAULT_FAN_MODES;
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const targetId = this._getTargetEntityId();
    return shouldUpdateForHass(changedProps, this.hass, [
      targetId,
      targetId ? getAutoScheduleIds(targetId).timerEntityId : undefined,
    ]);
  }

  protected updated() {
    this._schedule.syncHaTimer(this.hass, this._getTargetEntityId());
    this._schedule.syncSelects(this.shadowRoot);
  }

  setConfig(config: MatteTimerCardConfig) {
    if (typeof config.entity !== 'string' || !config.entity.trim()) {
      throw new Error('Entity is required');
    }
    this._config = { ...config };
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
        { name: 'entity', required: true, selector: { entity: { domain: 'climate' } } },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Climate Entity',
      }),
      computeHelper: makeHelperComputer({
        entity: 'Climate entity to schedule delayed HVAC actions for.',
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
    const climate = this._getClimateEntity();

    const initialTemp =
      typeof climate?.attributes?.temperature === 'number'
        ? climate.attributes.temperature
        : 21;

    const initialFan =
      typeof climate?.attributes?.fan_mode === 'string'
        ? climate.attributes.fan_mode
        : Array.isArray(climate?.attributes?.fan_modes) && climate.attributes.fan_modes.length > 0
          ? climate.attributes.fan_modes[0]
          : 'auto';

    const initialMode =
      climate?.state && climate.state !== 'unavailable' && climate.state !== 'unknown'
        ? climate.state
        : 'off';

    this._schedule.openDialog({
      minutes: 30,
      action: initialMode,
      temperature: initialTemp,
      mode: initialFan,
    });
  }

  private _cancelTimer(e?: Event) {
    e?.stopPropagation();
    if (!this.hass || !this._config) return;
    this._schedule.cancelActive(
      this.hass,
      this._getTargetEntityId(),
      this._feedback,
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const icon = this._config.icon?.trim() || 'mdi:timer-outline';
    const title = this._config.name || 'Timer Settings';
    const targetEntityId = this._getTargetEntityId();
    const remaining = this._schedule.getRemaining(this.hass, targetEntityId);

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
              ${remaining
                ? remaining === 'active'
                  ? 'Active'
                  : `Active · ${formatTimeLeft(remaining)}`
                : 'Schedule HVAC action'}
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

      ${this._renderDialog(title, targetEntityId)}
    `;
  }

  private _renderDialog(title: string, targetEntityId: string | undefined) {
    const climate = this._getClimateEntity();
    const unit = this.hass?.config?.unit_system?.temperature || '°C';
    const isFahrenheit = unit === '°F';
    const minTemp = climate?.attributes?.min_temp ?? (isFahrenheit ? 60 : 16);
    const maxTemp = climate?.attributes?.max_temp ?? (isFahrenheit ? 86 : 30);
    const step = climate?.attributes?.target_temp_step ?? 0.5;
    const hvacModes = this._getHvacModes();
    const fanModes = this._getFanModes();

    return this._schedule.renderDialog({
      hass: this.hass,
      entity: climate,
      feedback: this._feedback,
      targetEntityId,
      title: 'Schedule HVAC Action',
      actionLabel: 'HVAC Mode',
      actions: hvacModes.map((mode) => ({
        value: mode,
        label: this._formatOptionLabel(mode),
      })),
      modeLabel: 'Fan Mode',
      modes: fanModes,
      tempLabel: `Temperature (${unit})`,
      tempMin: minTemp,
      tempMax: maxTemp,
      tempStep: step,
      onSubmit: ({ minutes, action: hvacMode, mode: fanMode, temperature }) => {
        if (!targetEntityId) return;
        const label = hvacMode === 'off' ? 'Turn off' : this._formatOptionLabel(hvacMode);
        const supportsFan =
          !climate ||
          (Array.isArray(climate.attributes?.fan_modes) && climate.attributes.fan_modes.length > 0);
        const steps: BackendActionStep[] = [
          {
            action: 'climate.set_hvac_mode',
            target: { entity_id: targetEntityId },
            data: { hvac_mode: hvacMode },
          },
        ];
        if (hvacMode !== 'off' && !Number.isNaN(temperature)) {
          steps.push({
            action: 'climate.set_temperature',
            target: { entity_id: targetEntityId },
            data: { temperature },
          });
        }
        if (hvacMode !== 'off' && fanMode && supportsFan) {
          steps.push({
            action: 'climate.set_fan_mode',
            target: { entity_id: targetEntityId },
            data: { fan_mode: fanMode },
          });
        }
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId,
          aliasName: title,
          notifyService: this._config.schedule_notify_service,
          minutes,
          label,
          steps,
          feedback: this._feedback,
        });
      },
    });
  }
}

defineCustomElement('matte-timer-card', MatteTimerCard);
