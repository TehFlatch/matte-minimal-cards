import { css } from 'lit';

export const matteTokens = css`
  :host {
    --mm-bg: var(--matte-card-bg, var(--ha-card-background, #161920));
    --mm-bg-inner: var(--matte-card-inner-bg, #1d212b);
    --mm-border: var(--matte-border-color, var(--ha-card-border-color, var(--mm-border)));
    --mm-text: var(--matte-text-primary, var(--primary-text-color, #f3f4f6));
    --mm-muted: var(--matte-text-secondary, var(--secondary-text-color, #8e95a5));
    --mm-subtle: var(--matte-text-subtle, #6b7280);
    --mm-icon-bg: var(--matte-icon-bg, var(--mm-icon-bg));
    --mm-icon-color: var(--matte-icon-color, var(--mm-icon-color));
    --mm-track: var(--matte-track-bg, var(--mm-track));
    --mm-ease: cubic-bezier(0.22, 1, 0.36, 1);
    --mm-dur-fast: 0.18s;
    --mm-dur: 0.35s;
    --mm-dur-glow: 0.45s;
    display: block;
    height: auto;
    box-sizing: border-box;
    font-family: var(--ha-font-family-body, system-ui, -apple-system, sans-serif);
  }
  @media (prefers-reduced-motion: reduce) {
    :host {
      --mm-dur-fast: 0.01ms;
      --mm-dur: 0.01ms;
      --mm-dur-glow: 0.01ms;
    }
  }
`;