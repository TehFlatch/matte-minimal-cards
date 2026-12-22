import { describe, expect, it } from 'vitest';
import '../../src/index';

const EXPECTED_CARDS = [
  'matte-room-card',
  'matte-control-tile',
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
  it('registers all 17 custom elements plus card editors', () => {
    for (const tag of EXPECTED_CARDS) {
      expect(customElements.get(tag), `Expected ${tag} to be defined`).toBeDefined();
    }
    expect(customElements.get('matte-room-card-editor')).toBeDefined();
    expect(customElements.get('matte-light-card-editor')).toBeDefined();
  });

  it('populates window.customCards with all 17 card descriptors', () => {
    const types = (window.customCards || []).map((c) => c.type);
    for (const tag of EXPECTED_CARDS) {
      expect(types).toContain(tag);
    }
    expect(window.customCards?.length).toBeGreaterThanOrEqual(17);
  });
});
