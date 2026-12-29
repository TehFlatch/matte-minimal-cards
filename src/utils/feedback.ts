import { LitElement, html } from 'lit';
import type { HapticType, HomeAssistant, SecondaryInfoMode } from '../types';
import { fireHaptic } from './actions';

export interface ConfirmPrompt {
  text: string;
  onConfirm: () => void;
}

/**
 * Renders a compact matte placeholder when a configured entity is missing from hass.states.
 */
export function renderMissingEntity(entityId: string, label = 'Entity not found') {
  const safeId = entityId || 'No entity configured';
  return html`
    <div class="mm-missing" role="status" aria-live="polite" title=${safeId}>
      <div class="mm-missing-icon">
        <ha-icon icon="mdi:help-circle-outline"></ha-icon>
      </div>
      <div class="mm-missing-text">
        <div class="mm-missing-title">${label}</div>
        <div class="mm-missing-id">${safeId}</div>
      </div>
    </div>
  `;
}

/**
 * Lightweight feedback helper for service calls (pending pulse, error shake,
 * and non-blocking inline matte confirmation prompt).
 */
export class ServiceFeedbackController {
  pending = false;
  error = false;
  confirmPrompt: ConfirmPrompt | null = null;
  private _pendingCount = 0;
  private _errorTimer: number | null = null;
  private _pendingTimer: number | null = null;

  constructor(private _host: LitElement) {}

  clear() {
    if (this._errorTimer !== null) {
      window.clearTimeout(this._errorTimer);
      this._errorTimer = null;
    }
    if (this._pendingTimer !== null) {
      window.clearTimeout(this._pendingTimer);
      this._pendingTimer = null;
    }
  }

  get isInFlight(): boolean {
    return this._pendingCount > 0;
  }

  get stateClass(): string {
    return `${this.pending ? 'is-pending' : ''} ${this.error ? 'is-error' : ''}`.trim();
  }

  get actionCallbacks() {
    return {
      onConfirm: this.requestConfirm,
      onServiceResult: (result: Promise<any> | void) => this.track(result),
      onError: () => this.triggerError(),
    };
  }

  track(result: Promise<any> | void | undefined) {
    if (!result || typeof (result as Promise<any>).then !== 'function') {
      return;
    }
    this._pendingCount += 1;
    if (this._pendingTimer === null) {
      // Avoid flashing a pulse on sub-80ms local calls
      this._pendingTimer = window.setTimeout(() => {
        this._pendingTimer = null;
        if (this._pendingCount > 0) {
          this.pending = true;
          this._host.requestUpdate();
        }
      }, 80);
    }

    (result as Promise<any>).then(
      () => this._finishPending(),
      () => {
        this._finishPending();
        this.triggerError();
      },
    );
  }

  private _finishPending() {
    this._pendingCount = Math.max(0, this._pendingCount - 1);
    if (this._pendingCount === 0) {
      if (this._pendingTimer !== null) {
        window.clearTimeout(this._pendingTimer);
        this._pendingTimer = null;
      }
      if (this.pending) {
        this.pending = false;
        this._host.requestUpdate();
      }
    }
  }

  run(fn: () => Promise<any> | void) {
    try {
      const res = fn();
      this.track(res);
    } catch {
      this.triggerError();
    }
  }

  callService(
    hass: HomeAssistant,
    domain: string,
    service: string,
    data?: Record<string, any>,
    haptic?: HapticType,
    target?: Record<string, any>,
  ) {
    if (haptic) fireHaptic(this._host, haptic);
    this.run(() =>
      target !== undefined
        ? hass.callService(domain, service, data ?? {}, target)
        : hass.callService(domain, service, data),
    );
  }

  triggerError() {
    fireHaptic(this._host, 'warning');
    this.error = true;
    this._host.requestUpdate();
    if (this._errorTimer !== null) {
      window.clearTimeout(this._errorTimer);
    }
    this._errorTimer = window.setTimeout(() => {
      this._errorTimer = null;
      this.error = false;
      this._host.requestUpdate();
    }, 650);
  }

  requestConfirm = (text: string, onConfirm: () => void) => {
    fireHaptic(this._host, 'warning');
    this.confirmPrompt = { text, onConfirm };
    this._host.requestUpdate();
  };

  cancelConfirm = (e?: Event) => {
    e?.stopPropagation();
    this.confirmPrompt = null;
    this._host.requestUpdate();
  };

