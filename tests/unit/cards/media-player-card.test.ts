import { describe, expect, it } from 'vitest';
import '../../../src/cards/media-player-card';
import { createMockHass, INLINE_ALBUM_ART_SVG } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-media-player-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-media-player-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-media-player-card' })).toThrow(
      'Media player entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-media-player-card',
      { type: 'custom:matte-media-player-card', entity: 'media_player.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders artwork, playback info, volume slider, sources, and invokes services', async () => {
    const hass = createMockHass({
      states: {
        'media_player.living': {
          entity_id: 'media_player.living',
          state: 'playing',
          attributes: {
            friendly_name: 'Living Speaker',
            media_title: 'Night Drive',
            media_artist: 'Synthwave',
            entity_picture: INLINE_ALBUM_ART_SVG,
            volume_level: 0.45,
            is_volume_muted: false,
            source: 'Spotify',
            source_list: ['Spotify', 'AirPlay', 'HDMI'],
            supported_features: 0xffff,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-media-player-card',
      {
        type: 'custom:matte-media-player-card',
        entity: 'media_player.living',
        show_artwork: true,
        show_volume: true,
        show_sources: true,
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Night Drive');
    expect(el.shadowRoot!.querySelector('img')).not.toBeNull();

    const airPlayBtn = Array.from(el.shadowRoot!.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('AirPlay'),
    );
    airPlayBtn?.click();
    expect(
      hass.serviceCalls.some(
        (c) =>
          c.domain === 'media_player' &&
          c.service === 'select_source' &&
          c.data?.source === 'AirPlay',
      ),
    ).toBe(true);

    const slider = el.shadowRoot!.querySelector('input[type="range"]') as HTMLInputElement;
    slider.value = '70';
    slider.dispatchEvent(new Event('change', { bubbles: true }));
    expect(
      hass.serviceCalls.some(
        (c) =>
          c.domain === 'media_player' &&
          c.service === 'volume_set' &&
          Math.abs(c.data?.volume_level - 0.7) < 0.01,
      ),
    ).toBe(true);
  });

  it('marks unavailable state', async () => {
    const el = await mountCard(
      'matte-media-player-card',
      { type: 'custom:matte-media-player-card', entity: 'media_player.dead' },
      createMockHass({
        states: {
          'media_player.dead': { entity_id: 'media_player.dead', state: 'unavailable', attributes: {} },
        },
      }),
    );
    expect(el.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });
});
