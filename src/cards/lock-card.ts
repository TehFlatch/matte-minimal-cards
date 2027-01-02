import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { matteTokens } from '../styles/tokens';
import { scheduleDialogStyles } from '../styles/shared';
import {
  accentTextColor,
  ACCENTS,
  ActionConfig,
  activeIconStyle,
  fireMoreInfo,
  HomeAssistant,
  parseRgb,
  SecondaryInfoMode,
} from '../types';
import {
  ActionGestureController,
  executeAction,
  fireHaptic,
  formatSecondaryInfo,
  hasAction,
} from '../utils/actions';
import {
  RelativeTimeTicker,
  renderMissingEntity,
  ServiceFeedbackController,
} from '../utils/feedback';
import {
  getAutoScheduleIds,
  getDomainScheduleConfig,
  ScheduleTimerController,
} from '../utils/schedule';
import {
  capitalizeState,
  defineCustomElement,
  getLockAccentKey,
  getOpeningIcon,
  isEntityUnavailable,
  resolveEntityIcon,
  shouldUpdateForHass,
} from '../utils/entities';
import {
  expandableSection,
  gridRow,
  interactionsSection,
  makeHelperComputer,
  makeLabelComputer,
  SECONDARY_INFO_OPTIONS,
} from '../utils/editor';

export interface MatteLockCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  battery_entity?: string;
  door_entity?: string;
  confirm_actions?: boolean;
  show_schedule?: boolean;
  schedule_notify_service?: string;
  secondary_info?: SecondaryInfoMode;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const FALLBACK_GREEN_RGB: [number, number, number] = [52, 211, 153];
const FALLBACK_AMBER_RGB: [number, number, number] = [245, 158, 11];
const FALLBACK_RED_RGB: [number, number, number] = [248, 113, 113];

function fallbackRgbFor(key: 'green' | 'amber' | 'red'): [number, number, number] {
  if (key === 'green') return FALLBACK_GREEN_RGB;
  if (key === 'amber') return FALLBACK_AMBER_RGB;
  return FALLBACK_RED_RGB;
}

