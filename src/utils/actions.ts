import {
  ActionConfig,
  fireMoreInfo,
  HapticType,
  HassEntity,
  HomeAssistant,
  navigateTo,
  SecondaryInfoMode,
} from '../types';

export function fireHaptic(node: HTMLElement, haptic: HapticType = 'light') {
  node.dispatchEvent(
    new CustomEvent('haptic', {
      bubbles: true,
      composed: true,
      detail: haptic,
    }),
  );
}

export function formatRelativeTime(iso?: string): string {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 10) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

export function formatSecondaryInfo(
  entity: HassEntity | undefined,
  mode: SecondaryInfoMode | undefined,
  stateFallback: string,
): string {
  if (mode === 'none') return '';
  if (mode === 'last-changed') {
    return formatRelativeTime(entity?.last_changed) || stateFallback;
  }
  if (mode === 'last-updated') {
    return formatRelativeTime(entity?.last_updated) || stateFallback;
  }
  return stateFallback;
}

export function toggleEntity(
  hass: HomeAssistant,
  entityId: string,
): Promise<void> | void {
  const domain = entityId.split('.')[0];
  const entity = hass.states[entityId];
  if (domain === 'lock') {
    const service = entity?.state === 'locked' ? 'unlock' : 'lock';
    return hass.callService('lock', service, {}, { entity_id: entityId });
  }
  if (domain === 'cover') {
    return hass.callService('cover', 'toggle', {}, { entity_id: entityId });
  }
  if (domain === 'vacuum') {
    const isActive = entity?.state === 'cleaning' || entity?.state === 'returning';
    return hass.callService(
      'vacuum',
      isActive ? 'return_to_base' : 'start',
      {},
      { entity_id: entityId },
    );
  }
  if (domain === 'scene' || domain === 'script') {
    return hass.callService(domain, 'turn_on', {}, { entity_id: entityId });
  }
  if (domain === 'button' || domain === 'input_button') {
    return hass.callService(domain, 'press', {}, { entity_id: entityId });
  }
  if (domain === 'climate' || domain === 'water_heater') {
    const isOff = !entity || entity.state === 'off';
    return hass.callService(
      domain,
      isOff ? 'turn_on' : 'turn_off',
      {},
      { entity_id: entityId },
    );
  }
  if (['light', 'switch', 'fan', 'input_boolean', 'media_player'].includes(domain)) {
    return hass.callService(domain, 'toggle', {}, { entity_id: entityId });
  }
  return hass.callService('homeassistant', 'toggle', {}, { entity_id: entityId });
}

export interface ExecuteActionCallbacks {
  onConfirm?: (text: string, run: () => void) => void;
  onServiceResult?: (result: Promise<any> | void) => void;
  onError?: () => void;
}

export function executeAction(
  node: HTMLElement,
  hass: HomeAssistant,
  actionConfig: ActionConfig | undefined,
  defaultEntityId?: string,
  haptic: HapticType = 'light',
  callbacks?: ExecuteActionCallbacks,
) {
  const cfg = actionConfig;
  if (!cfg || cfg.action === 'none') return;

  const targetEntity = cfg.entity || defaultEntityId;

  const perform = () => {
    switch (cfg.action) {
      case 'more-info':
        if (targetEntity) {
          fireHaptic(node, haptic);
          fireMoreInfo(node, targetEntity);
        }
        break;
      case 'toggle':
        if (targetEntity) {
          fireHaptic(node, haptic);
          try {
            const res = toggleEntity(hass, targetEntity);
            if (callbacks?.onServiceResult) {
              callbacks.onServiceResult(res);
            } else if (res && typeof res.catch === 'function') {
              res.catch(() => fireHaptic(node, 'warning'));
            }
          } catch {
            callbacks?.onError?.();
            fireHaptic(node, 'warning');
          }
        }
        break;
      case 'navigate':
        if (cfg.navigation_path) {
          fireHaptic(node, haptic);
          navigateTo(cfg.navigation_path);
        }
        break;
      case 'url':
        if (cfg.url_path) {
          fireHaptic(node, haptic);
          window.open(cfg.url_path, '_blank', 'noopener');
        }
        break;
      case 'call-service':
      case 'perform-action': {
        const actionName = cfg.perform_action || cfg.service;
        if (!actionName || !actionName.includes('.')) break;
        const [domain, service] = actionName.split('.', 2);
        const hasExplicitTarget = Boolean(
          cfg.target && Object.keys(cfg.target).length > 0,
        );
        const data: Record<string, any> = {
          ...(cfg.service_data || {}),
          ...(cfg.data || {}),
        };
        const target: Record<string, any> | undefined = hasExplicitTarget
          ? cfg.target
          : !data.entity_id && targetEntity
            ? { entity_id: targetEntity }
            : undefined;
        fireHaptic(node, haptic);
        try {
          const res =
            target !== undefined
              ? hass.callService(domain, service, data, target)
              : hass.callService(domain, service, data);
          if (callbacks?.onServiceResult) {
            callbacks.onServiceResult(res);
          } else if (res && typeof res.catch === 'function') {
            res.catch(() => fireHaptic(node, 'warning'));
          }
        } catch {
          callbacks?.onError?.();
          fireHaptic(node, 'warning');
        }
        break;
      }
    }
  };

  if (cfg.confirmation) {
    const promptText =
      typeof cfg.confirmation === 'object' && cfg.confirmation.text
        ? cfg.confirmation.text
        : 'Are you sure you want to perform this action?';
    if (callbacks?.onConfirm) {
      callbacks.onConfirm(promptText, perform);
      return;
    }
    if (!window.confirm(promptText)) return;
  }

  perform();
}

