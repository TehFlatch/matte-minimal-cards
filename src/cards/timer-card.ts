import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant } from "../types";
import { defineCustomElement } from "../utils/entities";
import { ServiceFeedbackController } from "../utils/feedback";
import { emitConfigChanged } from "../utils/editor";

/**
 * Timer settings card - provides a dialog/modal for scheduling HVAC actions
 * with configurable delay, mode, temperature, and fan settings.
 */
@customElement("matte-timer-card")
export class MatteTimerCard extends LitElement {
  declare hass: HomeAssistant;
  declare private _config: MatteTimerCardConfig;
  declare private _dialogOpen: boolean;
  declare private _minutes: number;
  declare private _hvacMode: string;
  declare private _temperature: number;
  declare private _fanMode: string;
  declare private _zone: string;

  constructor() {
    super();
    this._dialogOpen = false;
    this._minutes = 30;
    this._hvacMode = "off";
    this._temperature = 21;
    this._fanMode = "auto";
    this._zone = "";
  }

  private _feedback = new ServiceFeedbackController(this);

  static get styles() {
    return css`
      :host {
        display: block;
        --mm-card-padding: 16px;
        --mm-card-radius: 12px;
        --mm-bg-color: var(--ha-card-background);
        --mm-text-primary: var(--primary-text-color);
        --mm-text-secondary: var(--secondary-text-color);
        --mm-accent-color: var(--accent-color);
        --mm-border-color: var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .card {
        padding: var(--mm-card-padding);
        border-radius: var(--mm-card-radius);
        background: var(--mm-bg-color);
        cursor: pointer;
        transition: box-shadow 0.2s ease;
      }

      .card:hover {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .card-title {
        font-size: 18px;
        font-weight: 500;
        color: var(--mm-text-primary);
        margin: 0;
      }

      .card-subtitle {
        font-size: 13px;
        color: var(--mm-text-secondary);
        margin-top: 4px;
      }

      .timer-icon {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--mm-accent-color);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
      }

      .dialog-container {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .dialog {
        background: var(--mm-bg-color);
        border-radius: 16px;
        padding: 24px;
        width: 90%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      .dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--mm-border-color);
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 600;
        color: var(--mm-text-primary);
        margin: 0;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 24px;
        color: var(--mm-text-secondary);
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        transition: background 0.2s;
      }

      .close-btn:hover {
        background: rgba(0, 0, 0, 0.1);
      }

      .form-group {
        margin-bottom: 20px;
      }

      .form-label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-text-secondary);
        margin-bottom: 8px;
        text-transform: capitalize;
      }

      .form-input {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--mm-border-color);
        border-radius: 8px;
        font-size: 16px;
        background: var(--mm-bg-color);
        color: var(--mm-text-primary);
        transition: border-color 0.2s;
      }

      .form-input:focus {
        outline: none;
        border-color: var(--mm-accent-color);
      }

      .form-select {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--mm-border-color);
        border-radius: 8px;
        font-size: 16px;
        background: var(--mm-bg-color);
        color: var(--mm-text-primary);
        cursor: pointer;
      }

      .form-select:focus {
        outline: none;
        border-color: var(--mm-accent-color);
      }

      .form-hint {
        font-size: 12px;
        color: var(--mm-text-secondary);
        margin-top: 6px;
      }

      .action-buttons {
        display: flex;
        gap: 12px;
        margin-top: 24px;
      }

      .btn {
        flex: 1;
        padding: 14px 20px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }

      .btn-primary {
        background: var(--mm-accent-color);
        color: white;
      }

      .btn-primary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }

      .btn-secondary {
        background: transparent;
        color: var(--mm-text-secondary);
        border: 1px solid var(--mm-border-color);
      }

      .btn-secondary:hover {
        background: rgba(0, 0, 0, 0.05);
      }

      .loading {
        opacity: 0.6;
        pointer-events: none;
      }

      .error {
        color: #d32f2f;
        font-size: 13px;
        margin-top: 8px;
      }
    `;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._config && this._config.entity) {
      this._zone = this._config.entity;
    }
  }

  render() {
    return html`
      <div class="card" @click=${this._openDialog}>
        <div class="card-header">
          <div>
            <h2 class="card-title">${this._config.name || "Timer Settings"}</h2>
            <p class="card-subtitle">Schedule HVAC action</p>
          </div>
          <div class="timer-icon">⏱️</div>
        </div>
      </div>

      ${this._dialogOpen ? this._renderDialog() : nothing}
    `;
  }

  private _openDialog() {
    this._dialogOpen = true;
    // Load current values from entities if available
    if (this.hass && this._config.entity) {
      const zone = this._config.entity;
      const tempEntity = this.hass.states[`input_number.${zone}_ac_queued_temp`];
      const fanEntity = this.hass.states[`input_select.${zone}_ac_queued_fan`];
      const modeEntity = this.hass.states[`input_select.${zone}_ac_queued_mode`];

      if (tempEntity?.state) {
        this._temperature = parseFloat(tempEntity.state);
      }
      if (fanEntity?.state) {
        this._fanMode = fanEntity.state;
      }
      if (modeEntity?.state) {
        this._hvacMode = modeEntity.state;
      }
    }
  }

  private _renderDialog() {
    return html`
      <div class="dialog-container" @click=${this._closeDialog}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <h2 class="dialog-title">Schedule HVAC Action</h2>
            <button class="close-btn" @click=${this._closeDialog}>×</button>
          </div>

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

          <div class="form-group">
            <label class="form-label">Delay (minutes)</label>
            <input
              type="number"
              class="form-input"
              .value=${this._minutes}
              @input=${(e: Event) => {
                this._minutes = parseFloat((e.target as HTMLInputElement).value) || 0;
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
              .value=${this._hvacMode}
              @change=${(e: Event) => {
                this._hvacMode = (e.target as HTMLSelectElement).value;
              }}
            >
              <option value="off">off</option>
              <option value="heat">heat</option>
              <option value="cool">cool</option>
              <option value="dry">dry</option>
              <option value="fan_only">fan_only</option>
              <option value="auto">auto</option>
            </select>
            <div class="form-hint">Target HVAC mode</div>
          </div>

          <div class="form-group">
            <label class="form-label">Temperature (°C)</label>
            <input
              type="number"
              class="form-input"
              .value=${this._temperature}
              @input=${(e: Event) => {
                this._temperature = parseFloat((e.target as HTMLInputElement).value) || 21;
              }}
              min="16"
              max="30"
              step="0.5"
            />
            <div class="form-hint">Target temperature (ignored when mode is off)</div>
          </div>

          <div class="form-group">
            <label class="form-label">Fan Mode</label>
            <select
              class="form-select"
              .value=${this._fanMode}
              @change=${(e: Event) => {
                this._fanMode = (e.target as HTMLSelectElement).value;
              }}
            >
              <option value="auto">auto</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
            <div class="form-hint">Optional fan mode (ignored when mode is off)</div>
          </div>

          <div class="action-buttons">
            <button
              class="btn btn-primary"
              @click=${this._executeTimer}
              ?class.loading=${this._feedback.pending}
            >
              Schedule Action
            </button>
            <button class="btn btn-secondary" @click=${this._closeDialog}>
              Cancel
            </button>
          </div>

          ${this._feedback.error ? html`<div class="error">Failed to schedule action</div>` : nothing}
        </div>
      </div>
    `;
  }

  private _closeDialog() {
    this._dialogOpen = false;
  }

  private async _executeTimer() {
    if (!this.hass || !this._config.entity) return;

    const zone = this._zone || this._config.entity;
    const minutes = this._minutes;
    const hvacMode = this._hvacMode;
    const temperature = this._temperature;
    const fanMode = this._fanMode;

    // Set input entities
    try {
      await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${zone}_ac_queued_mode`,
        option: hvacMode,
      });

      if (hvacMode !== "off" && temperature) {
        await this.hass.callService("input_number", "set_value", {
          entity_id: `input_number.${zone}_ac_queued_temp`,
          value: temperature,
        });
      }

      if (hvacMode !== "off" && fanMode) {
        await this.hass.callService("input_select", "select_option", {
          entity_id: `input_select.${zone}_ac_queued_fan`,
          option: fanMode,
        });
      }

      // Start timer
      await this.hass.callService("timer", "start", {
        entity_id: `timer.${zone}_ac_delay`,
        duration: minutes * 60,
      });

      this._feedback.clear();
      this._closeDialog();
    } catch (error) {
      this._feedback.error = true;
      console.error("Failed to execute timer:", error);
    }
  }

  protected updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);
    if (changedProperties.has("_config")) {
      const config = changedProperties.get("_config");
      if (config && (config as MatteTimerCardConfig).entity) {
        this._zone = (config as MatteTimerCardConfig).entity!;
      }
    }
  }

  static getConfigElement() {
    return document.createElement('matte-timer-card-editor');
  }
}

export interface MatteTimerCardConfig {
  type: string;
  entity: string;
  name?: string;
}

// Editor element for configuration
class MatteTimerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteTimerCardConfig;

  constructor() {
    super();
    this._config = { type: 'matte-timer-card', entity: '' };
  }

  setConfig(config: MatteTimerCardConfig) {
    this._config = config;
  }

  render() {
    return html`
      <ha-form-group>
        <ha-textfield
          label="Entity"
          .value=${this._config.entity || ''}
          @input=${(e: Event) => {
            const target = e.target as HTMLInputElement;
            this._config = { ...this._config, entity: target.value };
            emitConfigChanged(this, this._config);
          }}
        ></ha-textfield>
      </ha-form-group>
    `;
  }
}

defineCustomElement('matte-timer-card-editor', MatteTimerCardEditor);

// Register the custom element
defineCustomElement("matte-timer-card", MatteTimerCard);
