import { LitElement, html, css, nothing } from 'lit';
import { scheduleDialogStyles } from '../styles/shared';
import { matteTokens } from '../styles/tokens';
import type { HomeAssistant } from '../types';
import { defineCustomElement } from '../utils/entities';
import { ServiceFeedbackController } from '../utils/feedback';
import {
  formatTimerDuration,
  hasExplicitHvacHelpers,
  resolveHvacHelpers,
  ScheduleTimerController,
  type BackendActionStep,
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
    _zone: { state: true },
    _scheduleError: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTimerCardConfig;
  declare private _zone: string;
  declare private _scheduleError: string | null;

  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);
  private _openedInLegacyMode = false;

  constructor() {
    super();
    this._zone = '';
    this._scheduleError = null;
  }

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
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    this._feedback.clear();
    this._schedule.clear();
  }

  private _resolveHelpers() {
    const fallbackZone = resolveZoneSlug(this._zone) || resolveZoneSlug(this._config?.entity || '');
    return resolveHvacHelpers(this._config || {}, this.hass, fallbackZone);
  }

  private _getTargetEntityId(): string | undefined {
    const raw = this._config?.entity?.trim() || '';
    if (!raw) return undefined;
    if (raw.includes('.')) return raw;
    const asClimate = `climate.${raw}`;
    if (this.hass?.states?.[asClimate]) return asClimate;
    return undefined;
  }

  private _getClimateEntity() {
    const entityId = this._getTargetEntityId();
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

  protected updated() {
    const resolved = this._resolveHelpers();
    this._schedule.syncHaTimer(this.hass, resolved.timerEntity, this._getTargetEntityId());
    this._schedule.syncSelects(this.shadowRoot);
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

    const resolved = this._resolveHelpers();
    const climate = this._getClimateEntity();

    const tempEntity = resolved.tempHelper ? this.hass?.states?.[resolved.tempHelper] : undefined;
    const fanEntity = resolved.fanHelper ? this.hass?.states?.[resolved.fanHelper] : undefined;
    const modeEntity = resolved.modeHelper ? this.hass?.states?.[resolved.modeHelper] : undefined;

    const parsedTemp = tempEntity?.state ? parseFloat(tempEntity.state) : NaN;
    const initialTemp = !Number.isNaN(parsedTemp)
      ? parsedTemp
      : typeof climate?.attributes?.temperature === 'number'
        ? climate.attributes.temperature
        : 21;

    const initialFan =
      fanEntity?.state && fanEntity.state !== 'unavailable' && fanEntity.state !== 'unknown'
        ? fanEntity.state
        : typeof climate?.attributes?.fan_mode === 'string'
          ? climate.attributes.fan_mode
          : Array.isArray(climate?.attributes?.fan_modes) && climate.attributes.fan_modes.length > 0
            ? climate.attributes.fan_modes[0]
            : 'auto';

    const initialMode =
      modeEntity?.state && modeEntity.state !== 'unavailable' && modeEntity.state !== 'unknown'
        ? modeEntity.state
        : climate?.state && climate.state !== 'unavailable' && climate.state !== 'unknown'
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
    const resolved = this._resolveHelpers();
    this._schedule.cancelActive(
      this.hass,
      resolved.timerEntity,
      this._feedback,
      this._getTargetEntityId(),
    );
  }

  render() {
    if (!this.hass || !this._config) return html``;

    const icon = this._config.icon?.trim() || 'mdi:timer-outline';
    const title = this._config.name || 'Timer Settings';
    const resolved = this._resolveHelpers();
    const targetEntityId = this._getTargetEntityId();
    const remaining = this._schedule.getRemaining(this.hass, resolved.timerEntity, targetEntityId);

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

      ${this._renderDialog(title, resolved, targetEntityId)}
    `;
  }

  private _renderDialog(
    title: string,
    resolved: ReturnType<MatteTimerCard['_resolveHelpers']>,
    targetEntityId: string | undefined,
  ) {
    const climate = this._getClimateEntity();
    const unit = this.hass?.config?.unit_system?.temperature || '°C';
    const isFahrenheit = unit === '°F';
    const minTemp = climate?.attributes?.min_temp ?? (isFahrenheit ? 60 : 16);
    const maxTemp = climate?.attributes?.max_temp ?? (isFahrenheit ? 86 : 30);
    const step = climate?.attributes?.target_temp_step ?? 0.5;
    const hvacModes = this._getHvacModes(resolved);
    const fanModes = this._getFanModes(resolved);
    const unconfigured = resolved.mode === 'none' && !targetEntityId;

    const customHint = unconfigured
      ? 'Configure a Timer Entity, helper entities, Script Entity, or a climate.* entity in the card editor.'
      : resolved.mode === 'script'
        ? `Calls ${resolved.scriptEntity} when scheduled.`
        : resolved.mode === 'explicit' || resolved.mode === 'legacy'
          ? resolved.timerEntity
            ? `Starts ${resolved.timerEntity} with your configured HVAC helpers.`
            : 'Applies values to your configured HVAC helpers.'
          : undefined;

    return this._schedule.renderDialog({
      hass: this.hass,
      entity: climate,
      feedback: this._feedback,
      timerEntity: resolved.timerEntity,
      targetEntityId,
      title: 'Schedule HVAC Action',
      alwaysShowControls: true,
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
      legacyZoneInput:
        this._openedInLegacyMode && !hasExplicitHvacHelpers(this._config || {})
          ? {
              value: this._zone,
              onInput: (val) => {
                this._zone = val;
              },
            }
          : undefined,
      submitDisabled: unconfigured,
      customHint,
      customError: this._scheduleError,
      onClose: () => {
        this._scheduleError = null;
        this._openedInLegacyMode = false;
      },
      onSubmit: ({ minutes, action: hvacMode, mode: fanMode, temperature }) => {
        this._scheduleError = null;
        const duration = formatTimerDuration(minutes);

        if (resolved.mode === 'none') {
          if (!targetEntityId) {
            this._scheduleError =
              'Configure a Timer Entity, helper entities, Script Entity, or a climate.* entity in the card editor.';
            return;
          }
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
            minutes,
            label,
            steps,
            feedback: this._feedback,
            onSuccess: () => {
              this._openedInLegacyMode = false;
            },
          });
          return;
        }

        if (resolved.mode === 'script' && resolved.scriptEntity) {
          const scriptEntity = resolved.scriptEntity;
          return Promise.resolve(
            this.hass.callService(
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
            ),
          ).then(() => {
            this._scheduleError = null;
            this._openedInLegacyMode = false;
            this._schedule.closeDialog();
          });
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
          this._scheduleError =
            'No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.';
          return;
        }

        return (async () => {
          for (const stepCall of steps) {
            await this.hass.callService(
              stepCall.domain,
              stepCall.service,
              stepCall.data,
              stepCall.target,
            );
          }
          this._scheduleError = null;
          this._openedInLegacyMode = false;
          this._schedule.closeDialog();
        })();
      },
    });
  }
}

defineCustomElement('matte-timer-card', MatteTimerCard);