  acceptConfirm = (e?: Event) => {
    e?.stopPropagation();
    const prompt = this.confirmPrompt;
    this.confirmPrompt = null;
    this._host.requestUpdate();
    prompt?.onConfirm();
  };

  renderConfirm() {
    if (!this.confirmPrompt) return '';
    return html`
      <div
        class="mm-confirm"
        role="alertdialog"
        aria-modal="true"
        aria-label=${this.confirmPrompt.text}
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @click=${(e: Event) => e.stopPropagation()}
      >
        <div class="mm-confirm-text">${this.confirmPrompt.text}</div>
        <div class="mm-confirm-actions">
          <button type="button" class="mm-confirm-btn" @click=${this.cancelConfirm}>
            Cancel
          </button>
          <button type="button" class="mm-confirm-btn primary" @click=${this.acceptConfirm}>
            Confirm
          </button>
        </div>
      </div>
    `;
  }
}

/**
 * Tracks an optimistic boolean toggle state until the backing HA entity object
 * updates, the service call rejects, or a fallback timeout expires.
 */
export class OptimisticToggleController {
  value: boolean | null = null;
  private _entityRef: unknown = null;
  private _timer: number | null = null;

  constructor(private _host: LitElement) {}

  set(nextValue: boolean, entityRef: unknown, timeoutMs = 1500) {
    this.value = nextValue;
    this._entityRef = entityRef;
    if (this._timer !== null) {
      window.clearTimeout(this._timer);
    }
    this._timer = window.setTimeout(() => {
      this._timer = null;
      this.rollback();
    }, timeoutMs);
    this._host.requestUpdate();
  }

  reconcile(currentEntityRef: unknown, requestUpdate = false) {
    if (this.value !== null && currentEntityRef !== this._entityRef) {
      if (this._timer !== null) {
        window.clearTimeout(this._timer);
        this._timer = null;
      }
      this.value = null;
      this._entityRef = null;
      if (requestUpdate) {
        this._host.requestUpdate();
      }
    }
  }

  rollback() {
    if (this._timer !== null) {
      window.clearTimeout(this._timer);
      this._timer = null;
    }
    if (this.value !== null) {
      this.value = null;
      this._entityRef = null;
      this._host.requestUpdate();
    }
  }

  clear() {
    if (this._timer !== null) {
      window.clearTimeout(this._timer);
      this._timer = null;
    }
  }

  run(
    nextValue: boolean,
    entityRef: unknown,
    feedback: ServiceFeedbackController,
    fn: () => Promise<any> | void,
  ) {
    this.set(nextValue, entityRef);
    try {
      const res = fn();
      if (res && typeof (res as Promise<any>).catch === 'function') {
        (res as Promise<any>).catch(() => {
          this.rollback();
        });
      }
      feedback.track(res);
    } catch {
      this.rollback();
      feedback.triggerError();
    }
  }

  callService(
    nextValue: boolean,
    entityRef: unknown,
    feedback: ServiceFeedbackController,
    hass: HomeAssistant,
    domain: string,
    service: string,
    data?: Record<string, any>,
    haptic?: HapticType,
    target?: Record<string, any>,
  ) {
    if (haptic) fireHaptic(this._host, haptic);
    this.run(nextValue, entityRef, feedback, () =>
      target !== undefined
        ? hass.callService(domain, service, data ?? {}, target)
        : hass.callService(domain, service, data),
    );
  }
}

/**
 * Shared 30s ticker for keeping relative secondary_info labels
 * (`last-changed` / `last-updated`) fresh while connected.
 */
export class RelativeTimeTicker {
  private _timer: number | null = null;

  constructor(
    private _host: LitElement,
    private _intervalMs = 30_000,
  ) {}

  sync(modeOrActive: SecondaryInfoMode | boolean | undefined): void {
    const needsTicker =
      modeOrActive === true ||
      modeOrActive === 'last-changed' ||
      modeOrActive === 'last-updated';
    if (needsTicker && this._host.isConnected) {
      if (this._timer === null) {
        this._timer = window.setInterval(
          () => this._host.requestUpdate(),
          this._intervalMs,
        );
      }
    } else {
      this.clear();
    }
  }

  clear(): void {
    if (this._timer !== null) {
      window.clearInterval(this._timer);
      this._timer = null;
    }
  }
}
