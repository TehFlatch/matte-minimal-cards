import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '../helpers/ha-icon-shim';
import '../../src/index';
import type {
  HassAreaRegistryEntry,
  HassDeviceRegistryEntry,
  HassEntity,
  HassEntityRegistryDisplayEntry,
} from '../../src/types';
import {
  createMockHass,
  type MockWSOverrides,
  type RecordedServiceCall,
} from '../helpers/mock-hass';

export interface MountScenarioOptions {
  tag: string;
  config: Record<string, any>;
  states?: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  devices?: Record<string, HassDeviceRegistryEntry>;
  areas?: Record<string, HassAreaRegistryEntry>;
  wsOverrides?: MockWSOverrides;
  rejectService?: boolean;
  theme?: 'dark' | 'light';
  width?: number | 'auto';
  now?: number | string;
}

export interface RecordedEvent {
  type: string;
  detail: any;
}

declare global {
  interface Window {
    __serviceCalls: RecordedServiceCall[];
    __wsCalls: Array<Record<string, any>>;
    __events: RecordedEvent[];
    __card: HTMLElement | null;
    __hass: ReturnType<typeof createMockHass> | null;
    __mountScenario: (opts: MountScenarioOptions) => Promise<void>;
    __updateState: (entityId: string, patch: Partial<HassEntity>) => Promise<void>;
    __resetClock: () => void;
  }
}

const realDateNow = Date.now.bind(Date);
let frozenNow: number | null = null;

window.__resetClock = () => {
  frozenNow = null;
  Date.now = realDateNow;
};

window.__serviceCalls = [];
window.__wsCalls = [];
window.__events = [];
window.__card = null;
window.__hass = null;

const stage = document.getElementById('stage')!;

function captureEvent(type: string) {
  window.addEventListener(type, (e: Event) => {
    const ce = e as CustomEvent;
    window.__events.push({ type, detail: ce.detail });
  });
}

captureEvent('hass-more-info');
captureEvent('haptic');
captureEvent('location-changed');

async function settleFrames(el: any, pendingWS: Promise<any>[]) {
  if (el?.updateComplete) {
    await el.updateComplete;
  }
  if (pendingWS.length > 0) {
    await Promise.allSettled(pendingWS);
  }
  await new Promise((r) => setTimeout(r, 30));
  if (el?.updateComplete) {
    await el.updateComplete;
  }
  // Ensure any images decode cleanly
  const imgs = Array.from(
    el?.shadowRoot?.querySelectorAll?.('img') ?? [],
  ) as HTMLImageElement[];
  await Promise.allSettled(
    imgs.map((img) =>
      img.complete ? Promise.resolve() : new Promise((res) => {
        img.addEventListener('load', res, { once: true });
        img.addEventListener('error', res, { once: true });
      }),
    ),
  );
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

window.__mountScenario = async (opts: MountScenarioOptions) => {
  // Freeze Date.now for deterministic relative times, countdowns, and history windows
  if (opts.now !== undefined) {
    frozenNow = typeof opts.now === 'string' ? Date.parse(opts.now) : opts.now;
    Date.now = () => frozenNow!;
  } else {
    frozenNow = Date.UTC(2026, 0, 15, 12, 0, 0);
    Date.now = () => frozenNow!;
  }

  document.documentElement.setAttribute('data-theme', opts.theme ?? 'dark');
  stage.style.width = opts.width === 'auto' ? 'auto' : `${opts.width ?? 380}px`;
  stage.innerHTML = '';

  window.__serviceCalls = [];
  window.__wsCalls = [];
  window.__events = [];

  const pendingWS: Promise<any>[] = [];
  const rawHass = createMockHass({
    states: opts.states,
    entities: opts.entities,
    devices: opts.devices,
    areas: opts.areas,
    wsOverrides: opts.wsOverrides,
    rejectService: opts.rejectService,
    onServiceCall: (call) => {
      window.__serviceCalls.push(call);
    },
    onWSCall: (msg) => {
      window.__wsCalls.push(msg);
    },
  });

  // Wrap callWS so settleFrames awaits every request fired during mount
  const origCallWS = rawHass.callWS.bind(rawHass);
  rawHass.callWS = (msg) => {
    const p = origCallWS(msg);
    pendingWS.push(p);
    return p;
  };

  window.__hass = rawHass;

  const el = document.createElement(opts.tag) as any;
  el.setConfig(opts.config);
  el.hass = rawHass;
  stage.appendChild(el);
  window.__card = el;

  await settleFrames(el, pendingWS);
};

window.__updateState = async (entityId: string, patch: Partial<HassEntity>) => {
  if (!window.__hass || !window.__card) return;
  const prev = window.__hass.states[entityId] || {
    entity_id: entityId,
    state: 'unknown',
    attributes: {},
  };
  const nextStates = {
    ...window.__hass.states,
    [entityId]: {
      ...prev,
      ...patch,
      attributes: {
        ...(prev.attributes || {}),
        ...(patch.attributes || {}),
      },
    },
  };
  const nextHass = { ...window.__hass, states: nextStates };
  window.__hass = nextHass;
  (window.__card as any).hass = nextHass;
  await settleFrames(window.__card, []);
};
