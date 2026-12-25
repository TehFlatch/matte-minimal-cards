import { LitElement, html, nothing } from 'lit';
import type { HassEntity, HomeAssistant } from '../types';
import type { ServiceFeedbackController } from './feedback';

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
  timerEntity?: string;
  alwaysShowControls?: boolean;
  legacyZoneInput?: {
    value: string;
    onInput: (value: string) => void;
  };
  customError?: string | null;
  customHint?: string | null;
  submitDisabled?: boolean;
  onClose?: () => void;
  onSubmit: (state: ScheduleTimerState) => Promise<void> | void;
}

export interface ScheduleHelperConfig {
  timer_entity?: string;
  mode_helper?: string;
  temp_helper?: string;
  fan_helper?: string;
  script_entity?: string;
}

export interface ResolvedHvacHelpers {
  mode: 'explicit' | 'script' | 'legacy' | 'none';
  timerEntity?: string;
  modeHelper?: string;
  tempHelper?: string;
  fanHelper?: string;
  scriptEntity?: string;
  legacyZone?: string;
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
export function buildScheduleAutomationConfig(options: {
  automationId: string;
  timerEntityId: string;
  targetEntityId: string;
  aliasName?: string;
  steps: BackendActionStep[];
  haVersion?: string;
}): Record<string, any> {
  const { timerEntityId, targetEntityId, aliasName, steps, haVersion } = options;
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

  const formattedActions = steps.map((step) => {
    const entry: Record<string, any> = { action: step.action };
    if (step.target && Object.keys(step.target).length > 0) {
      entry.target = step.target;
    }
    if (step.data && Object.keys(step.data).length > 0) {
      entry.data = step.data;
    }
    return entry;
  });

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
      actions: formattedActions,
    };
  }

  return {
    ...base,
    trigger: [triggerObj],
    condition: [],
    action: formattedActions,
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
 * Trims an optional `timer_entity` string and returns it only if it exists as an own property in `hass.states`.
 */
export function resolveHaTimerEntity(
  hass: HomeAssistant | undefined,
  timerEntity?: string,
): string | null {
  const cleanEntity = trimOptional(timerEntity);
  return hasStateEntity(hass, cleanEntity) ? cleanEntity : null;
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

/**
 * Returns true if any explicit HVAC schedule helper field is configured.
 */
export function hasExplicitHvacHelpers(cfg: ScheduleHelperConfig): boolean {
  return Boolean(
    trimOptional(cfg.timer_entity) ||
      trimOptional(cfg.mode_helper) ||
      trimOptional(cfg.temp_helper) ||
      trimOptional(cfg.fan_helper) ||
      trimOptional(cfg.script_entity),
  );
}

/**
 * Resolves HVAC schedule helpers with explicit config taking precedence and never guessing unset siblings.
 * Falls back to legacy `<zone>_ac_*` slugs only when no explicit field is set and matching entities exist in `hass.states`.
 */
export function resolveHvacHelpers(
  cfg: ScheduleHelperConfig,
  hass: HomeAssistant | undefined,
  fallbackZone: string,
): ResolvedHvacHelpers {
  const scriptEntity = trimOptional(cfg.script_entity);
  const timerEntity = trimOptional(cfg.timer_entity);
  if (scriptEntity) {
    const resolved: ResolvedHvacHelpers = { mode: 'script', scriptEntity };
    if (timerEntity) resolved.timerEntity = timerEntity;
    return resolved;
  }

  const modeHelper = trimOptional(cfg.mode_helper);
  const tempHelper = trimOptional(cfg.temp_helper);
  const fanHelper = trimOptional(cfg.fan_helper);
  if (timerEntity || modeHelper || tempHelper || fanHelper) {
    const resolved: ResolvedHvacHelpers = { mode: 'explicit' };
    if (timerEntity) resolved.timerEntity = timerEntity;
    if (modeHelper) resolved.modeHelper = modeHelper;
    if (tempHelper) resolved.tempHelper = tempHelper;
    if (fanHelper) resolved.fanHelper = fanHelper;
    return resolved;
  }

  const zone = trimOptional(fallbackZone);
  if (zone && hass?.states) {
    const legacyTimer = `timer.${zone}_ac_delay`;
    const legacyMode = `input_select.${zone}_ac_queued_mode`;
    const legacyTemp = `input_number.${zone}_ac_queued_temp`;
    const legacyFan = `input_select.${zone}_ac_queued_fan`;
    const resolved: ResolvedHvacHelpers = { mode: 'legacy', legacyZone: zone };
    let found = false;
    if (hasStateEntity(hass, legacyTimer)) {
      resolved.timerEntity = legacyTimer;
      found = true;
    }
    if (hasStateEntity(hass, legacyMode)) {
      resolved.modeHelper = legacyMode;
      found = true;
    }
    if (hasStateEntity(hass, legacyTemp)) {
      resolved.tempHelper = legacyTemp;
      found = true;
    }
    if (hasStateEntity(hass, legacyFan)) {
      resolved.fanHelper = legacyFan;
      found = true;
    }
    if (found) return resolved;
  }

  return { mode: 'none' };
}

/**
 * Returns the shared `ha-form` schema field for configuring an optional HA `timer.*` entity.
 */
export function getScheduleHelperSchema() {
  return {
    name: 'timer_entity',
    selector: { entity: { domain: 'timer' } },
  };
}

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

  private _resolveActiveHaTimerId(
    hass?: HomeAssistant,
    explicitTimerEntity?: string,
    targetEntityId?: string,
  ): string | null {
    const cleanExplicit = trimOptional(explicitTimerEntity);
    if (hasStateEntity(hass, cleanExplicit)) {
      return cleanExplicit;
    }
    const cleanTarget = trimOptional(targetEntityId);
    if (cleanTarget) {
      const { timerEntityId } = getAutoScheduleIds(cleanTarget);
      if (hasStateEntity(hass, timerEntityId)) {
        return timerEntityId;
      }
    }
    return null;
  }

  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(
    hass?: HomeAssistant,
    timerEntity?: string,
    targetEntityId?: string,
  ): void {
    const activeTimerId = this._resolveActiveHaTimerId(hass, timerEntity, targetEntityId);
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

  /** Returns remaining countdown from an HA timer entity (explicit or auto-managed) when active, else from the local browser timer. */
  getRemaining(
    hass?: HomeAssistant,
    timerEntity?: string,
    targetEntityId?: string,
  ): string | null {
    const cleanExplicit = trimOptional(timerEntity);
    if (hasStateEntity(hass, cleanExplicit)) {
      return getHaTimerRemaining(hass!.states[cleanExplicit]);
    }
    const cleanTarget = trimOptional(targetEntityId);
    if (cleanTarget) {
      const { timerEntityId } = getAutoScheduleIds(cleanTarget);
      if (hasStateEntity(hass, timerEntityId)) {
        const haRemaining = getHaTimerRemaining(hass!.states[timerEntityId]);
        if (haRemaining) return haRemaining;
      }
    }
    if (!this.active) return null;
    return formatRemaining(this.active.expiresAt - Date.now());
  }

  /** Starts a native HA `timer.*` entity via `timer.start` with `HH:MM:SS` duration and `target: { entity_id }`. */
  startHaTimer(
    hass: HomeAssistant,
    timerEntity: string,
    minutes: number,
    feedback: ServiceFeedbackController,
    onSuccess?: () => void,
  ): void {
    this.clear();
    const clamped = Math.min(480, Math.max(1, Math.round(Number(minutes)) || 30));
    const duration = formatTimerDuration(clamped);
    const exec = () => {
      const res = hass.callService(
        'timer',
        'start',
        { duration },
        { entity_id: timerEntity },
      );
      if (res && typeof (res as Promise<any>).then === 'function') {
        return (res as Promise<any>).then(
          () => {
            this.closeDialog();
            onSuccess?.();
          },
          (err) => {
            this._host.requestUpdate();
            throw err;
          },
        );
      }
      this.closeDialog();
      onSuccess?.();
      return res;
    };
    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = exec();
      return;
    }
    feedback.run(exec);
  }

  /**
   * Schedules a delayed action using Home Assistant's built-in backend (`timer/create` + `config/automation/config` + `timer.start`)
   * when supported, gracefully falling back to the in-browser timer if unavailable or unauthorized.
   */
  scheduleWithBackend(options: {
    hass: HomeAssistant;
    targetEntityId: string;
    aliasName?: string;
    minutes: number;
    label: string;
    steps: BackendActionStep[];
    feedback: ServiceFeedbackController;
    onSuccess?: () => void;
  }): void {
    const { hass, targetEntityId, aliasName, minutes, label, steps, feedback, onSuccess } = options;
    this.clear();
    const clamped = Math.min(480, Math.max(1, Math.round(Number(minutes)) || 30));
    const duration = formatTimerDuration(clamped);

    if (!canUseHaBackend(hass)) {
      this.scheduleDelayed(
        clamped,
        label,
        feedback,
        () => runBackendActionSteps(hass, steps),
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
          () => runBackendActionSteps(hass, steps),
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
    timerEntity?: string,
    feedback?: ServiceFeedbackController,
    targetEntityId?: string,
  ): void => {
    const cleanExplicit = trimOptional(timerEntity);
    let cancelEntityId: string | null = null;
    if (hasStateEntity(hass, cleanExplicit)) {
      cancelEntityId = cleanExplicit;
    } else if (trimOptional(targetEntityId)) {
      const { timerEntityId } = getAutoScheduleIds(targetEntityId!);
      if (hasStateEntity(hass, timerEntityId) && getHaTimerRemaining(hass!.states[timerEntityId])) {
        cancelEntityId = timerEntityId;
      }
    }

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
    timerEntity?: string;
    targetEntityId?: string;
    feedback?: ServiceFeedbackController;
    onOpen: () => void;
  }) {
    const remaining = this.getRemaining(
      options.hass,
      options.timerEntity,
      options.targetEntityId,
    );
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
            if (!options.disabled) {
              this.cancelActive(
                options.hass,
                options.timerEntity,
                options.feedback,
                options.targetEntityId,
              );
            }
          }}
        >
          <ha-icon .icon=${'mdi:close'}></ha-icon>
        </button>
      </span>
    `;
  }

  renderDialog(options: ScheduleDialogOptions) {
    if (!this.open) return nothing;

    const cleanTimerEntity = trimOptional(options.timerEntity);
    const usesManualHaTimer =
      hasStateEntity(options.hass, cleanTimerEntity) && !options.alwaysShowControls;
    const targetEntityId = trimOptional(options.targetEntityId) || options.entity?.entity_id;
    const autoIds = targetEntityId ? getAutoScheduleIds(targetEntityId) : null;
    const hasAutoHaTimer = Boolean(autoIds && hasStateEntity(options.hass, autoIds.timerEntityId));
    const backendReady = Boolean(!usesManualHaTimer && targetEntityId && canUseHaBackend(options.hass));

    const actions = usesManualHaTimer ? [] : options.actions || [];
    const modes = options.modes || [];
    const showLevel =
      !usesManualHaTimer &&
      Boolean(options.levelLabel) &&
      (!options.showLevelForActions || options.showLevelForActions.includes(this.action));
    const showMode =
      !usesManualHaTimer &&
      Boolean(options.modeLabel) &&
      modes.length > 0 &&
      (!options.showModeForActions || options.showModeForActions.includes(this.action));
    const showTemp =
      !usesManualHaTimer &&
      Boolean(options.tempLabel) &&
      (!options.showTempForActions || options.showTempForActions.includes(this.action));

    const remaining = this.getRemaining(options.hass, cleanTimerEntity, targetEntityId);
    const activeHaTimerId = hasStateEntity(options.hass, cleanTimerEntity)
      ? cleanTimerEntity
      : hasAutoHaTimer && autoIds && getHaTimerRemaining(options.hass.states[autoIds.timerEntityId])
        ? autoIds.timerEntityId
        : null;

    const title = options.title || 'Schedule Action';
    const close = () => {
      this.closeDialog();
      options.onClose?.();
    };

    const hintMode = usesManualHaTimer
      ? 'ha'
      : backendReady
        ? 'ha-backend'
        : 'browser';
    const hintText =
      options.customHint ??
      (usesManualHaTimer
        ? `Starts ${cleanTimerEntity} for cross-device countdowns. Configure an HA automation on timer.finished to execute the action.`
        : backendReady
          ? 'Synced via Home Assistant timer & automation (persists across reloads & devices).'
          : 'Countdown runs in this browser tab only. Configure a Timer Entity or use an admin account for persistent cross-device countdowns.');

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
            if (e.key === 'Escape') close();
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

          ${remaining && (activeHaTimerId || this.active)
            ? html`
                <div class="schedule-active-banner" role="status">
                  <span>
                    Active:
                    ${activeHaTimerId ? activeHaTimerId : this.active!.label}
                    in ${remaining}
                  </span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${() =>
                      this.cancelActive(
                        options.hass,
                        cleanTimerEntity,
                        options.feedback,
                        targetEntityId,
                      )}
                  >
                    Cancel Timer
                  </button>
                </div>
              `
            : nothing}

          ${options.legacyZoneInput
            ? html`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">Zone</label>
                  <input
                    type="text"
                    class="schedule-form-input"
                    .value=${options.legacyZoneInput.value}
                    @input=${(e: Event) =>
                      options.legacyZoneInput!.onInput((e.target as HTMLInputElement).value)}
                    placeholder="e.g., living_room"
                  />
                  <div class="schedule-form-hint">Enter zone slug matching your helper names</div>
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
                  <label class="schedule-form-label">${options.actionLabel || 'Action'}</label>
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

          <div class="schedule-form-hint" data-timer-mode=${hintMode}>
            ${hintText}
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${options.feedback.isInFlight || Boolean(options.submitDisabled)}
              @click=${() => {
                if (options.feedback.isInFlight || options.submitDisabled) return;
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
              ${usesManualHaTimer ? 'Start Timer' : 'Schedule Action'}
            </button>
            <button
              type="button"
              class="schedule-btn-secondary"
              @click=${close}
            >
              Close
            </button>
          </div>

          ${options.customError
            ? html`<div class="schedule-error" role="alert">${options.customError}</div>`
            : options.feedback.error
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
