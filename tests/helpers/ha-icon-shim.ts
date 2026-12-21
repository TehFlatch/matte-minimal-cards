const FALLBACK_PATHS: Record<string, string> = {
  default:
    'M12,2A10,10 0 1,0 22,12A10,10 0 0,0 12,2M12,6A2,2 0 1,1 10,8A2,2 0 0,1 12,6M12,18A6,6 0 0,1 7,15.2C7,13.5 10.3,12.5 12,12.5C13.7,12.5 17,13.5 17,15.2A6,6 0 0,1 12,18Z',
  light:
    'M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z',
  thermostat:
    'M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z',
  water:
    'M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25Z',
  fan:
    'M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z',
  shield:
    'M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z',
  weather:
    'M19.35,10.04C18.67,6.59 15.64,4 12,4C9.11,4 6.6,5.64 5.35,8.04C2.34,8.36 0,10.91 0,14A6,6 0 0,0 6,20H19A5,5 0 0,0 24,15C24,12.36 21.95,10.22 19.35,10.04Z',
  sun:
    'M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.24 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z',
  rain:
    'M6,14L11,22L13,20L8,12L6,14M12,14L17,22L19,20L14,12L12,14M19.35,8.04C18.67,4.59 15.64,2 12,2C9.11,2 6.6,3.64 5.35,6.04C2.34,6.36 0,8.91 0,12A6,6 0 0,0 6,18H7L5,14H19A5,5 0 0,0 24,13C24,10.36 21.95,8.22 19.35,8.04Z',
  play: 'M8,5.14V19.14L19,12.14L8,5.14Z',
  pause: 'M14,19H18V5H14M6,19H10V5H6V19Z',
  prev: 'M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z',
  next: 'M16,18H18V6H16M6,18L14.5,12L6,6V18Z',
  volume:
    'M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z',
  vacuum:
    'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,6A3,3 0 0,1 15,9A3,3 0 0,1 12,12A3,3 0 0,1 9,9A3,3 0 0,1 12,6Z',
  home: 'M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z',
  blinds:
    'M20,19V3H4V19H2V21H22V19H20M6,5H18V7H6V5M6,9H18V11H6V9M6,13H18V15H6V13Z',
  wash:
    'M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M12,19A5,5 0 0,1 7,14A5,5 0 0,1 12,9A5,5 0 0,1 17,14A5,5 0 0,1 12,19Z',
  power:
    'M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13V3Z',
  lock: 'M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z',
  door: 'M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z',
  battery: 'M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z',
  alert: 'M13,14H11V10H13M13,18H11V16H13M1,21H23L12,2L1,21Z',
  flash: 'M7,2V13H10V22L17,10H13L17,2H7Z',
  gauge: 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6L11,13L17,15L12,6Z',
  backspace:
    'M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M19,15.59L17.59,17L14,13.41L10.41,17L9,15.59L12.59,12L9,8.41L10.41,7L14,10.59L17.59,7L19,8.41L15.41,12L19,15.59Z',
  chevron: 'M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z',
  up: 'M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z',
  stop: 'M18,18H6V6H18V18Z',
  check: 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z',
  minus: 'M19,13H5V11H19V13Z',
  plus: 'M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z',
  map: 'M15,19L9,16.89V5L15,7.11M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3Z',
  coffee: 'M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z',
};

