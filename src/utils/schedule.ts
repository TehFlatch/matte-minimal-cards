import { LitElement, html, nothing } from 'lit';
import type { HassEntity, HomeAssistant } from '../types';
import type { ServiceFeedbackController } from './feedback';

export interface ScheduleOption {
  value: string;
  label: string;
}

export interface ScheduleDialogOptions {
  hass: HomeAssistant;
  entity: HassEntity;
  feedback: ServiceFeedbackController;
  title?: string;
  actions?: ScheduleOption[];
  levelLabel?: string;
  levelMin?: number;
  levelMax?: number;
  levelStep?: number;
  showLevelForActions?: string[];
  modeLabel?: string;
  modes?: string[];
  showModeForActions?: string[];
  tempLabel?: string;
  tempMin?: number;
  tempMax?: number;
  tempStep?: number;
  showTempForActions?: string[];
  onSubmit: (state: ScheduleTimerState) => Promise<void> | void;
}

export interface ScheduleTimerState {
  minutes: number;
  action: string;
  mode: string;
  level: number;
  temperature: number;
}

export interface ActiveTimerInfo {
  expiresAt: number;
  label: string;
}

const PRESET_MINUTES = [15, 30, 60, 120];

function formatOptionLabel(value: string): string {
  return value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatRemaining(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.ceil(totalSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h${remMins}m` : `${hrs}h`;
}

/**
 * Returns remaining countdown string for an active Home Assistant `timer.*` entity,
 * or `null` if the timer is idle/paused/missing.
 */
export function getHaTimerRemaining(entity: HassEntity | undefined): string | null {
  if (!entity || entity.state !== 'active') return null;
  const finishesAt = entity.attributes?.finishes_at;
  if (typeof finishesAt === 'string' && finishesAt) {
    const endMs = Date.parse(finishesAt);
    if (!Number.isNaN(endMs)) {
      const diff = endMs - Date.now();
      return diff > 0 ? formatRemaining(diff) : '0s';
    }
  }
  return 'active';
}

/**
 * Reusable in-card timer & scheduling controller for controllable Matte cards.
 * Supports delayed service execution with live countdown badge, cancellation,
 * preset duration chips, and domain-specific action/level/mode/temperature fields.
 */
export class ScheduleTimerController {
  open = false;
  minutes = 30;
  action = 'turn_off';
  mode = '';
  level = 100;
  temperature = 21;
  active: ActiveTimerInfo | null = null;

  private _timeoutId: number | null = null;
  private _tickId: number | null = null;

  constructor(private _host: LitElement) {}

  clear(): void {
    if (this._timeoutId !== null) {
      window.clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
    if (this._tickId !== null) {
      window.clearInterval(this._tickId);
      this._tickId = null;
    }
    this.active = null;
  }

  openDialog(defaults: Partial<ScheduleTimerState>): void {
    if (defaults.minutes !== undefined) this.minutes = defaults.minutes;
    if (defaults.action !== undefined) this.action = defaults.action;
    if (defaults.mode !== undefined) this.mode = defaults.mode;
    if (defaults.level !== undefined) this.level = defaults.level;
    if (defaults.temperature !== undefined) this.temperature = defaults.temperature;
    this.open = true;
    this._host.requestUpdate();
  }

  closeDialog(): void {
    this.open = false;
    this._host.requestUpdate();
  }

  syncSelects(root: ShadowRoot | null | undefined): void {
    if (!this.open || !root) return;
    const actionSel = root.querySelector<HTMLSelectElement>('select[name="schedule_action"]');
    if (actionSel && actionSel.value !== this.action) {
      actionSel.value = this.action;
    }
    const modeSel = root.querySelector<HTMLSelectElement>('select[name="schedule_mode"]');
    if (modeSel && modeSel.value !== this.mode) {
      modeSel.value = this.mode;
    }
  }

  scheduleDelayed(
    minutes: number,
    label: string,
    feedback: ServiceFeedbackController,
    execute: () => Promise<void> | void,
  ): void {
    this.clear();
    const clamped = Math.min(480, Math.max(1, Math.round(Number(minutes)) || 30));
    const delayMs = clamped * 60_000;
    this.active = {
      expiresAt: Date.now() + delayMs,
      label,
    };
    this._timeoutId = window.setTimeout(() => {
      this.clear();
      feedback.run(execute);
      this._host.requestUpdate();
    }, delayMs);
    this._tickId = window.setInterval(() => {
      if (!this.active || Date.now() >= this.active.expiresAt) {
        if (this._tickId !== null) {
          window.clearInterval(this._tickId);
          this._tickId = null;
        }
      }
      this._host.requestUpdate();
    }, 1000);
    this.closeDialog();
  }

  cancelActive = (): void => {
    this.clear();
    this._host.requestUpdate();
  };

  renderButton(options: {
    disabled?: boolean;
    title?: string;
    onOpen: () => void;
  }) {
    const remaining = this.active
      ? formatRemaining(this.active.expiresAt - Date.now())
      : null;
    const label = remaining
      ? `Timer active (${remaining} remaining)`
      : options.title || 'Schedule action';

    const btn = html`
      <button
        type="button"
        class="schedule-btn ${remaining ? 'active' : ''}"
        ?disabled=${Boolean(options.disabled)}
        aria-label=${label}
        title=${label}
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @pointerup=${(e: Event) => e.stopPropagation()}
        @contextmenu=${(e: Event) => e.stopPropagation()}
        @keydown=${(e: Event) => e.stopPropagation()}
        @click=${(e: Event) => {
          e.stopPropagation();
          if (!options.disabled) options.onOpen();
        }}
      >
        <ha-icon .icon=${remaining ? 'mdi:timer' : 'mdi:timer-outline'}></ha-icon>
        ${remaining ? html`<span>${remaining}</span>` : nothing}
      </button>
    `;

    if (!remaining) return btn;

    return html`
      <span class="schedule-control">
        ${btn}
        <button
          type="button"
          class="schedule-quick-cancel"
          ?disabled=${Boolean(options.disabled)}
          aria-label="Cancel timer"
          title="Cancel timer"
          @pointerdown=${(e: Event) => e.stopPropagation()}
          @pointerup=${(e: Event) => e.stopPropagation()}
          @contextmenu=${(e: Event) => e.stopPropagation()}
          @keydown=${(e: Event) => e.stopPropagation()}
          @click=${(e: Event) => {
            e.stopPropagation();
            if (!options.disabled) this.cancelActive();
          }}
        >
          <ha-icon .icon=${'mdi:close'}></ha-icon>
        </button>
      </span>
    `;
  }

  renderDialog(options: ScheduleDialogOptions) {
    if (!this.open) return nothing;

    const actions = options.actions || [];
    const modes = options.modes || [];
    const showLevel =
      Boolean(options.levelLabel) &&
      (!options.showLevelForActions || options.showLevelForActions.includes(this.action));
    const showMode =
      Boolean(options.modeLabel) &&
      modes.length > 0 &&
      (!options.showModeForActions || options.showModeForActions.includes(this.action));
    const showTemp =
      Boolean(options.tempLabel) &&
      (!options.showTempForActions || options.showTempForActions.includes(this.action));

    const remaining = this.active
      ? formatRemaining(this.active.expiresAt - Date.now())
      : null;

    const title = options.title || 'Schedule Action';

    return html`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @click=${(e: Event) => {
          e.stopPropagation();
          this.closeDialog();
        }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${title}
          @click=${(e: Event) => e.stopPropagation()}
          @keydown=${(e: KeyboardEvent) => {
            e.stopPropagation();
            if (e.key === 'Escape') this.closeDialog();
          }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${title}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${() => this.closeDialog()}
            >
              <ha-icon .icon=${'mdi:close'}></ha-icon>
            </button>
          </div>

          ${remaining && this.active
            ? html`
                <div class="schedule-active-banner" role="status">
                  <span>Active: ${this.active.label} in ${remaining}</span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${this.cancelActive}
                  >
                    Cancel Timer
                  </button>
                </div>
              `
            : nothing}

          <div class="schedule-form-group">
            <label class="schedule-form-label">Delay (minutes)</label>
            <input
              type="number"
              class="schedule-form-input"
              name="schedule_minutes"
              .value=${String(this.minutes)}
              @input=${(e: Event) => {
                const val = parseFloat((e.target as HTMLInputElement).value);
                this.minutes = Number.isNaN(val) ? 30 : val;
                this._host.requestUpdate();
              }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${PRESET_MINUTES.map(
                (preset) => html`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === preset ? 'active' : ''}"
                    @click=${() => {
                      this.minutes = preset;
                      this._host.requestUpdate();
                    }}
                  >
                    ${preset >= 60 ? `${preset / 60}h` : `${preset}m`}
                  </button>
                `,
              )}
            </div>
          </div>

          ${actions.length > 0
            ? html`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">Action</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_action"
                    @change=${(e: Event) => {
                      this.action = (e.target as HTMLSelectElement).value;
                      this._host.requestUpdate();
                    }}
                  >
                    ${actions.map(
                      (opt) => html`
                        <option value=${opt.value} .selected=${this.action === opt.value}>
                          ${opt.label}
                        </option>
                      `,
                    )}
                  </select>
                </div>
              `
            : nothing}

          ${showMode
            ? html`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${options.modeLabel}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_mode"
                    @change=${(e: Event) => {
                      this.mode = (e.target as HTMLSelectElement).value;
                      this._host.requestUpdate();
                    }}
                  >
                    ${modes.map(
                      (m) => html`
                        <option value=${m} .selected=${this.mode === m}>
                          ${formatOptionLabel(m)}
                        </option>
                      `,
                    )}
                  </select>
                </div>
              `
            : nothing}

          ${showTemp
            ? html`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${options.tempLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_temperature"
                    .value=${String(this.temperature)}
                    @input=${(e: Event) => {
                      const val = parseFloat((e.target as HTMLInputElement).value);
                      if (!Number.isNaN(val)) {
                        this.temperature = val;
                        this._host.requestUpdate();
                      }
                    }}
                    min=${options.tempMin ?? 16}
                    max=${options.tempMax ?? 30}
                    step=${options.tempStep ?? 0.5}
                  />
                </div>
              `
            : nothing}

          ${showLevel
            ? html`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${options.levelLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @input=${(e: Event) => {
                      const val = parseFloat((e.target as HTMLInputElement).value);
                      if (!Number.isNaN(val)) {
                        this.level = val;
                        this._host.requestUpdate();
                      }
                    }}
                    min=${options.levelMin ?? 0}
                    max=${options.levelMax ?? 100}
                    step=${options.levelStep ?? 1}
                  />
                </div>
              `
            : nothing}

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${options.feedback.pending}
              @click=${() => {
                options.feedback.run(() =>
                  options.onSubmit({
                    minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
                    action: this.action,
                    mode: this.mode,
                    level: this.level,
                    temperature: this.temperature,
                  }),
                );
              }}
            >
              Schedule Action
            </button>
            <button
              type="button"
              class="schedule-btn-secondary"
              @click=${() => this.closeDialog()}
            >
              Close
            </button>
          </div>

          ${options.feedback.error
            ? html`<div class="schedule-error" role="alert">Failed to schedule action</div>`
            : nothing}
        </div>
      </div>
    `;
  }
}

export function isSchedulableDomain(domain: string): boolean {
  return [
    'light',
    'switch',
    'fan',
    'climate',
    'water_heater',
    'cover',
    'media_player',
    'input_boolean',
    'lock',
    'humidifier',
    'siren',
    'valve',
  ].includes(domain);
}
