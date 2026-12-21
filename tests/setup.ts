import { afterEach } from 'vitest';
import type { HomeAssistant } from '../src/types';
import './helpers/ha-icon-shim';

afterEach(() => {
  document.body.innerHTML = '';
});

export async function mountCard<T extends HTMLElement>(
  tag: string,
  config: Record<string, any>,
  hass: HomeAssistant,
): Promise<T> {
  const el = document.createElement(tag) as T & {
    setConfig?: (cfg: Record<string, any>) => void;
    hass?: HomeAssistant;
    updateComplete?: Promise<boolean>;
  };
  if (typeof el.setConfig === 'function') {
    el.setConfig(config);
  }
  el.hass = hass;
  document.body.appendChild(el);
  if (el.updateComplete) {
    await el.updateComplete;
  }
  // Allow one extra microtask flush for async WS/effects
  await Promise.resolve();
  if (el.updateComplete) {
    await el.updateComplete;
  }
  return el;
}
