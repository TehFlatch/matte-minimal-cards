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
});
