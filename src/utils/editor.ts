export const ACCENT_OPTIONS = [
  { value: 'amber', label: 'Amber' },
  { value: 'blue', label: 'Blue' },
  { value: 'cyan', label: 'Cyan' },
  { value: 'green', label: 'Green' },
  { value: 'red', label: 'Red' },
];

export const SECONDARY_INFO_OPTIONS = [
  { value: 'state', label: 'State' },
  { value: 'last-changed', label: 'Last Changed' },
  { value: 'last-updated', label: 'Last Updated' },
  { value: 'none', label: 'None' },
];

export function gridRow(...schema: any[]) {
  return { type: 'grid', name: '', flatten: true, schema };
}

export function expandableSection(title: string, icon: string, schema: any[]) {
  return { type: 'expandable', name: '', title, icon, flatten: true, schema };
}

export function interactionsSection(extraFields: any[] = []) {
  return expandableSection('Interactions', 'mdi:gesture-tap', [
    ...extraFields,
    { name: 'tap_action', selector: { ui_action: {} } },
    { name: 'hold_action', selector: { ui_action: {} } },
    { name: 'double_tap_action', selector: { ui_action: {} } },
  ]);
}

export const SHARED_LABELS: Record<string, string> = {
  entity: 'Entity',
  name: 'Name',
  icon: 'Icon',
  accent: 'Accent Color',
  auto_color: 'Auto Color by Thresholds',
  secondary_info: 'Secondary Info',
  read_only: 'Read-Only Mode',
  show_power: 'Show Header Power Toggle',
  show_schedule: 'Show Schedule Button',
  schedule_notify_service: 'Schedule Error Notify Service',
  show_modes: 'Show Operation Modes',
  show_steppers: 'Show − / + Steppers',
  power_entity: 'Power Sensor',
  time_left_entity: 'Remaining Time Sensor',
  show_sparkline: 'Show Sparkline',
  sparkline_hours: 'Sparkline Hours',
  tap_action: 'Tap Action',
  hold_action: 'Hold Action',
  double_tap_action: 'Double Tap Action',
};

export const SHARED_HELPERS: Record<string, string> = {
  auto_color: 'Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity) and locks by state.',
  read_only: 'Display-only mode: disables slider and buttons so they only indicate state.',
  secondary_info: 'Choose what appears in the subtitle line.',
  show_schedule: 'Displays a timer button to schedule delayed actions.',
  schedule_notify_service: 'Optional notify service (e.g. notify.mobile_app_phone) alerted alongside persistent notifications if a scheduled action fails.',
  power_entity: 'Optional live wattage readout shown in the header.',
  time_left_entity: 'Optional remaining time readout shown next to the state.',
  tap_action: 'Overrides the default tap behavior.',
  hold_action: 'Triggered on long-press (500ms) or right-click.',
  double_tap_action: 'Triggered on a quick double-tap.',
};

export function makeLabelComputer(overrides?: Record<string, string>) {
  return (s: { name: string }) =>
    overrides?.[s.name] ?? SHARED_LABELS[s.name] ?? s.name;
}

export function makeHelperComputer(overrides?: Record<string, string>) {
  return (s: { name: string }) =>
    overrides?.[s.name] ?? SHARED_HELPERS[s.name];
}

export function emitConfigChanged<T>(host: EventTarget, config: T): void {
  host.dispatchEvent(
    new CustomEvent('config-changed', {
      detail: { config },
      bubbles: true,
      composed: true,
    }),
  );
}
