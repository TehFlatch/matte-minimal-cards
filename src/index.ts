import './cards/room-card';
import './cards/control-tile';
import './cards/pill-bar';
import './cards/summary-bar';
import './cards/climate-card';
import './cards/appliance-card';
import './cards/trend-card';

declare global {
  interface Window {
    customCards?: Array<{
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
  { type: 'matte-pill-bar', name: 'Matte Pill Bar', description: 'Horizontal status, sensor & scene pills.', preview: true },
  { type: 'matte-summary-bar', name: 'Matte Summary Bar', description: '4-column hairline-divided home metrics bar.', preview: true },
  { type: 'matte-climate-card', name: 'Matte Climate & Boiler Card', description: 'Glowing temp slider with AC modes or 2×2 water heater switches.', preview: true },
  { type: 'matte-appliance-card', name: 'Matte Appliance Card', description: 'Progress bar & status pills for Washer, Dryer, Dishwasher & UPS.', preview: true },
  { type: 'matte-trend-card', name: 'Matte 24h Trend Card', description: 'Smooth dual-line sparkline with live dot legend.', preview: true },
);