import { describe, expect, it } from 'vitest';
import '../../../src/cards/pill-bar';
import { createMockHass, INLINE_AVATAR_SVG } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-pill-bar', () => {
  it('renders entity, person avatar, scene, and count pills', async () => {
    const hass = createMockHass({
      states: {
        'person.alex': {
          entity_id: 'person.alex',
          state: 'home',
          attributes: { friendly_name: 'Alex', entity_picture: INLINE_AVATAR_SVG },
        },
        'light.kitchen': {
          entity_id: 'light.kitchen',
          state: 'on',
          attributes: { friendly_name: 'Kitchen' },
        },
        'scene.movie': {
          entity_id: 'scene.movie',
          state: 'scening',
          attributes: { friendly_name: 'Movie' },
        },
      },
    });
    const el = await mountCard(
      'matte-pill-bar',
      {
        type: 'custom:matte-pill-bar',
        entities: ['person.alex', 'light.kitchen', 'scene.movie'],
        count_domains: ['light'],
        show_person_picture: true,
      },
      hass,
    );
    expect(el.shadowRoot!.querySelectorAll('.pill').length).toBeGreaterThanOrEqual(4);
    expect(el.shadowRoot!.querySelector('img.person-avatar')).not.toBeNull();
  });

  it('renders empty_text when hide_when_empty is false and no pills match', async () => {
    const el = await mountCard(
      'matte-pill-bar',
      {
        type: 'custom:matte-pill-bar',
        active_only_entities: ['binary_sensor.door'],
        hide_when_empty: false,
        empty_text: 'All quiet',
      },
      createMockHass({
        states: {
          'binary_sensor.door': {
            entity_id: 'binary_sensor.door',
            state: 'off',
            attributes: { friendly_name: 'Door', device_class: 'door' },
          },
        },
      }),
    );
    expect(el.shadowRoot!.textContent).toContain('All quiet');
  });

  it('marks unavailable pills and supports scroll layout', async () => {
    const el = await mountCard(
      'matte-pill-bar',
      {
        type: 'custom:matte-pill-bar',
        entities: ['switch.dead'],
        layout: 'scroll',
      },
      createMockHass({
        states: {
          'switch.dead': {
            entity_id: 'switch.dead',
            state: 'unavailable',
            attributes: { friendly_name: 'Dead' },
          },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.pill.unavailable')).not.toBeNull();
    expect((el as any).getCardSize()).toBe(1);
  });

  it('sends bulk drawer actions with empty data and target.entity_id array', async () => {
    const hass = createMockHass({
      states: {
        'light.kitchen': {
          entity_id: 'light.kitchen',
          state: 'on',
          attributes: { friendly_name: 'Kitchen' },
        },
        'light.living': {
          entity_id: 'light.living',
          state: 'on',
          attributes: { friendly_name: 'Living' },
        },
      },
    });
    const el = await mountCard(
      'matte-pill-bar',
      {
        type: 'custom:matte-pill-bar',
        count_domains: ['light'],
      },
      hass,
    );
    const countPill = el.shadowRoot!.querySelector('.pill') as HTMLButtonElement;
    expect(countPill).toBeTruthy();
    countPill.click();
    await el.updateComplete;

    const bulkBtn = el.shadowRoot!.querySelector('.drawer-chip.bulk') as HTMLButtonElement;
    expect(bulkBtn).toBeTruthy();
    bulkBtn.click();

    expect(hass.serviceCalls).toContainEqual({
      domain: 'light',
      service: 'turn_off',
      data: {},
      target: { entity_id: ['light.kitchen', 'light.living'] },
    });
  });
});