export function hasAction(cfg?: ActionConfig): boolean {
  return Boolean(cfg && cfg.action && cfg.action !== 'none');
}

export interface GestureOptions {
  onTap: () => void;
  onHold?: () => void;
  onDoubleTap?: () => void;
  hasTap?: () => boolean;
  hasHold?: () => boolean;
  hasDoubleTap?: () => boolean;
}

/**
 * Reusable pointer/keyboard gesture controller supporting tap, hold (500ms),
 * optional double-tap, right-click contextmenu, and Enter/Space activation.
 */
export class ActionGestureController {
  private _holdTimer: number | null = null;
  private _tapTimer: number | null = null;
  private _startX = 0;
  private _startY = 0;
  private _held = false;
  private _ignoreNextClick = false;
  private _tapCount = 0;

  constructor(private _opts: GestureOptions) {}

  clear() {
    if (this._holdTimer !== null) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
    if (this._tapTimer !== null) {
      window.clearTimeout(this._tapTimer);
      this._tapTimer = null;
    }
  }

  onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    this._held = false;
    this._startX = e.clientX;
    this._startY = e.clientY;
    if (this._holdTimer !== null) {
      window.clearTimeout(this._holdTimer);
    }
    const canHold = Boolean(
      this._opts.onHold && (this._opts.hasHold ? this._opts.hasHold() : true),
    );
    if (canHold) {
      this._holdTimer = window.setTimeout(() => {
        this._holdTimer = null;
        this._held = true;
        this._ignoreNextClick = true;
        this._tapCount = 0;
        if (this._tapTimer !== null) {
          window.clearTimeout(this._tapTimer);
          this._tapTimer = null;
        }
        this._opts.onHold?.();
      }, 500);
    }
  };

  onPointerMove = (e: PointerEvent) => {
    if (this._holdTimer === null) return;
    if (Math.hypot(e.clientX - this._startX, e.clientY - this._startY) > 10) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
  };

  onPointerCancel = () => {
    if (this._holdTimer !== null) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
  };

  onPointerUp = () => {
    if (this._holdTimer !== null) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
  };

  onClick = (e: Event) => {
    if (this._ignoreNextClick || this._held) {
      this._ignoreNextClick = false;
      this._held = false;
      e.stopPropagation();
      return;
    }

    const canTap = this._opts.hasTap ? this._opts.hasTap() : true;
    const useDouble = Boolean(this._opts.onDoubleTap && this._opts.hasDoubleTap?.());
    if (!canTap && !useDouble) return;
    if (!useDouble) {
      this._opts.onTap();
      return;
    }

    this._tapCount += 1;
    if (this._tapCount === 1) {
      this._tapTimer = window.setTimeout(() => {
        this._tapTimer = null;
        this._tapCount = 0;
        if (canTap) {
          this._opts.onTap();
        }
      }, 240);
    } else if (this._tapCount >= 2) {
      if (this._tapTimer !== null) {
        window.clearTimeout(this._tapTimer);
        this._tapTimer = null;
      }
      this._tapCount = 0;
      this._opts.onDoubleTap?.();
    }
  };

  onContextMenu = (e: Event) => {
    const canHold = Boolean(
      this._opts.onHold && (this._opts.hasHold ? this._opts.hasHold() : true),
    );
    if (!canHold) return;
    e.preventDefault();
    if (this._holdTimer !== null) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
    this._opts.onHold?.();
  };

  onKeyDown = (e: KeyboardEvent) => {
    const canTap = this._opts.hasTap ? this._opts.hasTap() : true;
    if (!canTap) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this._opts.onTap();
    }
  };
}
