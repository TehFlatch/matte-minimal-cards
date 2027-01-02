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
  'matte-lock-card',
  'matte-battery-card',
];

describe('card registration (src/index.ts)', () => {
  it('registers all 20 custom cards, native pill badge, and custom card editors', () => {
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
    expect(window.customCards?.length).toBe(20);
    expect((window.customBadges || []).map((b) => b.type)).toContain('matte-pill-badge');
  });

  it('defines getGridOptions and getCardSize on every card registered in window.customCards', () => {
    const registered = window.customCards || [];
    expect(registered.length).toBe(EXPECTED_CARDS.length);
    for (const card of registered) {
      const Ctor = customElements.get(card.type);
      expect(Ctor, `Expected custom element constructor for ${card.type}`).toBeDefined();
      expect(
        typeof Ctor?.prototype?.getGridOptions,
        `Expected ${card.type}.prototype.getGridOptions to be a function`,
      ).toBe('function');
      expect(
        typeof Ctor?.prototype?.getCardSize,
        `Expected ${card.type}.prototype.getCardSize to be a function`,
      ).toBe('function');
    }
  });
});
