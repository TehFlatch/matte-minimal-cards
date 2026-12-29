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
    const deadEl = await mountCard(
      'matte-media-player-card',
      { type: 'custom:matte-media-player-card', entity: 'media_player.dead' },
      createMockHass({
        states: {
          'media_player.dead': { entity_id: 'media_player.dead', state: 'unavailable', attributes: {} },
        },
      }),
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('supports shuffle, repeat cycle, sound modes, and toggle flags', async () => {
    const hass = createMockHass({
      states: {
        'media_player.music': {
          entity_id: 'media_player.music',
          state: 'playing',
          attributes: {
            friendly_name: 'Hi-Fi',
            media_title: 'Solar',
            volume_level: 0.5,
            shuffle: false,
            repeat: 'all',
            sound_mode: 'Movie',
            sound_mode_list: ['Movie', 'Music', 'Night'],
            supported_features: 0xffff | 65536 | 262144,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-media-player-card',
      { type: 'custom:matte-media-player-card', entity: 'media_player.music' },
      hass,
    );

    const shuffleBtn = el.shadowRoot!.querySelector(
      'button[aria-label="Enable shuffle"]',
    ) as HTMLButtonElement;
    expect(shuffleBtn).not.toBeNull();
    shuffleBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'media_player',
      service: 'shuffle_set',
      data: { shuffle: true },
      target: { entity_id: 'media_player.music' },
    });

    const repeatBtn = el.shadowRoot!.querySelector(
      'button[aria-label="Repeat: all"]',
    ) as HTMLButtonElement;
    expect(repeatBtn).not.toBeNull();
    repeatBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'media_player',
      service: 'repeat_set',
      data: { repeat: 'one' },
      target: { entity_id: 'media_player.music' },
    });

    const musicBtn = Array.from(
      el.shadowRoot!.querySelectorAll('[aria-label="Sound mode"] button'),
    ).find((b) => b.textContent?.trim() === 'Music') as HTMLButtonElement;
    expect(musicBtn).toBeTruthy();
    musicBtn.click();
    expect(hass.serviceCalls).toContainEqual({
      domain: 'media_player',
      service: 'select_sound_mode',
      data: { sound_mode: 'Music' },
      target: { entity_id: 'media_player.music' },
    });

    const hiddenEl = await mountCard(
      'matte-media-player-card',
      {
        type: 'custom:matte-media-player-card',
        entity: 'media_player.music',
        show_shuffle_repeat: false,
        show_sound_modes: false,
      },
      hass,
    );
    expect(hiddenEl.shadowRoot!.querySelector('button[aria-label="Enable shuffle"]')).toBeNull();
    expect(hiddenEl.shadowRoot!.querySelector('[aria-label="Sound mode"]')).toBeNull();
  });

  it('omits timer_entity from getConfigForm() and returns getCardSize() = 3', () => {
    const form = (customElements.get('matte-media-player-card') as any).getConfigForm();
    const flatten = (items: any[]): any[] =>
      items.flatMap((it) => (Array.isArray(it?.schema) ? flatten(it.schema) : [it]));
    const flat = flatten(form.schema);
    expect(flat.find((f) => f.name === 'timer_entity')).toBeUndefined();
    expect(flat.find((f) => f.name === 'show_schedule')).toBeDefined();
    const el = document.createElement('matte-media-player-card') as any;
    el.setConfig({ type: 'custom:matte-media-player-card', entity: 'media_player.music' });
    expect(el.getCardSize()).toBe(3);
  });
});
