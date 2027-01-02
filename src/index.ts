import './cards/room-card';
import './cards/control-tile';
import './cards/pill-bar';
import './cards/pill-badge';
import './cards/summary-bar';
import './cards/timer-card';
import './cards/climate-card';
import './cards/water-heater-card';
import './cards/light-card';
import './cards/appliance-card';
import './cards/trend-card';
import './cards/vacuum-card';
import './cards/media-player-card';
import './cards/cover-card';
import './cards/fan-card';
import './cards/weather-card';
import './cards/alarm-card';
import './cards/gauge-card';
import './cards/attention-card';
import './cards/lock-card';
import './cards/battery-card';

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
    customBadges?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
  }
}

window.customCards = window.customCards || [];
window.customCards.push(
  { type: 'matte-room-card', name: 'Matte Room Card', description: 'Minimalist room tile with sensors, badge & navigation.', preview: true },
  { type: 'matte-control-tile', name: 'Matte Control Tile', description: 'Compact toggle tile for lights, media, switches & locks.', preview: true },
  { type: 'matte-timer-card', name: 'Matte Timer Card', description: 'Dialog card for scheduling HVAC actions with delay, mode, temperature & fan settings.', preview: true },
  { type: 'matte-pill-bar', name: 'Matte Pill Bar', description: 'Horizontal status, sensor & scene pills.', preview: true },
  { type: 'matte-summary-bar', name: 'Matte Summary Bar', description: '4-column hairline-divided home metrics bar.', preview: true },
  { type: 'matte-climate-card', name: 'Matte Climate Card', description: 'Glowing temp slider with current temp marker, HVAC modes, preset & fan speed pills.', preview: true },
  { type: 'matte-water-heater-card', name: 'Matte Water Heater Card', description: 'Glowing boiler temp slider with current temp marker, power status & 2×2 switches.', preview: true },
  { type: 'matte-light-card', name: 'Matte Light Card', description: 'Toggleable light card with glowing brightness slider, color temp & optional color swatches/picker.', preview: true },
  { type: 'matte-appliance-card', name: 'Matte Appliance Card', description: 'Progress bar & status pills for Washer, Dryer, Dishwasher & UPS.', preview: true },
  { type: 'matte-trend-card', name: 'Matte 24h Trend Card', description: 'Luminous glowing dual-line sparkline with live dot legend.', preview: true },
  { type: 'matte-vacuum-card', name: 'Matte Vacuum Card', description: 'Robot vacuum controls, battery badge, telemetry, collapsible map & suction/mop/shortcut pills.', preview: true },
  { type: 'matte-media-player-card', name: 'Matte Media Player Card', description: 'Album artwork, playback controls, glowing volume slider & source pills.', preview: true },
  { type: 'matte-cover-card', name: 'Matte Cover Card', description: 'Blinds, curtains, shutters & garage doors with glowing position/tilt sliders.', preview: true },
  { type: 'matte-fan-card', name: 'Matte Fan Card', description: 'Spinning fan toggle with glowing speed slider, oscillate, direction & presets.', preview: true },
  { type: 'matte-weather-card', name: 'Matte Weather Card', description: 'Condition-tinted weather header, hairline metrics strip & daily/hourly forecast.', preview: true },
  { type: 'matte-alarm-card', name: 'Matte Alarm Card', description: 'Alarm panel with glowing shield status, arm modes & inline PIN keypad.', preview: true },
  { type: 'matte-gauge-card', name: 'Matte Gauge Card', description: 'Glowing arc or bar hero sensor gauge with auto/custom severity thresholds.', preview: true },
  { type: 'matte-attention-card', name: 'Matte Attention Card', description: 'Auto-surfacing alert grid for low batteries, open doors, high CO₂ & unavailable entities.', preview: true },
  { type: 'matte-lock-card', name: 'Matte Lock Card', description: 'Dedicated lock card with status glow, Lock/Unlock buttons, battery/door pills & inline unlock confirmation.', preview: true },
  { type: 'matte-battery-card', name: 'Matte Battery Card', description: 'Auto-discovered battery monitor sorted lowest-first with threshold colors & collapsible healthy list.', preview: true },
);

window.customBadges = window.customBadges || [];
window.customBadges.push({
  type: 'matte-pill-badge',
  name: 'Matte Pill Badge',
  description: 'Standalone matte pill badge for Home Assistant dashboard header badges.',
  preview: true,
});