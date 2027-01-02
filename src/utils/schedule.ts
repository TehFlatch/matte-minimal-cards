import { LitElement, html, nothing } from 'lit';
import type { HassEntity, HomeAssistant } from '../types';
import type { ServiceFeedbackController } from './feedback';
import { formatDurationMs, formatTimeLeft } from './time';

export { formatDurationMs as formatRemaining };

export interface ScheduleOption {
  value: string;
  label: string;
}

export interface BackendActionStep {
  action: string;
  target?: Record<string, any>;
  data?: Record<string, any>;
}

export interface ScheduleDialogOptions {
  hass: HomeAssistant;
  entity?: HassEntity;
  feedback: ServiceFeedbackController;
  title?: string;
  targetEntityId?: string;
  actionLabel?: string;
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
  onClose?: () => void;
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

function trimOptional(value?: string): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function hasStateEntity(
  hass: HomeAssistant | undefined,
  entityId: string | undefined,
): entityId is string {
  return Boolean(
    entityId &&
      hass?.states &&
      Object.prototype.hasOwnProperty.call(hass.states, entityId) &&
      hass.states[entityId],
  );
}

/**
 * Computes deterministic HA timer & automation identifiers for a target entity.
 */
export function getAutoScheduleIds(entityId: string): {
  slug: string;
  timerId: string;
  timerEntityId: string;
  automationId: string;
} {
  const slug =
    entityId
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'entity';
  const timerId = `matte_schedule_${slug}`;
  return {
    slug,
    timerId,
    timerEntityId: `timer.${timerId}`,
    automationId: `matte_schedule_${slug}`,
  };
}

/**
 * Returns true if `hass` supports built-in HA backend timer/automation provisioning.
 */
export function canUseHaBackend(hass?: HomeAssistant): boolean {
  return Boolean(
    hass &&
      typeof hass.callApi === 'function' &&
      typeof hass.callWS === 'function' &&
      hass.user?.is_admin !== false,
  );
}

function isHaVersionAtLeast(
  version: string | undefined,
  major: number,
  minor: number,
): boolean {
  if (!version || typeof version !== 'string') return true;
  const match = version.trim().match(/^(\d+)\.(\d+)/);
  if (!match) return true;
  const vMajor = Number(match[1]);
  const vMinor = Number(match[2]);
  return vMajor > major || (vMajor === major && vMinor >= minor);
}

/**
 * Builds an HA automation payload triggered when `timerEntityId` finishes.
 */
export function normalizeNotifyService(raw?: string): string | undefined {
  const trimmed = (raw || '').trim();
  if (!trimmed) return undefined;
  return trimmed.includes('.') ? trimmed : `notify.${trimmed}`;
}

export function buildScheduleErrorNotifications(options: {
  targetEntityId: string;
  aliasName?: string;
  message: string;
  notifyService?: string;
}): BackendActionStep[] {
  const { targetEntityId, aliasName, message, notifyService } = options;
  const slug = targetEntityId.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const title = `Matte Schedule Failed: ${aliasName || targetEntityId}`;
  const actions: BackendActionStep[] = [
    {
      action: 'persistent_notification.create',
      data: {
        title,
        message,
        notification_id: `matte_schedule_error_${slug}`,
      },
    },
  ];
  const normalized = normalizeNotifyService(notifyService);
  if (normalized) {
    actions.push({
      action: normalized,
      data: { title, message },
    });
  }
  return actions;
}

export async function sendScheduleErrorNotification(
  hass: HomeAssistant,
  options: {
    targetEntityId: string;
    aliasName?: string;
    message: string;
    notifyService?: string;
  },
): Promise<void> {
  const steps = buildScheduleErrorNotifications(options);
  for (const step of steps) {
    const [domain, service] = step.action.split('.');
    if (!domain || !service) continue;
    try {
      await hass.callService(domain, service, step.data || {});
    } catch {
      // Never mask the original failure with a secondary notification error
    }
  }
}

export function buildScheduleAutomationConfig(options: {
  automationId: string;
  timerEntityId: string;
  targetEntityId: string;
  aliasName?: string;
  actionLabel?: string;
  notifyService?: string;
  steps: BackendActionStep[];
  haVersion?: string;
}): Record<string, any> {
  const {
    timerEntityId,
    targetEntityId,
    aliasName,
    actionLabel,
    notifyService,
    steps,
    haVersion,
  } = options;
  const usePurposeTrigger = isHaVersionAtLeast(haVersion, 2026, 5);
  const usePluralSchema = isHaVersionAtLeast(haVersion, 2024, 10);

  const triggerObj = usePurposeTrigger
    ? {
        trigger: 'timer.finished',
        target: { entity_id: timerEntityId },
      }
    : usePluralSchema
      ? {
          trigger: 'event',
          event_type: 'timer.finished',
          event_data: { entity_id: timerEntityId },
        }
      : {
          platform: 'event',
          event_type: 'timer.finished',
          event_data: { entity_id: timerEntityId },
        };

  const formattedSteps = steps.map((step) => {
    const entry: Record<string, any> = {
      action: step.action,
      continue_on_error: true,
    };
    if (step.target && Object.keys(step.target).length > 0) {
      entry.target = step.target;
    }
    if (step.data && Object.keys(step.data).length > 0) {
      entry.data = step.data;
    }
    return entry;
  });

  const unavailableMsg = actionLabel
    ? `Could not run scheduled action "${actionLabel}" because ${targetEntityId} is unavailable.`
    : `Could not run scheduled action because ${targetEntityId} is unavailable.`;

  const guardedActions: Record<string, any>[] = [
    {
      if: [
        {
          condition: 'template',
          value_template: `{{ states('${targetEntityId}') in ['unavailable', 'unknown'] }}`,
        },
      ],
      then: buildScheduleErrorNotifications({
        targetEntityId,
        aliasName,
        message: unavailableMsg,
        notifyService,
      }),
      else: formattedSteps,
    },
  ];

  const base = {
    alias: `Matte Schedule: ${aliasName || targetEntityId}`,
    description: `Managed by Matte Minimal Cards for ${targetEntityId}`,
    mode: 'restart',
  };

  if (usePluralSchema) {
    return {
      ...base,
      triggers: [triggerObj],
      conditions: [],
      actions: guardedActions,
    };
  }

  return {
    ...base,
    trigger: [triggerObj],
    condition: [],
    action: guardedActions,
  };
}

/**
 * Ensures the deterministic `timer.matte_schedule_<slug>` helper exists in Home Assistant.
 */
export async function ensureBackendTimer(
  hass: HomeAssistant,
  targetEntityId: string,
): Promise<string> {
  const { timerId, timerEntityId } = getAutoScheduleIds(targetEntityId);
  if (hasStateEntity(hass, timerEntityId)) {
    return timerEntityId;
  }

  try {
    const existing = await hass.callWS<Array<{ id?: string }>>({ type: 'timer/list' });
    if (Array.isArray(existing) && existing.some((item) => item?.id === timerId)) {
      return timerEntityId;
    }
  } catch {
    // Fall through and try timer/create directly
  }

  const created = await hass.callWS<{ id?: string }>({
    type: 'timer/create',
    name: timerId,
    icon: 'mdi:timer-outline',
    restore: true,
  });
  return created?.id ? `timer.${created.id}` : timerEntityId;
}

/**
 * Executes a list of BackendActionSteps sequentially via `hass.callService`.
 */
export async function runBackendActionSteps(
  hass: HomeAssistant,
  steps: BackendActionStep[],
): Promise<void> {
  for (const step of steps) {
    const dot = step.action.indexOf('.');
    if (dot <= 0) continue;
    const domain = step.action.slice(0, dot);
    const service = step.action.slice(dot + 1);
    await hass.callService(domain, service, step.data ?? {}, step.target);
  }
}

/**
 * Formats a duration in minutes as an HA-standard `HH:MM:SS` time period string (clamped to >= 1s).
 */
export function formatTimerDuration(minutes: number): string {
  const safeMinutes = Number.isFinite(minutes) ? minutes : 0;
  const totalSec = Math.max(1, Math.round(safeMinutes * 60));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

function formatOptionLabel(value: string): string {
  return value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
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
      return diff > 0 ? formatDurationMs(diff) : '0s';
    }
  }
  return 'active';
}

