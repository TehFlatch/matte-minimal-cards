import { describe, expect, it, vi } from 'vitest';
import {
  accentTextColor,
  activeCardStyle,
  activeIconStyle,
  fireMoreInfo,
  interpolateRgb,
  navigateTo,
  parseRgb,
  rgba,
  rgbToHex,
  sliderThumbPos,
} from '../../src/types';

describe('types color & style helpers', () => {
  it('parseRgb handles RGB tuples, hex3, hex6, rgb(), rgba(), clamping, and fallback', () => {
    const fb: [number, number, number] = [1, 2, 3];
    expect(parseRgb([10, 20.6, 300], fb)).toEqual([10, 21, 255]);
    expect(parseRgb([-5, 128, 255], fb)).toEqual([0, 128, 255]);
    expect(parseRgb('#f0a', fb)).toEqual([255, 0, 170]);
    expect(parseRgb(' #38BDF8 ', fb)).toEqual([56, 189, 248]);
    expect(parseRgb('rgb(12, 34, 56)', fb)).toEqual([12, 34, 56]);
    expect(parseRgb('rgba(12, 34, 56, 0.5)', fb)).toEqual([12, 34, 56]);
    expect(parseRgb('invalid', fb)).toEqual(fb);
    expect(parseRgb([NaN, 1, 2], fb)).toEqual(fb);
    expect(parseRgb(undefined, fb)).toEqual(fb);
  });

  it('rgbToHex formats zero-padded lowercase hex strings', () => {
    expect(rgbToHex([0, 15, 255])).toBe('#000fff');
    expect(rgbToHex([56, 189, 248])).toBe('#38bdf8');
    expect(rgbToHex([-10, 300, 128])).toBe('#00ff80');
  });

  it('rgba formats clamped channels with alpha', () => {
    expect(rgba([245, 158, 11], 0.18)).toBe('rgba(245, 158, 11, 0.18)');
    expect(rgba([-2, 300, 10], 1)).toBe('rgba(0, 255, 10, 1)');
  });

  it('interpolateRgb clamps t to [0, 1] and interpolates linearly', () => {
    expect(interpolateRgb([0, 0, 0], [100, 200, 50], -0.5)).toEqual([0, 0, 0]);
    expect(interpolateRgb([0, 0, 0], [100, 200, 50], 0.5)).toEqual([50, 100, 25]);
    expect(interpolateRgb([0, 0, 0], [100, 200, 50], 2)).toEqual([100, 200, 50]);
  });

  it('sliderThumbPos returns centered calc expression clamped to 0-100', () => {
    expect(sliderThumbPos(-10)).toBe('calc(0.00% + 8.00px)');
    expect(sliderThumbPos(50)).toBe('calc(50.00% + 0.00px)');
    expect(sliderThumbPos(120)).toBe('calc(100.00% - 8.00px)');
    expect(sliderThumbPos(25, 20)).toBe('calc(25.00% + 5.00px)');
  });

  it('activeCardStyle and accentTextColor generate expected CSS strings', () => {
    const style = activeCardStyle([56, 189, 248]);
    expect(style).toContain('border-color:rgba(56, 189, 248, 0.42)');
    expect(style).toContain('#38bdf8');
    expect(style).toContain('box-shadow:0 0 18px rgba(56, 189, 248, 0.16)');

    expect(activeCardStyle([56, 189, 248], '#0ea5e9')).toContain('#0ea5e9');
    expect(accentTextColor('#f59e0b')).toBe('color-mix(in srgb, #f59e0b 82%, var(--mm-text))');

    const iconStyle = activeIconStyle([245, 158, 11]);
    expect(iconStyle).toContain('background:rgba(245, 158, 11, 0.18)');
    expect(iconStyle).toContain('color:#f59e0b');
    expect(iconStyle).toContain('border-color:#f59e0b');
    expect(iconStyle).toContain('box-shadow:0 0 14px rgba(245, 158, 11, 0.35)');
  });

  it('fireMoreInfo dispatches composed bubbling hass-more-info event', () => {
    const node = document.createElement('div');
    document.body.appendChild(node);
    const handler = vi.fn();
    document.body.addEventListener('hass-more-info', handler);

    fireMoreInfo(node, 'light.living');

    expect(handler).toHaveBeenCalledTimes(1);
    const ev = handler.mock.calls[0][0] as CustomEvent;
    expect(ev.bubbles).toBe(true);
    expect(ev.composed).toBe(true);
    expect(ev.detail).toEqual({ entityId: 'light.living' });
  });

  it('navigateTo updates history and dispatches location-changed for absolute and relative paths', () => {
    const spyPush = vi.spyOn(history, 'pushState');
    const handler = vi.fn();
    window.addEventListener('location-changed', handler);

    navigateTo('   ');
    expect(spyPush).not.toHaveBeenCalled();

    navigateTo('/dashboard/living');
    expect(spyPush).toHaveBeenCalledWith(null, '', '/dashboard/living');
    expect(handler).toHaveBeenCalledTimes(1);

    navigateTo('kitchen');
    expect(spyPush).toHaveBeenLastCalledWith(null, '', '/dashboard/kitchen');
    expect(handler).toHaveBeenCalledTimes(2);

    window.removeEventListener('location-changed', handler);
  });
});
