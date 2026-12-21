import { describe, expect, it } from 'vitest';
import '../../../src/cards/cover-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-cover-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-cover-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-cover-card' })).toThrow('Cover entity is required');
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders position and tilt sliders and calls cover services', async () => {
    const hass = createMockHass({
      states: {
        'cover.blinds': {
          entity_id: 'cover.blinds',
          state: 'open',
          attributes: {
            friendly_name: 'Living Blinds',
            current_position: 60,
            current_tilt_position: 40,
            supported_features: 1 | 2 | 4 | 8 | 128,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.blinds', show_position: true, show_tilt: true },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living Blinds');

    const sliders = el.shadowRoot!.querySelectorAll('input[type="range"]');
    expect(sliders.length).toBe(2);

    (sliders[0] as HTMLInputElement).value = '25';
    sliders[0].dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) => c.domain === 'cover' && c.service === 'set_cover_position' && c.data?.position === 25,
      ),
    ).toBe(true);

    (sliders[1] as HTMLInputElement).value = '80';
    sliders[1].dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) =>
          c.domain === 'cover' &&
          c.service === 'set_cover_tilt_position' &&
          c.data?.tilt_position === 80,
      ),
    ).toBe(true);
  });

  it('marks unavailable state', async () => {
    const el = await mountCard(
      'matte-cover-card',
      { type: 'custom:matte-cover-card', entity: 'cover.dead' },
      createMockHass({
        states: {
          'cover.dead': { entity_id: 'cover.dead', state: 'unavailable', attributes: {} },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