function pickPath(icon = ''): string {
  const n = String(icon).toLowerCase();
  if (n.includes('light') || n.includes('lamp') || n.includes('bulb')) return FALLBACK_PATHS.light;
  if (n.includes('therm')) return FALLBACK_PATHS.thermostat;
  if (n.includes('water') || n.includes('boiler') || n.includes('drop')) return FALLBACK_PATHS.water;
  if (n.includes('fan') || n.includes('air') || n.includes('oscillat')) return FALLBACK_PATHS.fan;
  if (n.includes('shield') || n.includes('security') || n.includes('alarm')) return FALLBACK_PATHS.shield;
  if (n.includes('rain') || n.includes('pouring')) return FALLBACK_PATHS.rain;
  if (n.includes('sunny') || n.includes('sun')) return FALLBACK_PATHS.sun;
  if (n.includes('weather') || n.includes('cloud')) return FALLBACK_PATHS.weather;
  if (n.includes('skip-previous')) return FALLBACK_PATHS.prev;
  if (n.includes('skip-next')) return FALLBACK_PATHS.next;
  if (n.includes('pause')) return FALLBACK_PATHS.pause;
  if (n.includes('play')) return FALLBACK_PATHS.play;
  if (n.includes('stop')) return FALLBACK_PATHS.stop;
  if (n.includes('volume') || n.includes('speaker') || n.includes('music')) return FALLBACK_PATHS.volume;
  if (n.includes('vacuum') || n.includes('robot')) return FALLBACK_PATHS.vacuum;
  if (n.includes('blind') || n.includes('curtain') || n.includes('shutter') || n.includes('window') || n.includes('garage')) return FALLBACK_PATHS.blinds;
  if (n.includes('wash') || n.includes('dry') || n.includes('dish')) return FALLBACK_PATHS.wash;
  if (n.includes('power')) return FALLBACK_PATHS.power;
  if (n.includes('lock')) return FALLBACK_PATHS.lock;
  if (n.includes('door')) return FALLBACK_PATHS.door;
  if (n.includes('battery')) return FALLBACK_PATHS.battery;
  if (n.includes('alert') || n.includes('warning') || n.includes('error')) return FALLBACK_PATHS.alert;
  if (n.includes('flash') || n.includes('lightning')) return FALLBACK_PATHS.flash;
  if (n.includes('gauge') || n.includes('speed')) return FALLBACK_PATHS.gauge;
  if (n.includes('backspace')) return FALLBACK_PATHS.backspace;
  if (n.includes('chevron-up') || n.includes('arrow-up')) return FALLBACK_PATHS.up;
  if (n.includes('chevron-down') || n.includes('arrow-down')) return FALLBACK_PATHS.chevron;
  if (n.includes('check')) return FALLBACK_PATHS.check;
  if (n.includes('minus')) return FALLBACK_PATHS.minus;
  if (n.includes('plus')) return FALLBACK_PATHS.plus;
  if (n.includes('map')) return FALLBACK_PATHS.map;
  if (n.includes('coffee')) return FALLBACK_PATHS.coffee;
  if (n.includes('home') || n.includes('sofa') || n.includes('bed')) return FALLBACK_PATHS.home;
  return FALLBACK_PATHS.default;
}

if (typeof customElements !== 'undefined' && !customElements.get('ha-icon')) {
  class HaIconShim extends HTMLElement {
    private _icon = '';
    private _root: ShadowRoot | null = null;
    static get observedAttributes() {
      return ['icon'];
    }
    constructor() {
      super();
      if (typeof this.attachShadow === 'function') {
        this._root = this.attachShadow({ mode: 'open' });
      }
    }
    set icon(val: string) {
      this._icon = val;
      this._render();
    }
    get icon(): string {
      return this._icon ?? this.getAttribute('icon') ?? '';
    }
    connectedCallback() {
      this._render();
    }
    attributeChangedCallback() {
      this._render();
    }
    private _render() {
      const path = pickPath(this.icon);
      const markup = `<style>:host{display:inline-flex;align-items:center;justify-content:center;width:var(--mdc-icon-size,22px);height:var(--mdc-icon-size,22px);line-height:0;flex-shrink:0;}svg{width:100%;height:100%;fill:currentColor;display:block;}</style><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"></path></svg>`;
      if (this._root) {
        this._root.innerHTML = markup;
      } else {
        this.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:var(--mdc-icon-size,22px);height:var(--mdc-icon-size,22px);fill:currentColor;display:block;"><path d="${path}"></path></svg>`;
      }
    }
  }
  customElements.define('ha-icon', HaIconShim);
}