/**
 * Reusable in-card timer & scheduling controller for controllable Matte cards.
 * Supports built-in Home Assistant backend timers + automations out of the box,
 * explicit HA `timer.*` helpers, and graceful in-browser fallback with live countdowns
 * and cancellation.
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
  private _haTimerActive = false;
  private _inDialogSubmit = false;
  private _dialogSubmitPromise: Promise<any> | void = undefined;
  private _previousFocus: Element | null = null;

  constructor(private _host: LitElement) {}

  /** Clears local browser timeout/interval state only — never cancels HA `timer.*` entities. */
  clear(): void {
    if (this._timeoutId !== null) {
      window.clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
    if (this._tickId !== null) {
      window.clearInterval(this._tickId);
      this._tickId = null;
    }
    this._haTimerActive = false;
    this.active = null;
  }

  openDialog(defaults: Partial<ScheduleTimerState>): void {
    if (!this.open) {
      let prev: Element | null = null;
      try {
        prev = this._host.shadowRoot?.activeElement ?? document.activeElement ?? null;
      } catch {
        prev = document.activeElement ?? null;
      }
      this._previousFocus = prev;
    }
    if (defaults.minutes !== undefined) this.minutes = defaults.minutes;
    if (defaults.action !== undefined) this.action = defaults.action;
    if (defaults.mode !== undefined) this.mode = defaults.mode;
    if (defaults.level !== undefined) this.level = defaults.level;
    if (defaults.temperature !== undefined) this.temperature = defaults.temperature;
    this.open = true;
    this._host.requestUpdate();
    this._host.updateComplete?.then(() => {
      if (!this.open) return;
      const target =
        this._host.shadowRoot?.querySelector<HTMLElement>(
          '.schedule-dialog input[name="schedule_minutes"]',
        ) ??
        this._host.shadowRoot?.querySelector<HTMLElement>(
          '.schedule-dialog .schedule-dialog-close',
        );
      target?.focus();
    });
  }

  closeDialog(): void {
    if (!this.open) return;
    this.open = false;
    this._host.requestUpdate();
    const prev = this._previousFocus as HTMLElement | null;
    this._previousFocus = null;
    if (prev && typeof prev.focus === 'function' && prev.isConnected) {
      queueMicrotask(() => {
        try {
          prev.focus();
        } catch {
          // ignore unfocusable restored targets
        }
      });
    }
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

  private _resolveActiveHaTimerId(
    hass?: HomeAssistant,
    targetEntityId?: string,
  ): string | null {
    const cleanTarget = trimOptional(targetEntityId);
    if (!cleanTarget) return null;
    const { timerEntityId } = getAutoScheduleIds(cleanTarget);
    return hasStateEntity(hass, timerEntityId) ? timerEntityId : null;
  }

  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(hass?: HomeAssistant, targetEntityId?: string): void {
    const activeTimerId = this._resolveActiveHaTimerId(hass, targetEntityId);
    const haActive = Boolean(activeTimerId && getHaTimerRemaining(hass!.states[activeTimerId]));
    this._haTimerActive = haActive;
    const needsTick = (haActive || Boolean(this.active)) && this._host.isConnected;
    if (needsTick) {
      if (this._tickId === null) {
        this._tickId = window.setInterval(() => {
          if (
            !this._haTimerActive &&
            (!this.active || Date.now() >= this.active.expiresAt)
          ) {
            if (this._tickId !== null) {
              window.clearInterval(this._tickId);
              this._tickId = null;
            }
          }
          this._host.requestUpdate();
        }, 1000);
      }
    } else if (this._tickId !== null) {
      window.clearInterval(this._tickId);
      this._tickId = null;
    }
  }

  /** Returns remaining countdown from the auto-managed HA timer entity when active, else from the local browser timer. */
  getRemaining(hass?: HomeAssistant, targetEntityId?: string): string | null {
    const activeTimerId = this._resolveActiveHaTimerId(hass, targetEntityId);
    if (activeTimerId) {
      const haRemaining = getHaTimerRemaining(hass!.states[activeTimerId]);
      if (haRemaining) return haRemaining;
    }
    if (!this.active) return null;
    return formatDurationMs(this.active.expiresAt - Date.now());
  }

  /**
   * Schedules a delayed action using Home Assistant's built-in backend (`timer/create` + `config/automation/config` + `timer.start`)
   * when supported, gracefully falling back to the in-browser timer if unavailable or unauthorized.
   */
  scheduleWithBackend(options: {
    hass: HomeAssistant;
    targetEntityId: string;
    aliasName?: string;
    notifyService?: string;
    minutes: number;
    label: string;
    steps: BackendActionStep[];
    feedback: ServiceFeedbackController;
    onSuccess?: () => void;
  }): void {
    const {
      hass,
      targetEntityId,
      aliasName,
      notifyService,
      minutes,
      label,
      steps,
      feedback,
      onSuccess,
    } = options;
    this.clear();
    const clamped = Math.min(480, Math.max(1, Math.round(Number(minutes)) || 30));
    const duration = formatTimerDuration(clamped);

    const runWithNotify = async () => {
      try {
        await runBackendActionSteps(hass, steps);
      } catch (err) {
        const detail = err instanceof Error ? err.message : String(err || 'Unknown error');
        await sendScheduleErrorNotification(hass, {
          targetEntityId,
          aliasName,
          message: `Could not run scheduled action "${label}" on ${targetEntityId}: ${detail}`,
          notifyService,
        });
        throw err;
      }
    };

    if (!canUseHaBackend(hass)) {
      this.scheduleDelayed(
        clamped,
        label,
        feedback,
        runWithNotify,
        onSuccess,
      );
      return;
    }

    const exec = async () => {
      let timerEntityId: string;
      const { automationId } = getAutoScheduleIds(targetEntityId);

      try {
        timerEntityId = await ensureBackendTimer(hass, targetEntityId);
        const automationPayload = buildScheduleAutomationConfig({
          automationId,
          timerEntityId,
          targetEntityId,
          aliasName,
          actionLabel: label,
          notifyService,
          steps,
          haVersion: hass.config?.version,
        });
        await hass.callApi!('POST', `config/automation/config/${automationId}`, automationPayload);
      } catch {
        // Backend provisioning unavailable (e.g., YAML-only automations or non-admin): fall back cleanly
        this.scheduleDelayed(
          clamped,
          label,
          feedback,
          runWithNotify,
          onSuccess,
        );
        return;
      }

      const autoEntityId = `automation.${automationId}`;
      if (hass.states?.[autoEntityId]?.state === 'off') {
        await hass.callService('automation', 'turn_on', {}, { entity_id: autoEntityId });
      }

      await hass.callService('timer', 'start', { duration }, { entity_id: timerEntityId });
      this.closeDialog();
      onSuccess?.();
    };

    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = exec();
      return;
    }
    feedback.run(exec);
  }

  scheduleDelayed(
    minutes: number,
    label: string,
    feedback: ServiceFeedbackController,
    execute: () => Promise<void> | void,
    onSuccess?: () => void,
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
      if (
        !this._haTimerActive &&
        (!this.active || Date.now() >= this.active.expiresAt)
      ) {
        if (this._tickId !== null) {
          window.clearInterval(this._tickId);
          this._tickId = null;
        }
      }
      this._host.requestUpdate();
    }, 1000);
    this.closeDialog();
    onSuccess?.();
  }

  cancelActive = (
    hass?: HomeAssistant,
    targetEntityId?: string,
    feedback?: ServiceFeedbackController,
  ): void => {
    const activeTimerId = this._resolveActiveHaTimerId(hass, targetEntityId);
    const cancelEntityId =
      activeTimerId && getHaTimerRemaining(hass!.states[activeTimerId])
        ? activeTimerId
        : null;

    if (cancelEntityId) {
      if (feedback) {
        feedback.callService(hass!, 'timer', 'cancel', {}, 'warning', {
          entity_id: cancelEntityId,
        });
      } else {
        try {
          const res = hass!.callService(
            'timer',
            'cancel',
            {},
            { entity_id: cancelEntityId },
          );
          if (res && typeof res.catch === 'function') {
            res.catch(() => this._host.requestUpdate());
          }
        } catch {
          this._host.requestUpdate();
        }
      }
      return;
    }
    this.clear();
    this._host.requestUpdate();
  };

  renderButton(options: {
    disabled?: boolean;
    title?: string;
    hass?: HomeAssistant;
    targetEntityId?: string;
    feedback?: ServiceFeedbackController;
    onOpen: () => void;
  }) {
    const remaining = this.getRemaining(options.hass, options.targetEntityId);
    if (remaining) return nothing;

    const label = options.title || 'Schedule action';

    return html`
      <button
        type="button"
        class="schedule-btn"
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
        <ha-icon .icon=${'mdi:timer-outline'}></ha-icon>
      </button>
    `;
  }

  renderSubtitleBadge(options: {
    disabled?: boolean;
    hass?: HomeAssistant;
    targetEntityId?: string;
    hasPrefix?: boolean;
    onOpen: () => void;
  }) {
    const remaining = this.getRemaining(options.hass, options.targetEntityId);
    if (!remaining) return nothing;

    const label =
      remaining === 'active'
        ? 'Timer active'
        : `Timer active (${formatTimeLeft(remaining)})`;
    const hasPrefix = options.hasPrefix !== false;

    return html`<button
      type="button"
      class="schedule-sub-badge"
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
    >${hasPrefix
      ? html`<span class="schedule-sub-dot" aria-hidden="true">·</span>`
      : nothing}<ha-icon .icon=${'mdi:timer-outline'}></ha-icon><span>${remaining}</span></button>`;
  }

  renderDialog(options: ScheduleDialogOptions) {
    if (!this.open) return nothing;

    const targetEntityId = trimOptional(options.targetEntityId) || options.entity?.entity_id;
    const backendReady = Boolean(targetEntityId && canUseHaBackend(options.hass));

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

    const remaining = this.getRemaining(options.hass, targetEntityId);

    const title = options.title || 'Schedule Action';
    const close = () => {
      this.closeDialog();
      options.onClose?.();
    };

    const selectAllOnFocus = (e: FocusEvent) => {
      const input = e.currentTarget as HTMLInputElement;
      input.dataset.selectAll = '1';
      input.select();
    };
    const keepSelectionOnMouseUp = (e: MouseEvent) => {
      const input = e.currentTarget as HTMLInputElement;
      if (input.dataset.selectAll === '1') {
        delete input.dataset.selectAll;
        e.preventDefault();
      }
    };

    const hintMode = backendReady ? 'ha-backend' : 'browser';
    const hintText = backendReady
      ? 'Synced via Home Assistant timer & automation (persists across reloads & devices).'
      : 'Countdown runs in this browser tab only. Sign in with an admin account for persistent cross-device countdowns.';

    return html`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @click=${(e: Event) => {
          e.stopPropagation();
          close();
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
            if (e.key === 'Escape') {
              e.preventDefault();
              close();
              return;
            }
            if (e.key !== 'Tab') return;
            const dialog = e.currentTarget as HTMLElement | null;
            if (!dialog) return;
            const focusables = Array.from(
              dialog.querySelectorAll<HTMLElement>(
                'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
              ),
            );
            if (focusables.length === 0) return;
            const active = this._host.shadowRoot?.activeElement as HTMLElement | null;
            const idx = active ? focusables.indexOf(active) : -1;
            if (e.shiftKey) {
              if (idx <= 0) {
                e.preventDefault();
                focusables[focusables.length - 1].focus();
              }
            } else if (idx === -1 || idx >= focusables.length - 1) {
              e.preventDefault();
              focusables[0].focus();
            }
          }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${title}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${close}
            >
              <ha-icon .icon=${'mdi:close'}></ha-icon>
            </button>
          </div>

          ${remaining
            ? html`
                <div class="schedule-active-banner" role="status">
                  <span>
                    ${remaining === 'active'
                      ? 'Timer active'
                      : `Timer active · ${formatTimeLeft(remaining)}`}
                  </span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${() =>
                      this.cancelActive(
                        options.hass,
                        targetEntityId,
                        options.feedback,
                      )}
                  >
                    Cancel Timer
                  </button>
                </div>
              `
            : nothing}

          <div class="schedule-form-group">
            <label class="schedule-form-label" for="mm-sched-minutes">Delay (minutes)</label>
            <input
              id="mm-sched-minutes"
              type="number"
              class="schedule-form-input"
              name="schedule_minutes"
              .value=${String(this.minutes)}
              @focus=${selectAllOnFocus}
              @mouseup=${keepSelectionOnMouseUp}
              @input=${(e: Event) => {
                const raw = (e.target as HTMLInputElement).value;
                if (raw.trim() === '') return;
                const val = parseFloat(raw);
                if (!Number.isNaN(val)) {
                  this.minutes = val;
                  this._host.requestUpdate();
                }
              }}
              @blur=${(e: FocusEvent) => {
                const input = e.currentTarget as HTMLInputElement;
                delete input.dataset.selectAll;
                const val = parseFloat(input.value);
                if (Number.isNaN(val)) {
                  input.value = String(this.minutes);
                }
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
                  <label class="schedule-form-label" for="mm-sched-action">${options.actionLabel || 'Action'}</label>
                  <select
                    id="mm-sched-action"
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
                  <label class="schedule-form-label" for="mm-sched-mode">${options.modeLabel}</label>
                  <select
                    id="mm-sched-mode"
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
                  <label class="schedule-form-label" for="mm-sched-temp">${options.tempLabel}</label>
                  <input
                    id="mm-sched-temp"
                    type="number"
                    class="schedule-form-input"
                    name="schedule_temperature"
                    .value=${String(this.temperature)}
                    @focus=${selectAllOnFocus}
                    @mouseup=${keepSelectionOnMouseUp}
                    @input=${(e: Event) => {
                      const raw = (e.target as HTMLInputElement).value;
                      if (raw.trim() === '') return;
                      const val = parseFloat(raw);
                      if (!Number.isNaN(val)) {
                        this.temperature = val;
                        this._host.requestUpdate();
                      }
                    }}
                    @blur=${(e: FocusEvent) => {
                      const input = e.currentTarget as HTMLInputElement;
                      delete input.dataset.selectAll;
                      const val = parseFloat(input.value);
                      if (Number.isNaN(val)) {
                        input.value = String(this.temperature);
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
                  <label class="schedule-form-label" for="mm-sched-level">${options.levelLabel}</label>
                  <input
                    id="mm-sched-level"
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @focus=${selectAllOnFocus}
                    @mouseup=${keepSelectionOnMouseUp}
                    @input=${(e: Event) => {
                      const raw = (e.target as HTMLInputElement).value;
                      if (raw.trim() === '') return;
                      const val = parseFloat(raw);
                      if (!Number.isNaN(val)) {
                        this.level = val;
                        this._host.requestUpdate();
                      }
                    }}
                    @blur=${(e: FocusEvent) => {
                      const input = e.currentTarget as HTMLInputElement;
                      delete input.dataset.selectAll;
                      const val = parseFloat(input.value);
                      if (Number.isNaN(val)) {
                        input.value = String(this.level);
                      }
                    }}
                    min=${options.levelMin ?? 0}
                    max=${options.levelMax ?? 100}
                    step=${options.levelStep ?? 1}
                  />
                </div>
              `
            : nothing}

          <div class="schedule-form-hint" data-timer-mode=${hintMode}>
            ${hintText}
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${options.feedback.isInFlight}
              @click=${() => {
                if (options.feedback.isInFlight) return;
                this._inDialogSubmit = true;
                this._dialogSubmitPromise = undefined;
                try {
                  const res = options.onSubmit({
                    minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
                    action: this.action,
                    mode: this.mode,
                    level: this.level,
                    temperature: this.temperature,
                  });
                  options.feedback.track(this._dialogSubmitPromise ?? res);
                } catch {
                  options.feedback.triggerError();
                } finally {
                  this._inDialogSubmit = false;
                  this._dialogSubmitPromise = undefined;
                }
              }}
            >
              Schedule Action
            </button>
            <button
              type="button"
              class="schedule-btn-secondary"
              @click=${close}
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

