import { describe, expect, it } from 'vitest';
import '../../src/index';

const EXPECTED_CARDS = [
  'matte-room-card',
  'matte-control-tile',
  'matte-timer-card',
  'matte-pill-bar',
  'matte-summary-bar',
  'matte-climate-card',
  'matte-water-heater-card',
  'matte-light-card',
  'matte-appliance-card',
  'matte-trend-card',
  'matte-vacuum-card',
  'matte-media-player-card',
  'matte-cover-card',
  'matte-fan-card',
  'matte-weather-card',
  'matte-alarm-card',
  'matte-gauge-card',
  'matte-attention-card',
];

describe('card registration (src/index.ts)', () => {
  it('registers all 18 custom cards, native pill badge, and custom card editors', () => {
    for (const tag of EXPECTED_CARDS) {
      expect(customElements.get(tag), `Expected ${tag} to be defined`).toBeDefined();
    }
    expect(customElements.get('matte-pill-badge')).toBeDefined();
    expect(customElements.get('matte-room-card-editor')).toBeDefined();
    expect(customElements.get('matte-light-card-editor')).toBeDefined();
  });

  it('populates window.customCards and window.customBadges', () => {
    const types = (window.customCards || []).map((c) => c.type);
    for (const tag of EXPECTED_CARDS) {
      expect(types).toContain(tag);
    }
    expect(window.customCards?.length).toBeGreaterThanOrEqual(18);
    expect((window.customBadges || []).map((b) => b.type)).toContain('matte-pill-badge');
  });
});
