# Matte Minimal Cards

A minimalist, matte-styled suite of 17 custom Lovelace cards for [Home Assistant](https://www.home-assistant.io/), built with Lit and TypeScript. Every card features a unified Tile-Card style Home Assistant visual editor (essential fields on top, 2-column grid pairs, collapsible icon-labeled sections, Title-Case selectors, and inline helper hints — plus a custom collapsible `matte-room-card-editor` with per-badge icon and visibility controls), luminous glowing bars/icons/sparklines, smooth state-change animations, native Companion App haptic feedback, configurable `tap_action`/`hold_action`/`double_tap_action` with inline matte confirmations, live service loading/error feedback, dashed missing-entity placeholders, keyboard & ARIA accessibility with `tabular-nums`, `secondary_info` relative timestamps, dynamic sensor thresholds, faded `unavailable` states, read-only indicator mode on Climate & Water Heater cards, and automatic light/dark theme-adaptive active surfaces and contrast-safe accent text.

## Preview

| Home & Rooms | Lights, Climate & Media Player |
| :---: | :---: |
| ![Home Dashboard](docs/images/home.png) | ![Living Room Lights, Climate & Media](docs/images/living-room.png) |

| Water Heater & Appliances | UPS Progress & Dimmer | Alarm & Color Light |
| :---: | :---: | :---: |
| ![Bathroom Boiler & Laundry](docs/images/bathroom.png) | ![System & Extras](docs/images/system.png) | ![Entryway Alarm & Nightlight](docs/images/entryway.png) |

## Included Cards (17)

| Card Type | Name | Description |
| :--- | :--- | :--- |
| `custom:matte-room-card` | Matte Room Card | Minimalist room tile with sensors, subtle background sparkline, aligned status pills, device-name status & badge promotion, active-only custom badges & navigation. |
| `custom:matte-control-tile` | Matte Control Tile | Compact toggle/sensor tile with auto-thresholds & 3-layout gradient sparklines (`background`, `bottom`, `right`). |
| `custom:matte-pill-bar` | Matte Pill Bar | Wrapping or scrolling rows of status, sensor, person location/avatar, scene, domain-smart conditional & expandable auto-count pills. |
| `custom:matte-pill-badge` | Matte Pill Badge *(Badge)* | Standalone matte pill registered as a native Home Assistant **Badge** for the top Badges row (native wrapping, drag-to-reorder & Visibility tab). |
| `custom:matte-summary-bar` | Matte Summary Bar | Hairline-divided home metrics bar with dynamic threshold coloring. |
| `custom:matte-climate-card` | Matte Climate Card | Large header temperature readout, aligned slider/marker, auto-filtered HVAC modes (incl. `dry`), optional `−`/`+` steppers, humidity, swing modes, presets, °C/°F & read-only mode. |
| `custom:matte-water-heater-card` | Matte Water Heater Card | Dedicated boiler card with aligned temperature slider/marker, operation modes, header power toggle, optional `−`/`+` steppers, power status, 2×2 switches, °C/°F & read-only mode. |
| `custom:matte-light-card` | Matte Light Card | Dedicated light card with auto-detected capabilities, brightness slider, Kelvin presets & color temp, RGB swatches/picker, Light Effects & `collapse_when_off`. |
| `custom:matte-appliance-card` | Matte Appliance Card | Progress bar & status pills for Washer, Dryer, Dishwasher & UPS. |
| `custom:matte-trend-card` | Matte 24h Trend Card | Interactive dual- or single-line glowing sparkline with scrub cursor, min/max extrema & inline `6h/24h/72h/7d` timeframe switcher. |
| `custom:matte-vacuum-card` | Matte Vacuum Card | Robot vacuum controls, battery badge, live auto-refreshing map, multi-room pick-and-clean, dock maintenance actions, compact-at-rest toggle & suction/mop/shortcut pills. |
| `custom:matte-media-player-card` | Matte Media Player Card | Album artwork or glowing icon, playback controls, glowing volume slider with inline level & drag-only bubble, and source pills. |
| `custom:matte-cover-card` | Matte Cover Card | Blinds, curtains, shutters & garage doors with glowing position/tilt sliders & Open/Stop/Close buttons. |
| `custom:matte-fan-card` | Matte Fan Card | Spinning fan toggle with glowing speed slider, oscillate, direction & preset mode pills. |
| `custom:matte-weather-card` | Matte Weather Card | Condition-tinted weather header, hairline metrics strip & daily/hourly forecast row. |
| `custom:matte-alarm-card` | Matte Alarm Card | Alarm control panel with glowing shield status, open-sensor warning strip, live countdown bar, smart collapsible keypad & keyboard digit entry. |
| `custom:matte-gauge-card` | Matte Gauge Card | Glowing 200° arc or horizontal bar hero sensor gauge with auto/custom thresholds. |
| `custom:matte-attention-card` | Matte Attention Card | Auto-surfacing alert grid for low batteries, open doors, high CO₂, active hazards & unavailable entities. |

## Theme Compatibility

All 17 cards automatically adapt to any Home Assistant theme (**light**, **dark**, or custom) using standard Home Assistant CSS variables (`--ha-card-background`, `--card-background-color`, `--ha-card-border-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`) with safe fallbacks.

For custom Matte themes, optional `--matte-*` overrides take precedence when defined:

- `--matte-card-bg`
- `--matte-card-inner-bg`
- `--matte-border-color`
- `--matte-text-primary`
- `--matte-text-secondary`
- `--matte-text-subtle`
- `--matte-icon-bg`
- `--matte-icon-color`
- `--matte-track-bg`

All 17 cards share unified concentric radius and typography tokens (`--mm-radius-*`, `--mm-focus-ring`) and automatically tint active card surfaces and accent text via `color-mix` with `--mm-bg` / `--mm-text` so contrast stays crisp on both light and dark themes.

All cards respect `prefers-reduced-motion: reduce` for transitions and continuous animations (fan spin, vacuum/cover/alarm pulse).

## Shared Interaction & Sensor Features

- **Structured Visual Editors**: All 17 cards follow Home Assistant's Tile-Card editor pattern—essential fields up top, paired 2-column grid rows, icon-labeled collapsible sections (collapsed by default), Title-Case selectors, and concise 1-line helper hints on non-obvious options.
- **Actions & Gestures**: All cards support `tap_action`, `hold_action` (500ms long-press / right-click), and `double_tap_action` (`more-info`, `toggle`, `navigate`, `url`, `call-service` / `perform-action`, `none`) with GUI `ui_action` pickers. Actions are **opt-in** by default—except `matte-control-tile` (controllable entities), `matte-light-card`, and `matte-fan-card`, which default `tap_action` to `toggle`, and `matte-room-card`, which defaults `tap_action` to `navigate` when `navigation_path` is set.
- **Inline Confirmations & Service Feedback**: Actions with `confirmation` render an inline matte overlay instead of native browser dialogs; service calls show subtle pending/error feedback, and missing entities render a clean dashed placeholder.
- **Accessibility & Touch Ergonomics**: Full keyboard navigation, `:focus-visible` rings, ARIA roles/labels, `tabular-nums` alignment for numeric readouts, `36px` slider touch targets with `touch-action: pan-y`, and `prefers-reduced-motion` support.
- **Native Haptic Feedback**: Triggers Home Assistant Companion App `haptic` events (`light`, `medium`, `selection`, `warning`) on taps, holds, slider commits, mode switches, and alarm keypad presses.
- **Secondary Info**: Supported cards accept `secondary_info: state | last-changed | last-updated | none` (with live 30-second relative time updates for `"5m ago"` timestamps).
- **Dynamic Sensor Thresholds**: `matte-control-tile`, `matte-summary-bar`, `matte-appliance-card`, and `matte-gauge-card` support `auto_color` (automatic `device_class` coloring for battery, CO₂, PM2.5, TVOC, temperature, and humidity) as well as custom `thresholds: [{ value, color }]` stops.

## Installation

### HACS (Recommended)

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=TehFlatch&repository=matte-minimal-cards&category=plugin)