export interface DomainScheduleConfig {
  actions: ScheduleOption[];
  defaultAction: string;
  resolveStep: (
    action: string,
    entityId: string,
  ) => { label: string; step: BackendActionStep };
}

/**
 * Returns domain-appropriate schedule actions, default action, and backend service
 * step resolver for any domain in `isSchedulableDomain`.
 */
export function getDomainScheduleConfig(
  domain: string,
  entity: HassEntity,
): DomainScheduleConfig {
  const sf = Number(entity.attributes?.supported_features) || 0;

  if (domain === 'lock') {
    const actions: ScheduleOption[] = [
      { value: 'lock', label: 'Lock' },
      { value: 'unlock', label: 'Unlock' },
    ];
    if (sf & 1) {
      actions.push({ value: 'open', label: 'Open' });
    }
    return {
      actions,
      defaultAction: entity.state === 'locked' ? 'unlock' : 'lock',
      resolveStep: (action, entityId) => {
        const svc = action === 'unlock' || action === 'open' ? action : 'lock';
        const label =
          svc === 'unlock' ? 'Unlock' : svc === 'open' ? 'Open' : 'Lock';
        return {
          label,
          step: { action: `lock.${svc}`, target: { entity_id: entityId } },
        };
      },
    };
  }

  if (domain === 'valve') {
    const isOpen = entity.state === 'open' || entity.state === 'opening';
    return {
      actions: [
        { value: 'close_valve', label: 'Close' },
        { value: 'open_valve', label: 'Open' },
        { value: 'toggle', label: 'Toggle' },
      ],
      defaultAction: isOpen ? 'close_valve' : 'open_valve',
      resolveStep: (action, entityId) => {
        const svc =
          action === 'open_valve' || action === 'toggle'
            ? action
            : 'close_valve';
        const label =
          svc === 'open_valve'
            ? 'Open'
            : svc === 'toggle'
              ? 'Toggle'
              : 'Close';
        return {
          label,
          step: { action: `valve.${svc}`, target: { entity_id: entityId } },
        };
      },
    };
  }

  if (domain === 'cover') {
    const isOpen = entity.state === 'open' || entity.state === 'opening';
    return {
      actions: [
        { value: 'close_cover', label: 'Close' },
        { value: 'open_cover', label: 'Open' },
        { value: 'toggle', label: 'Toggle' },
      ],
      defaultAction: isOpen ? 'close_cover' : 'open_cover',
      resolveStep: (action, entityId) => {
        const svc =
          action === 'open_cover' || action === 'toggle'
            ? action
            : 'close_cover';
        const label =
          svc === 'open_cover'
            ? 'Open'
            : svc === 'toggle'
              ? 'Toggle'
              : 'Close';
        return {
          label,
          step: { action: `cover.${svc}`, target: { entity_id: entityId } },
        };
      },
    };
  }

  const isOn =
    entity.state !== 'off' &&
    entity.state !== 'idle' &&
    entity.state !== 'standby' &&
    entity.state !== 'unavailable' &&
    entity.state !== 'unknown';

  return {
    actions: [
      { value: 'turn_off', label: 'Turn Off' },
      { value: 'turn_on', label: 'Turn On' },
      { value: 'toggle', label: 'Toggle' },
    ],
    defaultAction: isOn ? 'turn_off' : 'turn_on',
    resolveStep: (action, entityId) => {
      const svc =
        action === 'turn_on' || action === 'toggle' ? action : 'turn_off';
      const label =
        svc === 'turn_on'
          ? 'Turn on'
          : svc === 'toggle'
            ? 'Toggle'
            : 'Turn off';
      return {
        label,
        step: {
          action: `homeassistant.${svc}`,
          target: { entity_id: entityId },
        },
      };
    },
  };
}
