import { describe, expect, it } from 'vitest';
import '../../../src/cards/lock-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-lock-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-lock-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-lock-card' })).toThrow('Lock entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-lock-card',
      { type: 'custom:matte-lock-card', entity: 'lock.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders status, optional battery/door pills, and requires inline confirm for unlock by default', async () => {
    const hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'locked',
          attributes: { friendly_name: 'Front Door' },
        },
        'sensor.front_battery': {
          entity_id: 'sensor.front_battery',
          state: '84',
          attributes: { device_class: 'battery', unit_of_measurement: '%' },
        },
        'binary_sensor.front_door': {
          entity_id: 'binary_sensor.front_door',
          state: 'off',
          attributes: { device_class: 'door' },
        },
      },
    });
    const el = await mountCard(
      'matte-lock-card',
      {
        type: 'custom:matte-lock-card',
        entity: 'lock.front',
        battery_entity: 'sensor.front_battery',
        door_entity: 'binary_sensor.front_door',
      },
      hass,
    );

    expect(el.shadowRoot!.textContent).toContain('Front Door');
    expect(el.shadowRoot!.textContent).toContain('Locked');
    expect(el.shadowRoot!.textContent).toContain('84%');
    expect(el.shadowRoot!.textContent).toContain('Closed');

    // Unlock triggers .mm-confirm by default
    const unlockBtn = Array.from(el.shadowRoot!.querySelectorAll('.action-btn')).find((b) =>
      b.textContent?.includes('Unlock'),
    ) as HTMLButtonElement;
    unlockBtn.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.mm-confirm')).not.toBeNull();
    expect(hass.serviceCalls).toHaveLength(0);

    // Accepting confirmation calls lock.unlock
    const confirmBtn = el.shadowRoot!.querySelector('.mm-confirm-btn.primary') as HTMLButtonElement;
    confirmBtn.click();
    await el.updateComplete;
    expect(hass.serviceCalls).toContainEqual({
      domain: 'lock',
      service: 'unlock',
      data: {},
      target: { entity_id: 'lock.front' },
    });

    // Lock runs immediately without confirmation
    const lockBtn = Array.from(el.shadowRoot!.querySelectorAll('.action-btn')).find((b) =>
      b.textContent?.includes('Lock'),
    ) as HTMLButtonElement;
    lockBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'lock',
      service: 'lock',
      data: {},
      target: { entity_id: 'lock.front' },
    });
  });

  it('skips confirmation when confirm_actions is false and marks unavailable', async () => {
    const hass = createMockHass({
      states: {
        'lock.back': { entity_id: 'lock.back', state: 'locked', attributes: {} },
        'lock.dead': { entity_id: 'lock.dead', state: 'unavailable', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-lock-card',
      { type: 'custom:matte-lock-card', entity: 'lock.back', confirm_actions: false },
      hass,
    );
    const unlockBtn = Array.from(el.shadowRoot!.querySelectorAll('.action-btn')).find((b) =>
      b.textContent?.includes('Unlock'),
    ) as HTMLButtonElement;
    unlockBtn.click();
    expect(el.shadowRoot!.querySelector('.mm-confirm')).toBeNull();
    expect(hass.serviceCalls).toHaveLength(1);

    const deadEl = await mountCard(
      'matte-lock-card',
      { type: 'custom:matte-lock-card', entity: 'lock.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('supports scheduling delayed lock and unlock actions via the shared schedule dialog', async () => {
    const hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'unlocked',
          attributes: { friendly_name: 'Front Door' },
        },
      },
    });
    const el = await mountCard(
      'matte-lock-card',
      {
        type: 'custom:matte-lock-card',
        entity: 'lock.front',
        show_schedule: true,
      },
      hass,
    );

    const schedBtn = el.shadowRoot!.querySelector('.schedule-btn') as HTMLButtonElement | null;
    expect(schedBtn).not.toBeNull();
    schedBtn!.click();
    await el.updateComplete;

    const dialog = el.shadowRoot!.querySelector('.schedule-dialog') as HTMLElement | null;
    expect(dialog).not.toBeNull();

    // Verify accessible label-to-control association (for/id)
    const minLabel = dialog!.querySelector('label[for="mm-sched-minutes"]');
    const minInput = dialog!.querySelector('#mm-sched-minutes') as HTMLInputElement | null;
    const actionLabel = dialog!.querySelector('label[for="mm-sched-action"]');
    const actionSelect = dialog!.querySelector('#mm-sched-action') as HTMLSelectElement | null;
    expect(minLabel).not.toBeNull();
    expect(minInput).not.toBeNull();
    expect(actionLabel).not.toBeNull();
    expect(actionSelect).not.toBeNull();
    expect(Array.from(actionSelect!.options).map((o) => o.value)).toEqual(['lock', 'unlock']);

    // Submitting falls back cleanly to browser timer in mock hass and shows subtitle badge
    const submitBtn = dialog!.querySelector('.schedule-btn-primary') as HTMLButtonElement;
    submitBtn.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
    expect(el.shadowRoot!.querySelector('.schedule-sub-badge')).not.toBeNull();

    // Reopen and close via Escape
    const badgeBtn = el.shadowRoot!.querySelector('.schedule-sub-badge') as HTMLButtonElement;
    badgeBtn.click();
    await el.updateComplete;
    const reopened = el.shadowRoot!.querySelector('.schedule-dialog') as HTMLElement;
    reopened.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.schedule-dialog')).toBeNull();
  });
});