/** Dedicated minimalist matte card for Home Assistant `lock` entities. */
export class MatteLockCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass: HomeAssistant;
  declare private _config: MatteLockCardConfig;

  private _ticker = new RelativeTimeTicker(this);
  private _feedback = new ServiceFeedbackController(this);
  private _schedule = new ScheduleTimerController(this);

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

  static styles = [
    matteTokens,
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
      .header.interactive:active .icon-circle {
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
          border-color var(--mm-dur-glow) var(--mm-ease),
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
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .action-btn {
        appearance: none;
        font-family: inherit;
        min-height: 40px;
        border-radius: var(--mm-radius-tile);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        color: var(--mm-text);
        font-size: 13px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .action-btn:not(:disabled):active {
        transform: scale(0.97);
      }
      .action-btn:disabled {
        opacity: 0.42;
        cursor: default;
      }
      .meta-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding-block: 4px;
        padding-inline: 8px 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        font-size: 12px;
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        --mdc-icon-size: 13px;
        transition: border-color var(--mm-dur-fast) var(--mm-ease), color var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) and (pointer: fine) {
        .pill:hover {
          border-color: color-mix(in srgb, var(--mm-text) 24%, var(--mm-border));
          color: var(--mm-text);
        }
      }
      .pill:active {
        transform: scale(0.97);
      }
      .pill strong {
        color: var(--mm-text);
        font-weight: 600;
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
    this._ticker.clear();
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    const id = this._config?.entity;
    return shouldUpdateForHass(changedProps, this.hass, [
      id,
      id ? getAutoScheduleIds(id).timerEntityId : undefined,
      this._config?.battery_entity,
      this._config?.door_entity,
    ]);
  }

  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    this._schedule.syncHaTimer(this.hass, this._config?.entity);
  }

  setConfig(config: MatteLockCardConfig) {
    if (!config.entity) throw new Error('Lock entity is required');
    this._config = {
      confirm_actions: true,
      secondary_info: 'state',
      ...config,
    };
    this._ticker.sync(this._config.secondary_info);
  }

  getCardSize(): number {
    return 2;
  }

  getGridOptions() {
    return { columns: 6, rows: 'auto' as const, min_columns: 6 };
  }

  static getStubConfig(): MatteLockCardConfig {
    return {
      type: 'custom:matte-lock-card',
      entity: 'lock.front_door',
      name: 'Front Door',
      confirm_actions: true,
      secondary_info: 'state',
    };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: 'entity',
          required: true,
          selector: { entity: { domain: 'lock' } },
        },
        gridRow(
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ),
        expandableSection('Sensors & Safety', 'mdi:shield-lock-outline', [
          gridRow(
            {
              name: 'battery_entity',
              selector: { entity: { domain: 'sensor', device_class: 'battery' } },
            },
            {
              name: 'door_entity',
              selector: { entity: { domain: 'binary_sensor' } },
            },
          ),
          gridRow(
            { name: 'confirm_actions', selector: { boolean: {} } },
            { name: 'show_schedule', selector: { boolean: {} } },
          ),
        ]),
        expandableSection('Appearance', 'mdi:palette-outline', [
          {
            name: 'secondary_info',
            selector: {
              select: {
                options: SECONDARY_INFO_OPTIONS,
                mode: 'dropdown',
              },
            },
          },
        ]),
        interactionsSection(),
      ],
      computeLabel: makeLabelComputer({
        entity: 'Lock Entity',
        battery_entity: 'Battery Sensor',
        door_entity: 'Door Contact Sensor',
        confirm_actions: 'Confirm Unlock',
        show_schedule: 'Show Schedule Button',
      }),
      computeHelper: makeHelperComputer({
        confirm_actions: 'Shows the inline frosted confirmation prompt before unlocking.',
        show_schedule: 'Displays a timer button to schedule delayed Lock / Unlock actions.',
        battery_entity: 'Optional battery pill shown below the Lock / Unlock buttons.',
        door_entity: 'Optional door contact sensor pill (Open / Closed).',
      }),
    };
  }

  private _callLockService(service: 'lock' | 'unlock', displayName: string) {
    const run = () => {
      this._feedback.callService(
        this.hass,
        'lock',
        service,
        {},
        'medium',
        { entity_id: this._config.entity },
      );
    };

    if (service === 'unlock' && this._config.confirm_actions) {
      this._feedback.requestConfirm(`Unlock ${displayName}?`, run);
      return;
    }

    run();
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const entity = this.hass.states[this._config.entity];
    if (!entity) return renderMissingEntity(this._config.entity);

    const state = entity.state;
    const isUnavailable = isEntityUnavailable(entity);
    const isLocked = state === 'locked';
    const isUnlocked = state === 'unlocked';
    const accentKey = getLockAccentKey(state);
    const accent = ACCENTS[accentKey];
    const accentRgb = parseRgb(accent.hex, fallbackRgbFor(accentKey));

    const name =
      this._config.name || entity.attributes?.friendly_name || this._config.entity;
    const icon = resolveEntityIcon(
      this._config.entity,
      state,
      this._config.icon || entity.attributes?.icon,
      'mdi:lock',
    );
    const stateLabel = isUnavailable ? 'Unavailable' : capitalizeState(state);
    const secMode = this._config.secondary_info;
    const secondaryText = formatSecondaryInfo(entity, secMode, stateLabel);
    const isTimeMode =
      (secMode === 'last-changed' || secMode === 'last-updated') &&
      secondaryText !== stateLabel;

    const activeBtnStyle = (key: 'green' | 'amber' | 'red') => {
      const a = ACCENTS[key];
      return `background:${a.bg};border-color:${a.border};color:${accentTextColor(a.hex)};`;
    };

    const batEntity = this._config.battery_entity
      ? this.hass.states[this._config.battery_entity]
      : undefined;
    const doorEntity = this._config.door_entity
      ? this.hass.states[this._config.door_entity]
      : undefined;
    const hasBat = Boolean(batEntity && !isEntityUnavailable(batEntity));
    const hasDoor = Boolean(doorEntity && !isEntityUnavailable(doorEntity));
    const batPct = hasBat ? Math.round(Number(batEntity!.state)) : NaN;
    const batColor =
      Number.isFinite(batPct) && batPct <= 15
        ? accentTextColor(ACCENTS.red.hex)
        : Number.isFinite(batPct) && batPct <= 35
          ? accentTextColor(ACCENTS.amber.hex)
          : '';
    const doorOpen = hasDoor && (doorEntity!.state === 'on' || doorEntity!.state === 'open');
    const doorLabel = hasDoor ? (doorOpen ? 'Open' : 'Closed') : '';
    const doorIcon = hasDoor
      ? getOpeningIcon(String(doorEntity!.attributes?.device_class || 'door'), doorEntity!.state) ||
        'mdi:door-closed'
      : '';

    const hasHeaderAction =
      hasAction(this._config.tap_action) ||
      hasAction(this._config.hold_action) ||
      hasAction(this._config.double_tap_action) ||
      isUnavailable;

    const domainSchedule = this._config.show_schedule
      ? getDomainScheduleConfig('lock', entity)
      : null;

    const scheduleSubBadge = domainSchedule
      ? this._schedule.renderSubtitleBadge({
          disabled: isUnavailable,
          hass: this.hass,
          targetEntityId: this._config.entity,
          hasPrefix: Boolean(secondaryText),
          onOpen: () =>
            this._schedule.openDialog({
              minutes: 30,
              action: domainSchedule.defaultAction,
            }),
        })
      : nothing;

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
          <div
            class="icon-circle"
            style=${isUnavailable ? '' : activeIconStyle(accentRgb, accent.hex)}
          >
            <ha-icon .icon=${icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title" title=${name}>${name}</div>
            ${secondaryText || scheduleSubBadge !== nothing
              ? html`<div
                  class="sub"
                  style=${!isUnavailable && !isTimeMode ? `color:${accentTextColor(accent.hex)};` : ''}
                >
                  ${secondaryText}${scheduleSubBadge}
                </div>`
              : nothing}
          </div>
          ${domainSchedule
            ? this._schedule.renderButton({
                disabled: isUnavailable,
                hass: this.hass,
                targetEntityId: this._config.entity,
                feedback: this._feedback,
                onOpen: () =>
                  this._schedule.openDialog({
                    minutes: 30,
                    action: domainSchedule.defaultAction,
                  }),
              })
            : nothing}
        </div>

        <div class="actions">
          <button
            type="button"
            class="action-btn"
            ?disabled=${isUnavailable}
            aria-pressed=${isLocked ? 'true' : 'false'}
            style=${!isUnavailable && isLocked ? activeBtnStyle('green') : ''}
            @click=${() => {
              if (!isUnavailable) this._callLockService('lock', name);
            }}
          >
            <ha-icon icon="mdi:lock"></ha-icon>
            <span>Lock</span>
          </button>
          <button
            type="button"
            class="action-btn"
            ?disabled=${isUnavailable}
            aria-pressed=${isUnlocked ? 'true' : 'false'}
            style=${!isUnavailable && isUnlocked ? activeBtnStyle(accentKey) : ''}
            @click=${() => {
              if (!isUnavailable) this._callLockService('unlock', name);
            }}
          >
            <ha-icon icon="mdi:lock-open-variant"></ha-icon>
            <span>Unlock</span>
          </button>
        </div>

        ${hasBat || hasDoor
          ? html`
              <div class="meta-pills">
                ${hasBat
                  ? html`
                      <button
                        type="button"
                        class="pill"
                        style=${batColor ? `color:${batColor};` : ''}
                        @click=${() => {
                          fireHaptic(this, 'light');
                          fireMoreInfo(this, this._config.battery_entity!);
                        }}
                      >
                        <ha-icon icon="mdi:battery"></ha-icon>
                        <strong>${Number.isFinite(batPct) ? `${batPct}%` : batEntity!.state}</strong>
                        <span>Battery</span>
                      </button>
                    `
                  : nothing}
                ${hasDoor
                  ? html`
                      <button
                        type="button"
                        class="pill"
                        style=${doorOpen ? `color:${accentTextColor(ACCENTS.amber.hex)};` : ''}
                        @click=${() => {
                          fireHaptic(this, 'light');
                          fireMoreInfo(this, this._config.door_entity!);
                        }}
                      >
                        <ha-icon icon=${doorIcon}></ha-icon>
                        <span>Door:</span>
                        <strong>${doorLabel}</strong>
                      </button>
                    `
                  : nothing}
              </div>
            `
          : nothing}
      </div>
      ${domainSchedule
        ? this._schedule.renderDialog({
            hass: this.hass,
            entity,
            feedback: this._feedback,
            targetEntityId: this._config.entity,
            title: `Schedule ${name}`,
            actions: domainSchedule.actions,
            onSubmit: ({ minutes, action }) => {
              const { label, step } = domainSchedule.resolveStep(
                action,
                this._config.entity,
              );
              this._schedule.scheduleWithBackend({
                hass: this.hass,
                targetEntityId: this._config.entity,
                aliasName: name,
                notifyService: this._config.schedule_notify_service,
                minutes,
                label,
                feedback: this._feedback,
                steps: [step],
              });
            },
          })
        : nothing}
    `;
  }
}

defineCustomElement('matte-lock-card', MatteLockCard);
