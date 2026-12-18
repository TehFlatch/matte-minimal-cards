export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  callService: (domain: string, service: string, data?: Record<string, any>) => Promise<void>;
  callWS: <T = any>(msg: Record<string, any>) => Promise<T>;
}

export function fireMoreInfo(node: HTMLElement, entityId: string) {
  node.dispatchEvent(
    new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId },
    }),
  );
}

export function navigateTo(target?: string) {
  const clean = target?.trim();
  if (!clean) return;
  let path = clean;
  if (!path.startsWith('/')) {
    const base = window.location.pathname.split('/').filter(Boolean)[0] || 'lovelace';
    path = `/${base}/${path}`;
  }
  history.pushState(null, '', path);
  window.dispatchEvent(new CustomEvent('location-changed', { bubbles: true, composed: true }));
}

export const ACCENTS: Record<string, { hex: string; bg: string; border: string }> = {
  amber: { hex: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)', border: 'rgba(245, 158, 11, 0.40)' },
  blue: { hex: '#60A5FA', bg: 'rgba(96, 165, 250, 0.18)', border: 'rgba(96, 165, 250, 0.45)' },
  cyan: { hex: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)', border: 'rgba(56, 189, 248, 0.45)' },
  green: { hex: '#34D399', bg: 'rgba(52, 211, 153, 0.16)', border: 'rgba(52, 211, 153, 0.40)' },
  red: { hex: '#F87171', bg: 'rgba(248, 113, 113, 0.18)', border: 'rgba(248, 113, 113, 0.45)' },
};