1. Open **HACS** in Home Assistant.
2. Search for **Matte Minimal Cards** and click **Download**.
3. Reload your browser (clear cache if needed).

### Manual Installation

1. Download `matte-minimal-cards.js` from the [latest release](https://github.com/TehFlatch/matte-minimal-cards/releases/latest).
2. Copy it to `<config>/www/matte-minimal-cards.js`.
3. Add `/local/matte-minimal-cards.js` as a **JavaScript Module** in **Settings → Dashboards → Resources**.

## Usage & Configuration

### Matte Room Card (`custom:matte-room-card`)
Room summary tile with optional temperature/humidity sensors (vertical cards reserve metrics row height so cards with and without sensors stay aligned), optional background history sparkline, configurable `icon_tap_action` icon circle, visual-only `badges`, and tap navigation. Its custom visual editor (`matte-room-card-editor`) uses collapsible sections (`Secondary Entities`, `Sensors & Sparkline` with `sparkline_color` accent/hex picker, `Badge Behavior & Display`, and `Interactions`), exposes per-badge `show_when_inactive` toggles, and supports all 12 `status_entity` domains.

```yaml
type: custom:matte-room-card
name: Living Room
icon: mdi:sofa
layout: vertical # vertical | horizontal
navigation_path: /lovelace/living-room
temperature_entity: sensor.living_room_temperature
humidity_entity: sensor.living_room_humidity
status_entity: light.living_room
badges: # Visual-only mini status indicators (entity ID string or { entity, icon, show_when_inactive })
  - entity: binary_sensor.living_room_window
    icon: mdi:window-open-variant
  - entity: lock.front_door
    show_when_inactive: true # Stay visible even when active_only_badges is true
include_badges_in_status: true # Promote active badges to status pill & icon glow
active_only_badges: false # Hide idle/off mini badges while keeping active ones visible
show_sparkline: true # Subtle background history sparkline (defaults to temperature/humidity)
sparkline_hours: 12  # Lookback window (1–72h)
secondary_info: state # state | last-changed | last-updated | none
icon_tap_action: # Optional; no default unless configured
  action: toggle
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | string | Required | Room title. |
| `icon` | string | `mdi:home` | Room icon (tapping icon triggers `icon_tap_action` when configured). |
| `layout` | string | `vertical` | `vertical` or `horizontal`. |
| `navigation_path` | string | — | Dashboard path opened on card tap (sets default `tap_action` to `navigate`). |
| `temperature_entity` | string | — | Temperature sensor entity. |
| `humidity_entity` | string | — | Humidity sensor entity. |
| `status_entity` | string | — | Entity driving active state highlight, device-name status label (pulled from HA device registry, falling back to entity name), and default target for `icon_tap_action`. |
| `badges` | list | `[]` | Visual-only mini status icon indicators (`entity_id` strings or `{ entity, icon?, show_when_inactive? }` objects; configurable with icon and `show_when_inactive` controls in the visual editor). |
| `include_badges_in_status` | boolean | `true` | Promote active secondary badge entities into the status pill and room icon glow (critical alerts first, then main `status_entity`, then badges in configured order; falls back to main entity's off/idle state or `Off` for badge-only cards). |
| `active_only_badges` | boolean | `false` | Hide idle/off mini badges while keeping active/critical badges visible (use `show_when_inactive: true` on individual badge objects to keep specific badges pinned). Status promotion still inspects all configured badges. |
| `show_sparkline` | boolean | `false` | Render a subtle edge-to-edge background history sparkline with vertical gradient fill behind the room card. |
| `sparkline_entity` | string | `temperature_entity` or `humidity_entity` | Optional numeric sensor override for the background sparkline. |
| `sparkline_hours` | number | `12` | Sparkline history lookback window (`1`–`72`). |
| `sparkline_color` | string | Auto (severity / device class / status) | Optional accent name (`amber`, `blue`, `cyan`, `green`, `red`) or hex color override for the sparkline. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `icon_tap_action` | action | `none` | Optional gesture action on the room icon (no default unless configured). |
| `tap_action` | action | `navigate` (if `navigation_path` set), else `none` | Card tap gesture action. |
| `hold_action` / `double_tap_action` | action | `none` | Optional hold and double-tap gesture actions (opt-in). |

### Matte Control Tile (`custom:matte-control-tile`)
Compact tap-to-toggle or sensor tile with automatic `device_class` threshold coloring, optional glowing micro-sparkline, `secondary_info`, and full gesture actions.

```yaml
type: custom:matte-control-tile
entity: sensor.living_room_co2
name: Living Room CO₂
icon: mdi:molecule-co2
accent: amber          # amber | blue | cyan | green | red
auto_color: true       # Smart device_class severity colors
show_sparkline: true         # Glowing mini history sparkline
sparkline_layout: background # background | bottom | right
sparkline_hours: 12          # Lookback window (1–72h)
secondary_info: state  # state | last-changed | last-updated | none
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | Any controllable or sensor entity. |
| `name` | string | Entity friendly name | Custom display label. |
| `icon` | string | Entity icon | Icon override. |
| `accent` | string | `amber` | `amber`, `blue`, `cyan`, `green`, or `red`. |
| `auto_color` | boolean | `true` | Automatically color numeric sensors by `device_class` thresholds. |
| `thresholds` | list | — | Custom `[{ value, color }]` severity stops overriding `auto_color`. |
| `show_sparkline` | boolean | `false` | Render a mini history sparkline with soft gradient fill. |
| `sparkline_layout` | string | `background` | `background` (1-row edge-to-edge faded overlay behind icon/text), `bottom` (2-row full-width sparkline below header), or `right` (inline on wide tiles, auto-falls back to `background` below `240px`). |
| `sparkline_hours` | number | `12` | Sparkline history lookback window (`1`–`72`). |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` | action | `toggle` (controllable entities), else `none` | Card tap gesture action (set `{ action: none }` to disable). |
| `hold_action` / `double_tap_action` | action | `none` (opt-in) | Optional hold and double-tap gesture actions. |

### Matte Pill Bar (`custom:matte-pill-bar`)
Wrapping or horizontally scrolling pill bar (`rows: 'auto'`) for sensors, people (showing the matching Home Assistant zone/area icon or optional circular `entity_picture` avatar with status dot beside their name and formatted location), scenes, domain-smart conditional active-only alerts with semantic accents, and zero-hiding auto-count pills with an expandable inline drawer (1-tap entity toggle/more-info and bulk `"Turn all off"` / `"Lock all"` / `"Close all"` chips). Collapses cleanly to zero height when empty (`hide_when_empty: true`).

```yaml
type: custom:matte-pill-bar
layout: wrap            # wrap | scroll
align: left             # left | center | right
show_person_picture: false
entities:
  - person.member_1
  - sensor.outside_temperature
  - scene.movie_night
active_only_entities: # Domain-smart matching (unlocked, open, heat/cool, playing, etc.)
  - lock.front_door
  - climate.living_room
  - binary_sensor.balcony_door
count_domains: # Auto-count presets hidden when 0; tap to expand inline drawer
  - light
  - door
  - window
  - lock
exclude_entities:
  - light.accent_strip
count_pills: # Optional custom YAML count pills
  - name: Motion
    icon: mdi:motion-sensor
    domain: binary_sensor
    device_class: motion
    color: cyan
    hide_when_zero: true
hide_when_empty: true
empty_text: All clear
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities` | list | `[]` | Always-visible entity pills. |
| `active_only_entities` | list | `[]` | Plain entity list shown only when active using domain-smart defaults (`on`, `open`/`opening`, `unlocked`/`jammed`, `heat`/`cool`, `playing`/`buffering`, `cleaning`/`returning`/`error`, armed alarms, `home`, active timers, positive numeric sensors) with semantic accent colors (red/amber/cyan/blue/green). |
| `count_domains` | list | `[]` | GUI-selectable auto-count presets (`light`, `door`, `window`, `lock`, `climate`, `cover`, `media_player`, `person`) that scan `hass.states` and hide automatically when `0`. Tapping a count pill (when no custom `tap_action` overrides it) expands an inline drawer with 1-tap entity chips and an optional bulk action chip. |
| `count_pills` | list | `[]` | Optional custom YAML count pills (`{ name?, icon?, domain?, device_class?, entities?, state?, color?, hide_when_zero?, tap_action? }`). |
| `exclude_entities` | list | `[]` | Entity IDs excluded from `count_domains` and domain-scanned `count_pills`. |
| `include_groups` | boolean | `false` | Include HA group entities (`attributes.entity_id` arrays) in auto-counts (skipped by default to avoid double-counting). |
| `layout` | string | `wrap` | `wrap` (multi-line wrapping) or `scroll` (single-row horizontal scroll). |
| `align` | string | `left` | Pill alignment: `left`, `center`, or `right`. |
| `show_person_picture` | boolean | `false` | Show circular `entity_picture` avatar with status dot on `person.*` pills (falls back to zone/area icon when unavailable). |
| `hide_when_empty` | boolean | `true` | Collapse the bar to zero height when no pills are visible. When `false`, displays a single calm matte pill. |
| `empty_text` | string | `All clear` | Text shown when `hide_when_empty` is `false` and 0 pills are visible. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional gesture actions on pills (opt-in; custom `count_pills` can override `tap_action` per pill; count pills expand their inline drawer when no `tap_action` overrides them). |

### Matte Pill Badge (`custom:matte-pill-badge`)
Standalone single-entity matte pill registered as a native Home Assistant **Custom Badge** (`window.customBadges`) for the dashboard header **Badges** row. Each badge hugs its text width, wraps natively, supports drag-to-reorder and Home Assistant's built-in **Visibility** tab, and shares the same smart domain/person formatting as `matte-pill-bar`.

```yaml
type: custom:matte-pill-badge
entity: person.member_1
highlight_when_active: false
show_entity_picture: false
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | Entity displayed in the badge (person, sensor, lock, climate, binary sensor, scene, etc.). |
| `name` | string | Entity friendly name | Optional display label override. |
| `icon` | string | Auto by domain / zone | Optional icon override (people default to their current Home Assistant zone/area icon). |
| `color` | string | Auto | Optional accent name (`amber`, `blue`, `cyan`, `green`, `red`) or custom hex color for icon and active highlight. |
| `highlight_when_active` | boolean | `false` | Adds a tinted border and subtle glow while the entity is active. |
| `show_entity_picture` | boolean | `false` | Displays circular `entity_picture` avatar with status dot on `person.*` entities. |
| `tap_action` | action | `more-info` | Tap gesture action (defaults to `more-info`; set `{ action: none }` to disable). |
| `hold_action` / `double_tap_action` | action | `none` | Optional hold and double-tap gesture actions. |

### Matte Summary Bar (`custom:matte-summary-bar`)
4-column hairline-divided metrics strip for key home values.

```yaml
type: custom:matte-summary-bar
entities:
  - sensor.home_power
  - sensor.average_temperature
  - sensor.lights_on
  - sensor.doors_open
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities` | list | Required | Sensor or state entities rendered in equal columns. |

### Matte Climate Card (`custom:matte-climate-card`)
Dedicated `climate` card with a header power toggle, large current-temperature & optional humidity readout, live current-temperature track marker, optional `−` / `+` steppers, automatic °C/°F unit & entity-derived bounds, customizable gradient colors, auto-filtered HVAC mode buttons (including `dry`), and fan/swing/preset mode pills.

```yaml
type: custom:matte-climate-card
entity: climate.living_room_ac
name: Living Room AC
icon: mdi:thermostat # Optional override
humidity_entity: sensor.living_room_humidity # Optional; falls back to current_humidity attr
show_power: true             # Optional top-right power toggle (auto-detected by default)
show_steppers: true          # Optional − / + temperature buttons
show_swing_modes: true       # Optional swing mode pills when swing_modes exists
hvac_modes:                  # Optional override; auto-filtered from entity hvac_modes if omitted
  - heat
  - cool
  - dry
  - off
min_temp: 16
max_temp: 30
step: 0.5
cold_color: [56, 189, 248] # Optional RGB or hex (#38BDF8)
hot_color: [245, 158, 11]  # Optional RGB or hex (#F59E0B)
read_only: false             # Optional display-only mode
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `climate` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by HVAC mode | Icon override. |
| `humidity_entity` | string | — | Optional humidity sensor shown in header (falls back to `attributes.current_humidity`). |
| `hvac_modes` | list | Auto from `attributes.hvac_modes` | Optional subset/order of HVAC modes (`heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`, `off`). |
| `show_power` | boolean | Auto from supported features | Show/hide the top-right header power toggle (`turn_on`/`turn_off`, falling back to `set_hvac_mode`). |
| `show_steppers` | boolean | `false` | Show `−` / `+` temperature stepper buttons flanking the slider (respects `step` and `read_only`). |
| `show_swing_modes` | boolean | `true` | Show swing mode pills when `attributes.swing_modes` is available and the unit is on. |
| `min_temp` / `max_temp` / `step` | number | Entity attrs or `16`–`30` / `0.5` (`60`–`86` / `1` °F) | Slider bounds and step (auto-detects °C/°F from Home Assistant unit system). |
| `cold_color` / `hot_color` | `[r,g,b]` or hex | `[56,189,248]` / `[245,158,11]` | Slider gradient & glow colors. |
| `read_only` | boolean | `false` | Display-only mode: disables slider, steppers, and mode/fan/swing/preset controls so they only indicate state. |

### Matte Water Heater Card (`custom:matte-water-heater-card`)
Dedicated `water_heater` card separated from climate, with a header power toggle, glowing blue-to-orange temperature slider with optional `−` / `+` steppers, automatic °C/°F bounds, live current-temperature track marker, operation mode pills, optional live power readout, and a 2×2 switch grid.

```yaml
type: custom:matte-water-heater-card
entity: water_heater.electric_water_heater
name: Water Heater
icon: mdi:water-boiler
min_temp: 40
max_temp: 75
step: 1
show_modes: true             # Operation mode pills from operation_list
show_power: true             # Header power toggle button
show_steppers: false         # Optional − / + temperature buttons
cold_color: [56, 189, 248] # Optional RGB or hex (#38BDF8)
hot_color: [245, 158, 11]  # Optional RGB or hex (#F59E0B)
read_only: false             # Optional display-only mode
power_entity: sensor.water_heater_power
switches:
  - switch.boiler_boost
  - switch.boiler_eco
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `water_heater` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:water-boiler` | Icon override. |
| `min_temp` / `max_temp` / `step` | number | Entity attrs or `40`–`75` / `1` (`100`–`165` °F) | Slider bounds and step (auto-detects °C/°F from Home Assistant unit system). |
| `show_modes` | boolean | `true` | Show operation mode pills from `attributes.operation_list` (respects `read_only`). |
| `show_power` | boolean | Auto when supported | Show header power toggle button (respects `read_only`). |
| `show_steppers` | boolean | `false` | Show `−` / `+` temperature stepper buttons flanking the slider (respects `step` and `read_only`). |
| `power_entity` | string | — | Power sensor shown in header (`Heating · X W` above 10 W, `X W standby` at 0–10 W). |
| `switches` | list | `[]` | Switch entities rendered in a 2×2 grid. |
| `cold_color` / `hot_color` | `[r,g,b]` or hex | `[56,189,248]` / `[245,158,11]` | Slider gradient & glow colors. |
| `read_only` | boolean | `false` | Display-only mode: disables temperature slider, steppers, power toggle, mode pills, and nested switch controls so they only indicate state. |

### Matte Light Card (`custom:matte-light-card`)
Dedicated `light` card with tap-to-toggle header, automatic capability detection from `supported_color_modes`, optional `collapse_when_off` mode, glowing brightness slider (cleanly calling `light.turn_off` at `0%`), glowing warm-to-cool Kelvin `color_temp` slider with quick `2700K` / `4000K` / `5500K` preset chips, evenly distributed RGB swatches + custom color picker, and optional light effect pills. When both `color_support` and `color_temp` are enabled, a `Color` | `White` tab toggle keeps controls compact.

```yaml
type: custom:matte-light-card
entity: light.living_room
name: Living Room Light
icon: mdi:lightbulb
# dimmable, color_support, and color_temp are auto-detected from supported_color_modes when omitted
collapse_when_off: false # Hide controls when light is off
show_effects: false      # Show effect pills from effect_list
accent: amber            # amber | blue | cyan | green | red
secondary_info: state
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `light` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:lightbulb` | Icon override. |
| `dimmable` | boolean | Auto from `supported_color_modes` | Show glowing brightness slider (explicit `true`/`false` overrides auto-detection). |
| `color_support` | boolean | Auto from `supported_color_modes` | Show 8 matte color swatches + custom color picker (explicit value overrides auto-detection). |
| `color_temp` | boolean | Auto from `supported_color_modes` | Show glowing Kelvin slider + quick `2700K` / `4000K` / `5500K` chips filtered to the light's Kelvin range. |
| `collapse_when_off` | boolean | `false` | Collapse controls into a compact header row while the light is off. |
| `show_effects` | boolean | `false` | Render effect selector pills from `attributes.effect_list`. |
| `accent` | string | `amber` | Fallback glow color when `rgb_color` is absent. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` | action | `toggle` | Header tap gesture action (set `{ action: none }` to disable). |
| `hold_action` / `double_tap_action` | action | `none` (opt-in) | Optional hold and double-tap gesture actions on header. |

### Matte Appliance Card (`custom:matte-appliance-card`)
Glowing progress bar, phase/remaining-time readout, and sensor pills for washers, dryers, dishwashers, and UPS units.

```yaml
type: custom:matte-appliance-card
name: Washer
icon: mdi:washing-machine
running_entity: binary_sensor.washer_running
progress_entity: sensor.washer_progress
time_left_entity: sensor.washer_remaining_time
phase_entity: sensor.washer_phase
idle_text_entity: sensor.washer_status
idle_prefix: "Status: "
always_show_bar: false
accent: blue # amber | blue | cyan | green | red
pills:
  - sensor.washer_power
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | string | Required | Appliance name. |
| `progress_entity` | string | Required | Numeric 0–100 progress sensor. |
| `running_entity` | string | — | Binary/state entity indicating active cycle. |
| `time_left_entity` | string | — | Remaining time sensor. |
| `phase_entity` | string | — | Current cycle phase sensor. |
| `idle_text_entity` / `idle_prefix` | string | — | Subtitle shown when idle. |
| `always_show_bar` | boolean | `false` | Keep progress bar visible when idle. |
| `accent` | string | `blue` | `amber`, `blue`, `cyan`, `green`, or `red`. |
| `pills` | list | `[]` | Extra telemetry pills below the bar. |

### Matte 24h Trend Card (`custom:matte-trend-card`)
Smooth single- or dual-line SVG sparklines with interactive hover/drag scrub cursor (vertical hairline, glowing dots, exact timestamp & interpolated legend readouts), optional min/max summary, inline `6h | 24h | 72h | 7d` timeframe switcher, customizable line colors, and timestamp-preserving history resampling.

```yaml
type: custom:matte-trend-card
primary_entity: sensor.indoor_temperature
primary_label: Indoor       # Optional; falls back to entity friendly_name
primary_color: amber        # Optional accent name, hex, or [r, g, b]
secondary_entity: sensor.outdoor_temperature
secondary_label: Outdoor    # Optional; falls back to entity friendly_name
secondary_color: blue       # Optional accent name, hex, or [r, g, b]
hours: 24
decimals: 1                 # Optional decimal precision override
show_extrema: true          # Optional ↓ min · ↑ max range summary
show_range_selector: true   # Optional inline 6h | 24h | 72h | 7d switcher
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `primary_entity` | string | Required | Primary history sensor. |
| `primary_label` | string | Entity friendly name | Legend label for primary line. |
| `primary_color` | color | `#F59E0B` (amber) | Accent name, hex, or `[r, g, b]` for primary line. |
| `secondary_entity` | string | — | Optional secondary history sensor. |
| `secondary_label` | string | Entity friendly name | Legend label for secondary line. |
| `secondary_color` | color | `#60A5FA` (blue) | Accent name, hex, or `[r, g, b]` for secondary line. |
| `hours` | number | `24` | Default lookback window in hours (`1`–`168`). |
| `decimals` | number | Auto | Optional fixed decimal places (`0`–`4`) for legend & extrema values. |
| `show_extrema` | boolean | `false` | Show `↓ min · ↑ max` range summary below the chart. |
| `show_range_selector` | boolean | `false` | Show inline `6h \| 24h \| 72h \| 7d` timeframe switcher. |

### Matte Vacuum Card (`custom:matte-vacuum-card`)
Full robot vacuum control card with pulsing status icon, battery badge, cleaned area/duration telemetry, Start/Pause/Stop/Dock/Spot/Locate controls, collapsible live auto-refreshing map preview, multi-room pick-and-clean chips, dock maintenance actions (Empty Bin / Wash Mop / Dry Mop), compact-when-docked option, suction/mop selectors, and room/zone shortcuts.

```yaml
type: custom:matte-vacuum-card
entity: vacuum.roborock_s8
name: Roborock S8
icon: mdi:robot-vacuum
battery_entity: sensor.roborock_s8_battery # Optional; falls back to battery_level attr
area_entity: sensor.roborock_s8_cleaning_area
time_entity: sensor.roborock_s8_cleaning_time
map_entity: image.roborock_s8_map
map_expanded: false
map_refresh_seconds: 10     # Auto-refresh map while cleaning/returning (0 disables)
fan_speed_entity: select.roborock_s8_fan_speed # Optional; falls back to fan_speed_list attr
mop_entity: select.roborock_s8_mop_intensity
clean_rooms_service: vacuum.send_command # Or integration service e.g. dreame_vacuum.vacuum_clean_segment
rooms:
  - name: Kitchen
    id: 16
    icon: mdi:silverware-fork-knife
  - name: Living Room
    id: 17
    icon: mdi:sofa
dock_actions:
  - button.roborock_s8_empty_dustbin
  - button.roborock_s8_wash_mop
  - button.roborock_s8_dry_mop
shortcuts:
  - script.clean_kitchen
  - script.clean_living_room
compact_when_docked: false  # Collapse pill sections behind an "Options" toggle while docked
accent: cyan # cyan | blue | amber | green | red
show_spot: true
show_locate: true
show_stop: true
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `vacuum` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:robot-vacuum` | Icon override. |
| `battery_entity` | string | — | Battery sensor (falls back to `attributes.battery_level`). |
| `area_entity` / `time_entity` | string | — | Optional telemetry pills for area and duration. |
| `map_entity` | string | — | `camera` or `image` entity for collapsible map preview. |
| `map_expanded` | boolean | `false` | Expand the map preview by default. |
| `map_refresh_seconds` | number | `10` | Live map cache-busting refresh interval in seconds while `cleaning` or `returning` when expanded (`0` disables). |
| `rooms` | list | `[]` | Multi-room pick-and-clean definitions (`{ name, id, icon? }`). Select one or more chips, then tap **Clean (N)**. |
| `clean_rooms_service` | string | `vacuum.send_command` | Service called when cleaning selected `rooms` (e.g. `vacuum.send_command`, `dreame_vacuum.vacuum_clean_segment`, `roborock.vacuum_clean_segment`, or a `script.*`). |
| `clean_rooms_command` | string | `app_segment_clean` | Command parameter sent when `clean_rooms_service` is `vacuum.send_command`. |
| `dock_actions` | list | `[]` | Buttons, scripts, switches, or scenes for dock maintenance (Empty Bin, Wash Mop, Dry Mop) with smart icon defaults. |
| `fan_speed_entity` | string | — | `select` entity for suction speed (falls back to `fan_speed_list`). |
| `mop_entity` | string | — | `select` entity for mop intensity/mode pills. |
| `shortcuts` | list | `[]` | Scripts, buttons, scenes, or switches for room/zone shortcuts. |
| `compact_when_docked` | boolean | `false` | Collapse secondary pill sections behind an inline **Options** toggle while docked. |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |
| `show_spot` / `show_locate` / `show_stop` | boolean | `true` | Show/hide Spot, Locate, and Stop action buttons. |

### Matte Media Player Card (`custom:matte-media-player-card`)
Media player card with rounded album artwork (or glowing icon), live title/artist/app subtitle, power toggle, Previous/Play-Pause/Next controls, glowing volume slider with inline volume percentage readout and drag-only bubble, mute toggle, and source pills.

```yaml
type: custom:matte-media-player-card
entity: media_player.living_room_tv
name: Living Room TV
icon: mdi:cast
accent: blue # blue | cyan | amber | green | red
show_artwork: true
show_volume: true
show_sources: true
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `media_player` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:cast` | Icon shown when artwork is hidden/unavailable. |
| `accent` | string | `blue` | `blue`, `cyan`, `amber`, `green`, or `red`. |
| `show_artwork` | boolean | `true` | Display `entity_picture` artwork thumbnail when active. |
| `show_volume` | boolean | `true` | Show mute button and glowing volume slider. |
| `show_sources` | boolean | `true` | Show source selector pills when `source_list` is present. |

### Matte Cover Card (`custom:matte-cover-card`)
Cover card for blinds, shades, curtains, shutters, gates, windows, doors, awnings, and garage doors with device-class icons, glowing position & optional tilt sliders, and Open/Stop/Close controls.

```yaml
type: custom:matte-cover-card
entity: cover.living_room_blinds
name: Living Room Blinds
accent: blue # blue | cyan | amber | green | red
show_position: true
show_tilt: false
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `cover` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by `device_class` | Icon override. |
| `accent` | string | `blue` | `blue`, `cyan`, `amber`, `green`, or `red`. |
| `show_position` | boolean | `true` | Show glowing position slider (0–100%) when supported. |
| `show_tilt` | boolean | `false` | Show glowing tilt slider when `current_tilt_position` exists. |

### Matte Fan Card (`custom:matte-fan-card`)
Fan & air purifier card with tap-to-toggle header, smoothly spinning glowing fan icon when running, glowing speed percentage slider, oscillate/direction toggles, and preset mode pills.

```yaml
type: custom:matte-fan-card
entity: fan.bedroom_fan
name: Bedroom Fan
icon: mdi:fan
accent: cyan # cyan | blue | amber | green | red
show_percentage: true
show_oscillate: true
show_direction: true
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `fan` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:fan` | Icon override (rotates smoothly when on). |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |
| `show_percentage` | boolean | `true` | Show glowing speed percentage slider (0–100%). |
| `show_oscillate` | boolean | `true` | Show Oscillate pill when supported. |
| `show_direction` | boolean | `true` | Show Forward/Reverse direction pill when supported. |

### Matte Weather Card (`custom:matte-weather-card`)
Weather card with condition-mapped glowing icon circle, large temperature readout, hairline-divided metrics strip (humidity, wind, pressure/feels like), and cached 15-minute daily or hourly forecast columns via `weather.get_forecasts`.

```yaml
type: custom:matte-weather-card
entity: weather.forecast_home
name: Home Weather
show_details: true
show_forecast: true
forecast_type: daily # daily | hourly
forecast_count: 5    # 3 to 7
accent: cyan         # cyan | blue | amber | green | red
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `weather` entity. |
| `name` | string | Entity friendly name | Location / card title. |
| `show_details` | boolean | `true` | Show humidity, wind speed & pressure/apparent temp strip. |
| `show_forecast` | boolean | `true` | Show forecast columns below details. |
| `forecast_type` | string | `daily` | `daily` or `hourly`. |
| `forecast_count` | number | `5` | Number of forecast columns (`3`–`7`). |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |

### Matte Alarm Card (`custom:matte-alarm-card`)
Alarm control panel card compatible with Alarmo, Ring, SimpliSafe, and HA Manual Alarm—featuring a glowing/pulsing status shield, status badge, live arming/pending countdown bar, open-sensor warning strip, Disarm & auto-detected Arm mode buttons, smart collapsible PIN keypad (with keyboard `0–9`/`Backspace`/`Escape`/`Enter` entry and `code_format: text` support), and `"Invalid PIN"` rejection feedback.

```yaml
type: custom:matte-alarm-card
entity: alarm_control_panel.home_alarm
name: Home Alarm
keypad_mode: auto # auto | always | never (backwards-compatible with show_keypad: false)
monitored_sensors: # Optional; also reads Alarmo's open_sensors attribute automatically
  - binary_sensor.front_door
  - binary_sensor.living_room_window
states: # Optional; auto-detected from supported_features if omitted
  - armed_home
  - armed_away
  - armed_night
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `alarm_control_panel` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by alarm state | Icon override. |
| `states` | list | Auto from `supported_features` | Subset/order of `armed_home`, `armed_away`, `armed_night`, `armed_vacation`, `armed_custom_bypass`. |
| `keypad_mode` | string | `auto` | `auto` (expands when a code-requiring action is tapped), `always` (always shown when code is supported), or `never` (opens HA more-info). Legacy `show_keypad: false` maps to `never`. |
| `monitored_sensors` | list | `[]` | Entities checked for open/unlocked states and surfaced in an amber warning strip before arming (automatically merges Alarmo `attributes.open_sensors`). |

### Matte Gauge Card (`custom:matte-gauge-card`)
Hero sensor card with a glowing 200° SVG arc or horizontal bar gauge and automatic/custom severity thresholds.

```yaml
type: custom:matte-gauge-card
entity: sensor.server_ups_battery
name: Server UPS
style: arc        # arc | bar
min: 0
max: 100
auto_color: true
accent: cyan      # cyan | blue | amber | green | red
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `sensor` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Entity icon / `mdi:gauge` | Icon override. |
| `style` | string | `arc` | `arc` (200° glowing SVG arc) or `bar` (glowing horizontal bar). |
| `min` / `max` / `unit` | number / string | `0` / `100` / Entity unit | Scale bounds and display unit. |
| `auto_color` | boolean | `true` | Automatic `device_class` threshold coloring. |
| `thresholds` | list | — | Custom `[{ value, color }]` severity stops. |
| `accent` | string | `cyan` | Fallback accent when no threshold applies. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |

### Matte Attention Card (`custom:matte-attention-card`)
Dynamic alert grid that auto-surfaces only entities needing attention (low battery, high CO₂, unlocked locks, open doors/windows, active leaks/smoke, triggered alarms, vacuum errors, or unavailable entities).

```yaml
type: custom:matte-attention-card
title: Needs Attention
entities:
  - lock.front_door
  - binary_sensor.balcony_door
  - sensor.living_room_co2
  - sensor.button_battery
battery_threshold: 25
co2_threshold: 1000
include_unavailable: true
hide_when_empty: false
columns: 2
```

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | string | `Needs Attention` | Header title shown alongside the alert count badge. |
| `entities` | list | Required | Entities monitored automatically for issues. |
| `rules` | list | `[]` | Custom `{ entity, below?, above?, state?, label?, icon?, color? }` rules. |
| `battery_threshold` | number | `25` | Flag battery sensors at or below this percentage. |
| `co2_threshold` | number | `1000` | Flag CO₂ sensors at or above this ppm. |
| `include_unavailable` | boolean | `true` | Surface entities whose state is `unavailable`. |
| `hide_when_empty` | boolean | `false` | Hide the entire card when there are no alerts (otherwise shows "All clear"). |
| `columns` | number | `2` | Grid columns (`1` or `2`). |

## Development

```bash
npm install
npm run build         # Local Home Assistant build -> ../../www/matte-minimal-cards.js
npm run watch         # Watch mode for local Home Assistant dev
npm run build:release # Release build -> dist/matte-minimal-cards.js
```

To preview all cards standalone without Home Assistant, run `npm run build:release`, serve the repo root (e.g. `python3 -m http.server 8080`), and open `/index.html`.

## Support

Found a bug or have a request? [Open an issue](https://github.com/TehFlatch/matte-minimal-cards/issues).

## License

MIT — see [LICENSE](LICENSE).
