import { LitElement, render } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  OptimisticToggleController,
  renderMissingEntity,
  ServiceFeedbackController,
} from '../../src/utils/feedback';

class DummyHost extends LitElement {}
if (!customElements.get('dummy-feedback-host')) {
  customElements.define('dummy-feedback-host', DummyHost);
}

describe('feedback utilities', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renderMissingEntity renders label and entity id with fallback', () => {
    const container = document.createElement('div');
    render(renderMissingEntity('light.missing', 'Not found'), container);
    expect(container.querySelector('.mm-missing-title')?.textContent).toBe('Not found');
    expect(container.querySelector('.mm-missing-id')?.textContent).toBe('light.missing');

    render(renderMissingEntity(''), container);
    expect(container.querySelector('.mm-missing-id')?.textContent).toBe('No entity configured');
  });

  it('ServiceFeedbackController delays pending pulse past 80ms and avoids flash on fast calls', async () => {
    vi.useFakeTimers();
    const host = document.createElement('dummy-feedback-host') as DummyHost;
    const ctrl = new ServiceFeedbackController(host);

    // Fast call resolves in 20ms -> never sets pending
    let resolveFast!: () => void;
    ctrl.track(new Promise<void>((r) => (resolveFast = r)));
    vi.advanceTimersByTime(20);
    resolveFast();
    await Promise.resolve();
    expect(ctrl.pending).toBe(false);
    expect(ctrl.stateClass).toBe('');

    // Slow call stays pending past 80ms
    let resolveSlow!: () => void;
    ctrl.track(new Promise<void>((r) => (resolveSlow = r)));
    vi.advanceTimersByTime(90);
    expect(ctrl.pending).toBe(true);
    expect(ctrl.stateClass).toBe('is-pending');

    resolveSlow();
    await Promise.resolve();
    expect(ctrl.pending).toBe(false);
  });

  it('ServiceFeedbackController handles rejected promises and clears error after 650ms', async () => {
    vi.useFakeTimers();
    const host = document.createElement('dummy-feedback-host') as DummyHost;
    document.body.appendChild(host);
    const haptic = vi.fn();
    document.body.addEventListener('haptic', haptic);
    const ctrl = new ServiceFeedbackController(host);

    ctrl.run(() => Promise.reject(new Error('boom')));
    await Promise.resolve();
    await Promise.resolve();

    expect(ctrl.error).toBe(true);
    expect(ctrl.stateClass).toBe('is-error');
    expect(haptic).toHaveBeenCalled();

    vi.advanceTimersByTime(650);
    expect(ctrl.error).toBe(false);
    ctrl.clear();
  });

  it('ServiceFeedbackController manages inline confirmation prompt accept & cancel', () => {
    const host = document.createElement('dummy-feedback-host') as DummyHost;
    const ctrl = new ServiceFeedbackController(host);
    const onConfirm = vi.fn();

    ctrl.requestConfirm('Delete item?', onConfirm);
    const container = document.createElement('div');
    render(ctrl.renderConfirm(), container);
    expect(container.querySelector('.mm-confirm-text')?.textContent).toBe('Delete item?');

    ctrl.cancelConfirm();
    expect(ctrl.confirmPrompt).toBeNull();
    expect(onConfirm).not.toHaveBeenCalled();

    ctrl.requestConfirm('Confirm action?', onConfirm);
    ctrl.acceptConfirm();
    expect(ctrl.confirmPrompt).toBeNull();
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('OptimisticToggleController updates immediately, reconciles on entity change, and rolls back on error or timeout', async () => {
    vi.useFakeTimers();
    const host = document.createElement('dummy-feedback-host') as DummyHost;
    document.body.appendChild(host);
    const feedback = new ServiceFeedbackController(host);
    const opt = new OptimisticToggleController(host);

    const refA = { state: 'off' };
    const refB = { state: 'on' };

    // Set and reconcile on new entity object reference
    opt.set(true, refA, 1500);
    expect(opt.value).toBe(true);
    opt.reconcile(refA);
    expect(opt.value).toBe(true);
    opt.reconcile(refB);
    expect(opt.value).toBeNull();

    // Roll back on rejected promise and trigger error shake
    opt.run(false, refB, feedback, () => Promise.reject(new Error('nope')));
    expect(opt.value).toBe(false);
    await Promise.resolve();
    await Promise.resolve();
    expect(opt.value).toBeNull();
    expect(feedback.error).toBe(true);

    // Roll back after timeout when entity never updates
    opt.set(true, refA, 1500);
    expect(opt.value).toBe(true);
    vi.advanceTimersByTime(1500);
    expect(opt.value).toBeNull();
    opt.clear();
    feedback.clear();
  });
});
