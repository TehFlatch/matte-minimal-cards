import { describe, expect, it } from 'vitest';
import '../../../src/cards/alarm-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-alarm-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-alarm-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-alarm-card' })).toThrow(
      'Alarm entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-alarm-card',
      { type: 'custom:matte-alarm-card', entity: 'alarm_control_panel.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders keypad when armed and submits PIN to disarm', async () => {
    const hass = createMockHass({
      states: {
        'alarm_control_panel.home': {
          entity_id: 'alarm_control_panel.home',
          state: 'armed_away',
          attributes: {
            friendly_name: 'Home Alarm',
            code_format: 'number',
            code_arm_required: false,
            supported_features: 1 | 2 | 4,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-alarm-card',
      {
        type: 'custom:matte-alarm-card',
        entity: 'alarm_control_panel.home',
        keypad_mode: 'always',
      },
      hass,
    );

    const keyBtns = Array.from(el.shadowRoot!.querySelectorAll('.key-btn')) as HTMLButtonElement[];
    expect(keyBtns.length).toBeGreaterThanOrEqual(10);

    const findDigit = (d: string) => keyBtns.find((b) => b.textContent?.trim() === d);
    findDigit('1')?.click();
    findDigit('2')?.click();
    findDigit('3')?.click();
    findDigit('4')?.click();
    await (el as any).updateComplete;

    const disarmBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('disarm'),
    ) as HTMLButtonElement;
    expect(disarmBtn).toBeTruthy();
    disarmBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'alarm_control_panel',
      service: 'alarm_disarm',
      data: { entity_id: 'alarm_control_panel.home', code: '1234' },
      target: undefined,
    });
  });

  it('marks unavailable state and reports card size', async () => {
    const el = await mountCard(
      'matte-alarm-card',
      { type: 'custom:matte-alarm-card', entity: 'alarm_control_panel.dead' },
      createMockHass({
        states: {
          'alarm_control_panel.dead': {
            entity_id: 'alarm_control_panel.dead',
            state: 'unavailable',
            attributes: { friendly_name: 'Dead Alarm' },
          },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
    expect((el as any).getCardSize()).toBeGreaterThan(0);
  });
});
