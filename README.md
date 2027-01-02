# Matte Minimal Cards

A minimalist, matte-styled suite of **20 custom Lovelace cards and 1 native Home Assistant badge** built with Lit and TypeScript. Every card shares a calm dark/light adaptive surface language, luminous accent feedback, crisp `tabular-nums` alignment, and a unified Home Assistant visual editor modeled after the native Tile card.

- **Light & Dark Adaptive**: Uses Home Assistant theme variables with optional `--matte-*` overrides and `color-mix` contrast-safe active surfaces.
- **Unified Visual Editors**: Essential fields up top, paired 2-column rows, icon-labeled collapsible sections, and inline helper hints — plus custom editors `matte-room-card-editor` (per-badge icon, accent color, and visibility controls), `matte-light-card-editor` (live scene search and pinning), and `matte-vacuum-card-editor` (visual **Rooms** editor with Home Assistant Area auto-fill).
- **Native Badge Support**: Includes `custom:matte-pill-badge`, registered as a native Home Assistant Custom Badge (`window.customBadges`) for the dashboard header **Badges** row.
- **Rich Interactions & Feedback**: Configurable `tap_action`, `hold_action`, and `double_tap_action`, inline matte confirmation overlays, Companion App haptics, live service pending/error states, and dashed missing-entity placeholders.
- **Accessible & Motion-Aware**: Keyboard navigation, `:focus-visible` rings, ARIA roles/labels, `36px` slider touch targets with `touch-action: pan-y`, and full `prefers-reduced-motion` support.

## Contents

- [Preview](#preview)
- [Included Cards & Badge](#included-cards--badge)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Card Setup & Usage](#card-setup--usage)
  - [Dashboard Layout, Rooms & Navigation](#dashboard-layout-rooms--navigation)
  - [Climate, Lighting & Environment](#climate-lighting--environment)
  - [Media, Appliances & Robotics](#media-appliances--robotics)
  - [Security, Monitoring & Trends](#security-monitoring--trends)
- [Theme Compatibility](#theme-compatibility)
- [Development & Release Workflow](#development--release-workflow)
- [Support](#support)
- [License](#license)

## Preview

### Dark Mode Highlights

| Climate | Water Heater | Weather |
| :---: | :---: | :---: |
| ![Matte Climate Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/climate-cool-active-dark.png) | ![Matte Water Heater Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/water-heater-active-dark.png) | ![Matte Weather Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/weather-sunny-daily-dark.png) |

| Light | Media Player | 24h Trend |
| :---: | :---: | :---: |
| ![Matte Light Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-rgb-on-dark.png) | ![Matte Media Player Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/media-player-playing-dark.png) | ![Matte 24h Trend Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/trend-dual-line-dark.png) |

### Adaptive Light Mode

| Climate | Weather | Light (Kelvin & Effects) |
| :---: | :---: | :---: |
| ![Matte Climate Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/climate-cool-active-light.png) | ![Matte Weather Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/weather-sunny-daily-light.png) | ![Matte Light Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-kelvin-effects-light.png) |

Every card adapts automatically to Home Assistant **light**, **dark**, and custom themes. Dark and Light screenshots for every card are shown in [Card Setup & Usage](#card-setup--usage) below.

> **Note:** Previews are sourced directly from the Playwright visual regression suite (`tests/ui/__screenshots__/visual/cards.visual.spec.ts/`).

## Included Cards & Badge

| Card Type | Name | Description |
| :--- | :--- | :--- |
| `custom:matte-room-card` | [Matte Room Card](#matte-room-card-custommatte-room-card) | Minimalist room tile with sensors, subtle background sparkline, aligned status pills, device-name status & badge promotion, active-only custom badges & navigation. |
| `custom:matte-control-tile` | [Matte Control Tile](#matte-control-tile-custommatte-control-tile) | Compact toggle/sensor tile with auto-thresholds & 3-layout gradient sparklines (`background`, `bottom`, `right`). |
| `custom:matte-pill-bar` | [Matte Pill Bar](#matte-pill-bar-custommatte-pill-bar) | Wrapping or scrolling rows of status, sensor, person location/avatar, scene, domain-smart conditional & expandable auto-count pills. |
| `custom:matte-pill-badge` | [Matte Pill Badge](#matte-pill-badge-custommatte-pill-badge) *(Badge)* | Standalone matte pill registered as a native Home Assistant **Badge** for the top Badges row (native wrapping, drag-to-reorder & Visibility tab). |
| `custom:matte-summary-bar` | [Matte Summary Bar](#matte-summary-bar-custommatte-summary-bar) | Hairline-divided home metrics bar with dynamic threshold coloring. |
| `custom:matte-climate-card` | [Matte Climate Card](#matte-climate-card-custommatte-climate-card) | Large header temperature readout, header power toggle, aligned slider/marker, auto-filtered HVAC modes (incl. `dry`), optional `−`/`+` steppers, target & current humidity, swing modes, presets, scheduling, °C/°F & read-only mode. |
| `custom:matte-timer-card` | [Matte Timer Card](#matte-timer-card-custommatte-timer-card) | Dedicated HVAC delayed-action scheduler dialog backed by native HA `timer.*` / helper entities or a custom `script.*`, with live countdown and quick cancel. |
| `custom:matte-water-heater-card` | [Matte Water Heater Card](#matte-water-heater-card-custommatte-water-heater-card) | Dedicated boiler card with aligned temperature slider/marker, operation modes, header power toggle, optional `−`/`+` steppers, power status, 2×2 switches, °C/°F & read-only mode. |
| `custom:matte-light-card` | [Matte Light Card](#matte-light-card-custommatte-light-card) | Dedicated light card with auto-detected capabilities, brightness slider, Kelvin presets & color temp, RGB swatches/picker, Light Effects & `collapse_when_off`. |
| `custom:matte-fan-card` | [Matte Fan Card](#matte-fan-card-custommatte-fan-card) | Spinning fan toggle with glowing speed slider, oscillate, direction & preset mode pills. |
| `custom:matte-cover-card` | [Matte Cover Card](#matte-cover-card-custommatte-cover-card) | Blinds, curtains, shutters & garage doors with glowing position/tilt sliders, optional speed selector & Open/Stop/Close buttons. |
| `custom:matte-weather-card` | [Matte Weather Card](#matte-weather-card-custommatte-weather-card) | Condition-tinted weather header, hairline metrics strip & daily/hourly forecast row. |
| `custom:matte-media-player-card` | [Matte Media Player Card](#matte-media-player-card-custommatte-media-player-card) | Album artwork or glowing icon, playback controls, glowing volume slider with inline level & drag-only bubble, and source pills. |
| `custom:matte-appliance-card` | [Matte Appliance Card](#matte-appliance-card-custommatte-appliance-card) | Progress bar & status pills for Washer, Dryer, Dishwasher & UPS. |
| `custom:matte-vacuum-card` | [Matte Vacuum Card](#matte-vacuum-card-custommatte-vacuum-card) | Robot vacuum controls, battery badge, live auto-refreshing map, multi-room pick-and-clean (`vacuum.clean_area` / `send_command`), dock maintenance actions, compact-at-rest toggle & suction/mop/shortcut pills. |
| `custom:matte-alarm-card` | [Matte Alarm Card](#matte-alarm-card-custommatte-alarm-card) | Alarm control panel with glowing shield status, open-sensor warning strip, live countdown bar, smart collapsible keypad & keyboard digit entry. |
| `custom:matte-attention-card` | [Matte Attention Card](#matte-attention-card-custommatte-attention-card) | Auto-surfacing alert grid for low batteries, open doors, high CO₂, active hazards & unavailable entities. |
| `custom:matte-gauge-card` | [Matte Gauge Card](#matte-gauge-card-custommatte-gauge-card) | Glowing 200° arc or horizontal bar hero sensor gauge with auto/custom thresholds. |
| `custom:matte-trend-card` | [Matte 24h Trend Card](#matte-24h-trend-card-custommatte-trend-card) | Interactive dual- or single-line glowing sparkline with scrub cursor, min/max extrema & inline `6h/24h/72h/7d` timeframe switcher. |
| `custom:matte-lock-card` | [Matte Lock Card](#matte-lock-card-custommatte-lock-card) | Dedicated lock card with status glow, Lock / Unlock buttons, optional battery & door contact pills, inline unlock confirmation & delayed scheduling. |
| `custom:matte-battery-card` | [Matte Battery Card](#matte-battery-card-custommatte-battery-card) | Auto-discovered battery monitor sorted lowest-first with threshold colors, entity filtering & collapsible healthy list. |

## Installation

### Settings → Marketplace (Home Assistant 2026.11+, Recommended)

1. Open **Settings → Marketplace** in Home Assistant (existing HACS installs migrate automatically when upgrading to 2026.11+).
2. Accept the Marketplace first-run notice if prompted, then search for **Matte Minimal Cards** and install it (or add `https://github.com/TehFlatch/matte-minimal-cards` as a custom repository via link — connect your GitHub account in Marketplace settings to receive custom-repo updates).
3. Reload your browser if prompted.

### HACS (Home Assistant 2026.10 and older)

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=TehFlatch&repository=matte-minimal-cards&category=plugin)

1. Open **HACS** in Home Assistant.
2. Search for **Matte Minimal Cards** and click **Download**.
3. Reload your browser (clear cache if needed).

### Manual Installation

1. Download `matte-minimal-cards.js` from the [latest release](https://github.com/TehFlatch/matte-minimal-cards/releases/latest).
2. Copy it to `<config>/www/matte-minimal-cards.js`.
3. Add `/local/matte-minimal-cards.js?v=1.2.0` as a **JavaScript Module** in **Settings → Dashboards → Resources**.

> **Cache busting for `/local/` resources:** Home Assistant serves `/local/` files with a 31-day browser cache (`public, max-age=2678400`). On manual installs (and YAML-mode dashboard resources even when using HACS or Marketplace), bump the `?v=...` query string whenever you update the file. Storage-mode HACS (`?hacstag=...`) and Marketplace (`?v=<id>-<version>`) auto-version resource URLs automatically. If a client stays stale, do a hard browser refresh or open **Settings → Reset frontend cache** in the Home Assistant Companion app.

## Getting Started

### Adding Cards (Visual Editor)

1. Open a dashboard and click **Edit Dashboard** (pencil icon).
2. Click **Add Card** and search for **`Matte`**.
3. Choose any of the 20 cards to open its visual editor.

Every card uses Home Assistant's Tile-Card editor pattern: required entity/name fields sit at the top, paired options sit in 2-column rows, and optional settings live inside collapsed icon-labeled sections (`Appearance`, `Controls`, `Interactions`, etc.) with inline helper hints. **Matte Room Card** (`matte-room-card-editor`) and **Matte Light Card** (`matte-light-card-editor`) also ship custom visual editors for reordering/toggling room badges and searching/pinning live `select.*` light scenes.

### Adding the Native Badge (`custom:matte-pill-badge`)

1. Open a dashboard and click **Edit Dashboard**.
2. Click the **`+`** button in the top **Badges** row (above your sections/cards).
3. Search for **`Matte Pill Badge`** and select an entity.

Because it is registered as a native Home Assistant Custom Badge, each pill hugs its own text width, wraps naturally across viewports, supports drag-to-reorder, and integrates directly with Home Assistant's built-in **Visibility** tab.

### YAML Configuration

In any card or badge editor, click **Show Code Editor** to paste one of the YAML recipes below or to configure advanced YAML-only lists such as custom `thresholds`, `count_pills`, `rooms`, or `rules`.

### Shared Capabilities

- **Actions & Gestures**: All cards and the badge support `tap_action`, `hold_action` (500ms long-press / right-click), and `double_tap_action` (`more-info`, `toggle`, `navigate`, `url`, `perform-action`, `none`; legacy `call-service` remains supported for backward compatibility) via Home Assistant's GUI `ui_action` pickers. Actions are **opt-in** by default—except:
  - `matte-control-tile` (controllable domains) defaults `tap_action` to `toggle`.
  - `matte-light-card` defaults `tap_action` to `toggle`.
  - `matte-room-card` defaults `tap_action` to `navigate` when `navigation_path` is set.
  - `matte-pill-badge` defaults `tap_action` to `more-info`.

  ```yaml
  tap_action:
    action: perform-action
    perform_action: light.turn_on
    target:
      entity_id: light.living_room
    data:
      brightness_pct: 60
  ```
- **Delayed Scheduling (`show_schedule`)**: All nine controllable/scheduling cards (`climate`, `timer`, `water-heater`, `light`, `fan`, `cover`, `lock`, `media-player`, and `control-tile` on schedulable domains) share a unified timer dialog with preset chips (`15m`/`30m`/`1h`/`2h`) and quick-cancel controls. Out of the box (for admin users), each card automatically creates and manages its own Home Assistant `timer.matte_schedule_<entity>` helper (`restore: true`) and `matte_schedule_<entity>` automation for persistent cross-device countdowns that survive reloads and restarts, falling back cleanly to an in-browser timer if backend APIs are unavailable. Inline countdown indicators (`.schedule-sub-badge`) align on the same text baseline as each card's state readout.
- **Standardized Time & Duration Formatting**: All timers, remaining times, and relative timestamps share one compact, spaced, lowercase convention (`45s`, `22m`, `1h`, `1h 30m`, `5h 20m`, `… left`, `… ago`, `Just now`) powered by `src/utils/time.ts`. Numeric durations (`min`, `s`, `h`), `HH:MM(:SS)` strings, text durations, and ISO 8601 finish timestamps are normalized automatically.
- **State-Aware Lock & Opening Icons**: Lock entities dynamically swap icons and status-based auto accent colors (green when locked, red when unlocked) across cards such as Room Card, Control Tile, Pill Bar, Pill Badge, and Attention Card. Opening entities (`door`, `opening`, `garage_door`, `garage`, `window`, `shutter`) automatically swap between open and closed MDI icons while preserving custom non-opening icon overrides.
- **Debounced Temperature Controls**: Climate and Water Heater cards preview slider changes live while dragging, commit target temperatures on release, and debounce outgoing `set_temperature` service calls by 250ms so rapid stepper taps or adjustments don't flood your device.
- **Inline Confirmations & Feedback**: Actions with `confirmation` display an inline matte overlay instead of a browser dialog. Service calls show subtle pending/error feedback, and missing entities render a clean dashed placeholder.
- **Accessibility & Touch Ergonomics**: Keyboard navigation, `:focus-visible` rings, ARIA roles/labels, `tabular-nums` alignment, `36px` slider touch targets with `touch-action: pan-y`, and `prefers-reduced-motion` support across all components.
- **Native Haptic Feedback**: Triggers Home Assistant Companion App `haptic` events (`light`, `medium`, `selection`, `warning`) on taps, holds, slider commits, mode switches, and alarm keypad presses.
- **Secondary Info**: Supported cards accept `secondary_info: state | last-changed | last-updated | none` with live 30-second updates for relative timestamps (`"5m ago"`).
- **Dynamic Sensor Thresholds**: `matte-control-tile`, `matte-summary-bar`, `matte-appliance-card`, and `matte-gauge-card` support `auto_color` (automatic `device_class` coloring for battery, CO₂, PM2.5, TVOC, temperature, and humidity) as well as custom `thresholds: [{ value, color }]` stops (`summary-bar` accepts a per-entity map: `{ 'sensor.id': [{ value, color }] }`).

---

## Card Setup & Usage

### Dashboard Layout, Rooms & Navigation

#### Matte Room Card (`custom:matte-room-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Room Card vertical (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/room-vertical-active-dark.png) | ![Matte Room Card vertical (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/room-vertical-active-light.png) |
| ![Matte Room Card horizontal (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/room-horizontal-dark.png) | ![Matte Room Card horizontal (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/room-horizontal-light.png) |

Room summary tile with native Home Assistant `area_id` auto-discovery, optional temperature/humidity sensors, a subtle edge-to-edge background sparkline, aligned status pills, visual-only mini badges, and dashboard navigation.

**Setup & Usage**
- **Setup**: Pick an `area_id` to auto-discover the room `name`, `icon`, temperature/humidity sensors, sparkline source, and active room badges — or configure `name`, `icon`, `status_entity`, sensors, and `badges` manually. Under **Secondary Entities**, each badge supports an optional custom icon, **Accent Color**, and visibility override. Adjust `layout` (`vertical` or `horizontal`), optional `navigation_path`, **Sensors & Sparkline**, **Appearance** (including `exclude_entities`), and **Interactions**.
- **How to use**: Tap anywhere on the card to trigger `tap_action` (defaults to navigating to `navigation_path` when set). Configure `icon_tap_action` (for example, `toggle`) to control the room's primary light or device directly from the icon circle without navigating away.
- **Tips**: With `area_id` set, auto-discovered badges hide idle devices by default (`active_only_badges` defaults to `true`) while manual `badges` keep the existing `false` default. Vertical cards reserve metrics-row height automatically so rooms with and without sensors stay aligned in a grid. Pin individual must-see badges (like a door lock) with `show_when_inactive: true`, or set `accent` per badge to override its active color.

```yaml
# Zero-config using Home Assistant area_id auto-discovery
type: custom:matte-room-card
area_id: kitchen
navigation_path: /lovelace/kitchen
show_sparkline: true
exclude_entities:
  - light.kitchen_cabinet_debug
```

```yaml
# Manual configuration
type: custom:matte-room-card
name: Living Room
icon: mdi:sofa
layout: vertical # vertical | horizontal
navigation_path: /lovelace/living-room
temperature_entity: sensor.living_room_temperature
humidity_entity: sensor.living_room_humidity
status_entity: light.living_room
badges:
  - entity: binary_sensor.living_room_window
    icon: mdi:window-open-variant
    accent: cyan # Optional named accent, hex, or [r, g, b]
  - entity: lock.front_door
    show_when_inactive: true # Stay visible even when active_only_badges is true
include_badges_in_status: true
active_only_badges: false
show_sparkline: true
sparkline_hours: 12
secondary_info: state
icon_tap_action:
  action: toggle
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `area_id` | string | — | Home Assistant area ID for auto-discovering `name`, `icon`, temperature/humidity sensors (direct or device-inherited, excluding `diagnostic`/`config`/hidden/disabled entries), sparkline sensor, and room device badges. |
| `name` | string | Area name (if `area_id` set) | Room title. Required unless `area_id` is configured. |
| `icon` | string | Area icon or `mdi:home` | Room icon (tapping icon triggers `icon_tap_action` when configured). |
| `layout` | string | `vertical` | `vertical` or `horizontal`. |
| `navigation_path` | string | — | Dashboard path opened on card tap (sets default `tap_action` to `navigate`). |
| `temperature_entity` | string | Auto (with `area_id`) | Temperature sensor entity override. |
| `humidity_entity` | string | Auto (with `area_id`) | Humidity sensor entity override. |
| `status_entity` | string | — | Entity driving active highlight, device-name status label (from HA device registry, falling back to entity name), and default target for `icon_tap_action`. |
| `badges` | list | Auto (with `area_id`) | Visual-only mini status icon indicators (`entity_id` strings or `{ entity, icon?, accent?, show_when_inactive? }` objects; `accent` accepts named presets or hex/RGB). |
| `exclude_entities` | list | `[]` | Entity IDs excluded from `area_id` auto-discovery. |
| `include_badges_in_status` | boolean | `true` | Promote active secondary badge entities into the status pill and room icon glow (critical alerts first, then `status_entity`, then badges in configured order). |
| `active_only_badges` | boolean | `true` (auto) / `false` (manual) | Hide idle/off mini badges while keeping active/critical badges visible (status promotion still inspects all badges). Defaults to `true` for auto-discovered `area_id` badges. |
| `show_sparkline` | boolean | `false` | Render a subtle edge-to-edge background history sparkline behind the room card. |
| `sparkline_entity` | string | `temperature_entity` or `humidity_entity` | Optional numeric sensor override for the background sparkline. |
| `sparkline_hours` | number | `12` | Sparkline history lookback window (`1`–`72`). |
| `sparkline_color` | string | Auto (severity / device class / status) | Optional accent name (`amber`, `blue`, `cyan`, `green`, `red`) or hex color override for the sparkline. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `icon_tap_action` | action | `none` | Optional gesture action on the room icon. |
| `tap_action` | action | `navigate` (if `navigation_path` set), else `none` | Card tap gesture action. |
| `hold_action` / `double_tap_action` | action | `none` | Optional hold and double-tap gesture actions. |

</details>

---

#### Matte Control Tile (`custom:matte-control-tile`)

| Dark | Light |
| :---: | :---: |
| ![Matte Control Tile light on (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/control-tile-light-on-dark.png) | ![Matte Control Tile light on (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/control-tile-light-on-light.png) |
| ![Matte Control Tile sensor sparkline (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/control-tile-sensor-sparkline-critical-dark.png) | ![Matte Control Tile sensor sparkline (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/control-tile-sensor-sparkline-critical-light.png) |

Compact single-entity tile for toggling switches/lights/locks or surfacing numeric sensors with automatic `device_class` severity colors and optional gradient sparklines.

**Setup & Usage**
- **Setup**: Pick any `entity` and optional `name`/`icon`. Adjust `accent`, `auto_color`, and `secondary_info` under **Appearance**, configure history curves under **Sparkline**, and customize gestures under **Interactions**.
- **How to use**: Tap controllable tiles (lights, switches, fans, locks, covers, scenes, scripts, media players, climate, vacuums, etc.) to toggle them immediately; sensors are read-only unless you assign a `tap_action` such as `more-info`. Locks automatically swap icons and highlight green when locked and red when unlocked; `door`, `window`, `garage_door`, `opening`, and `shutter` entities automatically swap between open and closed icons.
- **Tips**: Choose `sparkline_layout: background` for a 1-row overlay, `bottom` for a 2-row full-width curve (great for CO₂ or power), or `right` for inline sparklines on wide tiles (automatically falls back to `background` below `240px`).

```yaml
type: custom:matte-control-tile
entity: sensor.living_room_co2
name: Living Room CO₂
icon: mdi:molecule-co2
accent: amber                # amber | blue | cyan | green | red
auto_color: true             # Smart device_class severity colors
show_sparkline: true         # Glowing mini history sparkline
sparkline_layout: bottom     # background | bottom | right
sparkline_hours: 12          # Lookback window (1–72h)
secondary_info: state        # state | last-changed | last-updated | none
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | Any controllable or sensor entity. |
| `name` | string | Entity friendly name | Custom display label. |
| `icon` | string | Entity icon | Icon override. |
| `accent` | string | `amber` | `amber`, `blue`, `cyan`, `green`, or `red`. |
| `auto_color` | boolean | `true` | Automatically color numeric sensors by `device_class` thresholds. |
| `thresholds` | list | — | Custom `[{ value, color }]` severity stops overriding `auto_color`. |
| `show_sparkline` | boolean | `false` | Render a mini history sparkline with soft gradient fill. |
| `sparkline_layout` | string | `background` | `background` (1-row overlay), `bottom` (2-row full-width curve), or `right` (inline on wide tiles, auto-falls back below `240px`). |
| `sparkline_hours` | number | `12` | Sparkline history lookback window (`1`–`72`). |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed actions on supported domains (`light`, `switch`, `fan`, `climate`, `water_heater`, `cover`, `media_player`, `input_boolean`, `lock`, `humidifier`, `siren`, `valve`). |
| `tap_action` | action | `toggle` (controllable entities), else `none` | Card tap gesture action (set `{ action: none }` to disable). |
| `hold_action` / `double_tap_action` | action | `none` | Optional hold and double-tap gesture actions. |

</details>

---

#### Matte Pill Bar (`custom:matte-pill-bar`)

| Dark | Light |
| :---: | :---: |
| ![Matte Pill Bar mixed wrap (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-bar-mixed-wrap-dark.png) | ![Matte Pill Bar mixed wrap (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-bar-mixed-wrap-light.png) |
| ![Matte Pill Bar count pills (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-bar-count-pills-dark.png) | ![Matte Pill Bar count pills (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-bar-count-pills-light.png) |

Compact wrapping or horizontally scrolling bar combining always-on pills (people, sensors, scenes), domain-smart active-only alerts, and zero-hiding auto-count pills with an expandable inline drawer.

**Setup & Usage**
- **Setup**: Add always-visible `entities`, conditional `active_only_entities`, and `count_domains` presets (`light`, `door`, `window`, `lock`, `climate`, `cover`, `media_player`, `person`) in the top editor fields. Tune exclusions and HA group handling in **Auto-Count Filtering**, layout/alignment/avatar/empty-state settings in **Appearance**, and gestures in **Interactions**.
- **How to use**: Tap an auto-count pill (such as **2 Lights**) to expand its inline drawer with 1-tap entity chips and bulk action chips (`Turn all off`, `Lock all`, `Close all`). Person pills show their current Home Assistant zone/area icon or an optional circular `entity_picture` avatar with status dot.
- **Tips**: Leave `hide_when_empty: true` to collapse an alert-only pill bar to zero height when everything is calm. Use YAML `count_pills` for custom filtered counters like active motion sensors, and exclude individual accent strips or virtual entities via `exclude_entities`.

```yaml
type: custom:matte-pill-bar
layout: wrap                 # wrap | scroll
align: left                  # left | center | right
show_person_picture: true
entities:
  - person.member_1
  - sensor.outside_temperature
  - scene.movie_night
active_only_entities:        # Domain-smart matching (unlocked, open, heat/cool, playing, etc.)
  - lock.front_door
  - climate.living_room
  - binary_sensor.balcony_door
count_domains:               # Hidden when 0; tap to expand inline drawer
  - light
  - door
  - window
  - lock
exclude_entities:
  - light.accent_strip
count_pills:                 # Optional custom YAML count pills
  - name: Motion
    icon: mdi:motion-sensor
    domain: binary_sensor
    device_class: motion
    color: cyan
    hide_when_zero: true
hide_when_empty: true
empty_text: All clear
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities` | list | `[]` | Always-visible entity pills. |
| `active_only_entities` | list | `[]` | Entities shown only when active using domain-smart defaults (`on`, `open`/`opening`, `unlocked`/`jammed`, `heat`/`cool`, `playing`/`buffering`, `cleaning`/`returning`/`error`, armed alarms, `home`, active timers, positive numeric sensors) with semantic accent colors. |
| `count_domains` | list | `[]` | Auto-count presets (`light`, `door`, `window`, `lock`, `climate`, `cover`, `media_player`, `person`) that scan `hass.states`, hide at `0`, and expand an inline drawer on tap. |
| `count_pills` | list | `[]` | Optional custom YAML count pills (`{ name?, icon?, domain?, device_class?, entities?, state?, color?, hide_when_zero?, tap_action? }`). |
| `exclude_entities` | list | `[]` | Entity IDs excluded from `count_domains` and domain-scanned `count_pills`. |
| `include_groups` | boolean | `false` | Include HA group entities (`attributes.entity_id` arrays) in auto-counts (skipped by default to prevent double-counting). |
| `layout` | string | `wrap` | `wrap` (multi-line) or `scroll` (single-row horizontal scroll). |
| `align` | string | `left` | Pill alignment: `left`, `center`, or `right`. |
| `show_person_picture` | boolean | `false` | Show circular `entity_picture` avatar with status dot on `person.*` pills (falls back to zone/area icon). |
| `hide_when_empty` | boolean | `true` | Collapse bar to zero height when 0 pills are visible; when `false`, shows a calm `empty_text` pill. |
| `empty_text` | string | `All clear` | Text shown when `hide_when_empty` is `false` and 0 pills are visible. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional gesture actions on pills (custom `count_pills` can override `tap_action`; count pills open their drawer when no `tap_action` overrides them). |

</details>

---

#### Matte Pill Badge (`custom:matte-pill-badge`)

| Dark | Light |
| :---: | :---: |
| ![Matte Pill Badge person avatar (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-badge-person-avatar-dark.png) | ![Matte Pill Badge person avatar (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-badge-person-avatar-light.png) |
| ![Matte Pill Badge unlocked door (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-badge-lock-unlocked-dark.png) | ![Matte Pill Badge unlocked door (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/pill-badge-lock-unlocked-light.png) |

Standalone single-entity matte pill registered as a native Home Assistant **Custom Badge** for the dashboard header **Badges** row—sharing the same smart domain, sensor threshold, and person formatting as `matte-pill-bar`.

**Setup & Usage**
- **Setup**: Edit your dashboard, click **`+`** in the top **Badges** row, and search for **Matte Pill Badge**. Select an `entity` (and optional `name`/`icon`). Toggle `highlight_when_active`, `show_entity_picture`, or a custom `color` inside **Appearance**, and adjust gestures in **Interactions**.
- **How to use**: Tap the badge to open the entity's `more-info` dialog by default (or any custom `tap_action` you configure). Drag badges directly in Edit mode to reorder them.
- **Tips**: Open Home Assistant's built-in **Visibility** tab on the badge editor to show a badge conditionally (for example, display `lock.front_door` only while `unlocked`, or show a person badge only when `home`).

```yaml
type: custom:matte-pill-badge
entity: person.member_1
highlight_when_active: false
show_entity_picture: true
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | Entity displayed in the badge (person, sensor, lock, climate, binary sensor, scene, etc.). |
| `name` | string | Entity friendly name | Optional display label override. |
| `icon` | string | Auto by domain / zone | Optional icon override (people default to their current Home Assistant zone/area icon). |
| `color` | string | Auto | Optional accent name (`amber`, `blue`, `cyan`, `green`, `red`) or custom hex color for icon and active highlight. |
| `highlight_when_active` | boolean | `false` | Adds a tinted border and subtle glow while the entity is active. |
| `show_entity_picture` | boolean | `false` | Displays circular `entity_picture` avatar with status dot on `person.*` entities. |
| `tap_action` | action | `more-info` | Tap gesture action (set `{ action: none }` to disable). |
| `hold_action` / `double_tap_action` | action | `none` | Optional hold and double-tap gesture actions. |

</details>

---

#### Matte Summary Bar (`custom:matte-summary-bar`)

| Dark | Light |
| :---: | :---: |
| ![Matte Summary Bar (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/summary-bar-normal-dark.png) | ![Matte Summary Bar (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/summary-bar-normal-light.png) |

Clean hairline-divided horizontal metrics strip for key home values (power draw, indoor temperature, humidity, lights on, or open doors) with automatic `device_class` threshold coloring.

**Setup & Usage**
- **Setup**: Select the `entities` to display as equal-width columns (works great with 3–5 sensors). Toggle `auto_color` inside **Appearance** and configure cell gestures under **Interactions**.
- **How to use**: Scan live values at a glance with `tabular-nums` alignment. When `tap_action` is configured (e.g., `more-info`), tapping any cell targets that cell's entity directly.
- **Tips**: Provide per-entity `thresholds` in YAML (keyed by entity ID) to highlight specific metrics—such as power draw above `3 kW`—with custom warning/critical stops.

```yaml
type: custom:matte-summary-bar
entities:
  - sensor.home_power
  - sensor.average_temperature
  - sensor.average_humidity
  - sensor.lights_on
auto_color: true
tap_action:
  action: more-info
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities` | list | Required | Sensor or state entities rendered in equal columns. |
| `auto_color` | boolean | `true` | Automatically color cells by `device_class` severity thresholds. |
| `thresholds` | map | — | Optional per-entity map (`{ 'sensor.entity_id': [{ value, color }] }`) overriding `auto_color`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional gesture actions dispatched for the tapped cell's entity. |

</details>

---

### Climate, Lighting & Environment

#### Matte Climate Card (`custom:matte-climate-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Climate Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/climate-cool-active-dark.png) | ![Matte Climate Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/climate-cool-active-light.png) |

Dedicated `climate` card with a large current-temperature readout, header power toggle, optional humidity sensor, glowing target slider with live current-temperature track marker, optional `−`/`+` steppers, and auto-filtered HVAC/fan/swing/preset mode pills.

**Setup & Usage**
- **Setup**: Select a `climate` entity and optional `humidity_entity` (falls back to `attributes.current_humidity`). Toggle `show_power`, `show_steppers`, `show_swing_modes`, `show_target_humidity`, `show_schedule`, and `read_only` under **Controls**; adjust `min_temp`/`max_temp`/`step` and gradient colors under **Temperature Range & Colors**; and set icon/secondary info under **Appearance**.
- **How to use**: Tap the top-right power circle to turn the unit on or off, drag the glowing slider (applies on release) or tap `−`/`+` steppers to change target temperature (debounced by 250ms; target humidity is also adjustable when exposed by the entity), and tap any HVAC, fan, swing, or preset pill below to switch modes immediately.
- **Tips**: Leave `hvac_modes` omitted to auto-filter to the modes your thermostat reports (including `dry`). With `show_schedule: true`, scheduling works out of the box via an auto-managed HA timer & automation (no manual helper setup needed for admin users). Enable `read_only: true` on wall tablets or hallway views where you want a clean live indicator without accidental edits.

```yaml
type: custom:matte-climate-card
entity: climate.living_room_ac
name: Living Room AC
humidity_entity: sensor.living_room_humidity
show_power: true             # Auto-detected by default
show_steppers: true          # Optional − / + buttons flanking the slider
show_swing_modes: true
show_target_humidity: true   # Auto-shown when entity supports target humidity (HA 2026.9+)
show_schedule: false         # Works out of the box (HA backend timer/automation + browser fallback)
hvac_modes:                  # Optional override; auto-filtered if omitted
  - heat
  - cool
  - dry
  - off
min_temp: 16
max_temp: 30
step: 0.5
cold_color: [56, 189, 248]   # RGB array or hex (#38BDF8)
hot_color: [245, 158, 11]    # RGB array or hex (#F59E0B)
read_only: false
# Optional: promote IR toggle options (e.g. Sensibo "strong") out of pill rows into dedicated buttons
# mode_toggles:
#   - attribute: fan_mode
#     option: strong
#     name: Turbo
#     icon: mdi:rocket-launch
#     off_option: auto         # Optional: omit to re-send 'strong' as an IR toggle
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `climate` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by HVAC mode | Icon override. |
| `humidity_entity` | string | — | Optional humidity sensor shown in header (falls back to `attributes.current_humidity`). |
| `hvac_modes` | list | Auto from `attributes.hvac_modes` | Optional subset/order of main HVAC operating modes (`heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`, `off`) — does not control fan speeds. |
| `fan_modes` | list | Auto from `attributes.fan_modes` | Optional subset/order of fan speeds to display in the Fan row (configurable visually via **Fan Speeds & Action Toggles**). |
| `mode_toggles` | list | `[]` | Promote specific `fan_mode`, `preset_mode`, `swing_mode`, or `swing_horizontal_mode` options out of their pill rows into dedicated **Actions** toggle buttons (`{ attribute, option, name, icon, off_option }`). |
| `show_power` | boolean | Auto from supported features | Show/hide the top-right header power toggle (`turn_on`/`turn_off`, falling back to `set_hvac_mode`). |
| `show_steppers` | boolean | `false` | Show `−` / `+` temperature stepper buttons flanking the slider. |
| `show_swing_modes` | boolean | `true` | Show vertical and horizontal (`swing_horizontal_modes`) swing mode pills when available and the unit is on. |
| `show_target_humidity` | boolean | `true` | Show target humidity slider/steppers (HA 2026.9+) when supported (`supported_features & 4` or `attributes.humidity` present; note HA uses attribute `humidity` for climate target humidity). Hidden when `off`. |
| `show_schedule` | boolean | `false` | Show a timer button to queue delayed HVAC actions (auto-creates/updates an HA `timer.*` + automation out of the box, with browser fallback). |
| `min_temp` / `max_temp` / `step` | number | Entity attrs or `16`–`30` / `0.5` (`60`–`86` / `1` °F) | Slider bounds and step (auto-detects °C/°F from Home Assistant unit system). |
| `cold_color` / `hot_color` | `[r,g,b]` or hex | `[56,189,248]` / `[245,158,11]` | Slider gradient & glow colors. |
| `read_only` | boolean | `false` | Display-only mode disabling slider, steppers, power toggle, and mode pills. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Timer Card (`custom:matte-timer-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Timer Card active (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/timer-active-dark.png) | ![Matte Timer Card active (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/timer-active-light.png) |
| ![Schedule Popup active (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/schedule-dialog-active-dark.png) | ![Schedule Popup active (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/schedule-dialog-active-light.png) |

Dedicated launcher card and modal dialog for scheduling delayed HVAC actions (delay, HVAC mode, temperature, and fan mode) — works out of the box via built-in Home Assistant timer/automation provisioning with graceful in-browser fallback.

**Setup & Usage**
- **Setup**: Pick a `climate` `entity` (`climate.*`) for zero-setup backend scheduling (the card auto-creates `timer.matte_schedule_<entity>` + automation for admin users, falling back to browser timers when unavailable).
- **How to use**: Tap the card to open the **Schedule HVAC Action** dialog, pick a preset (`15m`/`30m`/`1h`/`2h`) or custom delay (`1–480` minutes), HVAC mode, target temperature, and fan mode, then tap **Schedule Action**. While active, the card shows the live cross-device countdown and a **Cancel Timer** button.

```yaml
type: custom:matte-timer-card
entity: climate.living_room_ac
name: AC Timer
icon: mdi:timer-outline
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `climate` entity used for out-of-the-box HA backend scheduling, live modes, and bounds. |
| `name` | string | `Timer Settings` | Card title. |
| `icon` | string | `mdi:timer-outline` | Icon override (switches to `mdi:timer` while active). |

</details>

---

#### Matte Water Heater Card (`custom:matte-water-heater-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Water Heater Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/water-heater-active-dark.png) | ![Matte Water Heater Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/water-heater-active-light.png) |

Dedicated `water_heater` boiler card featuring a single-color accent icon circle, glowing blue-to-orange temperature slider with live current-temperature marker, optional `−`/`+` steppers, header power toggle, operation mode pills, live wattage status, optional remaining-time readout (`1h 20m left` format), and a 2×2 auxiliary switch/helper grid.

**Setup & Usage**
- **Setup**: Choose a `water_heater` entity and optional `power_entity` / `time_left_entity`. Configure `show_modes`, `show_power`, `show_steppers`, `show_schedule`, `read_only`, and up to 4 auxiliary `switches` (`switch.*` or `input_boolean.*` helpers) under **Controls**, temperature bounds and slider gradient colors under **Temperature Range & Colors**, and `accent` (single-color icon tint/glow) and `secondary_info` under **Appearance**.
- **How to use**: Drag the slider (applies on release) or tap `−`/`+` to adjust boiler target temperature (debounced by 250ms), tap the header power button to toggle power, switch operation modes with the pill row, and toggle boost/schedule/recirculation switches or `input_boolean` helpers directly in the 2×2 grid.
- **Tips**: Pair `power_entity` with a watt sensor so the subtitle automatically switches between `Heating · X W` (above 10 W) and `X W standby` (0–10 W). `time_left_entity` accepts numeric durations (`min`, `s`, `h`), `HH:MM(:SS)` strings, or ISO 8601 finish timestamps and displays them in the standardized `1h 20m left` format. Nested switches without a custom icon automatically show `mdi:toggle-switch` when on and `mdi:toggle-switch-off-outline` when off. Set `read_only: true` for passive status dashboards.

```yaml
type: custom:matte-water-heater-card
entity: water_heater.electric_water_heater
name: Water Heater
icon: mdi:water-boiler
accent: amber
min_temp: 40
max_temp: 75
step: 1
show_modes: true
show_power: true
show_steppers: true
power_entity: sensor.water_heater_power
time_left_entity: sensor.water_heater_finish_time
switches:
  - switch.boiler_boost
  - input_boolean.boiler_schedule
  - switch.boiler_recirc
  - input_boolean.boiler_holiday
cold_color: [56, 189, 248]
hot_color: [245, 158, 11]
read_only: false
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `water_heater` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:water-boiler` | Icon override. |
| `accent` | string | `amber` | Single-color active icon circle tint & glow (`amber`, `blue`, `cyan`, `green`, `red`). |
| `min_temp` / `max_temp` / `step` | number | Entity attrs or `40`–`75` / `1` (`100`–`165` °F) | Slider bounds and step (auto-detects °C/°F from Home Assistant unit system). |
| `show_modes` | boolean | `true` | Show operation mode pills from `attributes.operation_list`. |
| `show_power` | boolean | Auto when supported | Show header power toggle button. |
| `show_steppers` | boolean | `false` | Show `−` / `+` temperature stepper buttons flanking the slider. |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed boiler actions. |
| `power_entity` | string | — | Power sensor shown in header (`Heating · X W` above 10 W, `X W standby` at 0–10 W). |
| `time_left_entity` | string | — | Optional remaining time sensor or ISO 8601 finish timestamp shown next to the state as `1h 20m left`. |
| `switches` | list | `[]` | Auxiliary `switch` or `input_boolean` helper entities rendered in a 2×2 grid. Uses each entity's custom icon or falls back to `mdi:toggle-switch` / `mdi:toggle-switch-off-outline`. |
| `cold_color` / `hot_color` | `[r,g,b]` or hex | `[56,189,248]` / `[245,158,11]` | Slider gradient & thumb glow colors. |
| `read_only` | boolean | `false` | Display-only mode disabling slider, steppers, power toggle, mode pills, and nested switches. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Light Card (`custom:matte-light-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Light Card RGB (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-rgb-on-dark.png) | ![Matte Light Card RGB (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-rgb-on-light.png) |
| ![Matte Light Card Kelvin & Effects (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-kelvin-effects-dark.png) | ![Matte Light Card Kelvin & Effects (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-kelvin-effects-light.png) |
| ![Matte Light Card Presets & Pinned Scenes (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-presets-dark.png) | ![Matte Light Card Presets & Pinned Scenes (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/light-presets-light.png) |

Dedicated `light` card with a top-right header power button (with instant optimistic feedback), automatic capability detection from `supported_color_modes`, frosted edge-clamped drag pills, quick Kelvin presets, 8 matte swatches + custom picker, a dedicated **Presets** pill row (custom mood presets, HA `scene.*`/`script.*` entities, and pinned options from a companion `select.*` scene selector such as Govee scenes), and optional effect pills. A custom visual editor (`matte-light-card-editor`) pulls live `select.*` options so you can search and pin favorites directly in the UI.

**Setup & Usage**
- **Setup**: Select a `light` entity; leave `dimmable`, `color_support`, and `color_temp` unset to auto-detect capabilities, or override them along with `show_power`, `collapse_when_off`, and `show_effects` inside **Controls**. Expand **Presets & Scenes** to pick a companion `select.*` entity and pin favorites or add custom RGB/Kelvin mood presets and HA `scene.*` links.
- **How to use**: Tap the top-right power button to toggle the light. Drag brightness to `0%` to turn off cleanly. When both `color_support` and `color_temp` are active, use the compact **Color | White** segmented toggle to switch between RGB swatches/picker and the Kelvin slider (`2700K` / `4000K` / `5500K` chips filtered to the bulb's supported range).
- **Tips**: Enable `collapse_when_off: true` in rooms with many fixtures so turned-off lights fold into clean single-row headers until turned back on. Header `tap_action` is opt-in (configure it if you also want tapping the header to toggle or open `more-info`).

```yaml
type: custom:matte-light-card
entity: light.living_room
name: Living Room Light
icon: mdi:lightbulb
show_power: true
# dimmable, color_support, and color_temp auto-detect from supported_color_modes
collapse_when_off: false
show_effects: true
scene_entity: select.govee_strip_scene
pinned_scenes:
  - Sunset
  - Aurora
presets:
  - name: Cozy
    color_temp_kelvin: 2700
    brightness_pct: 35
  - name: Movie
    rgb_color: [96, 165, 250]
    brightness_pct: 20
  - scene.relax
accent: amber                # amber | blue | cyan | green | red
secondary_info: state
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `light` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:lightbulb` | Icon override. |
| `show_power` | boolean | `true` | Show/hide the top-right header power toggle button. |
| `dimmable` | boolean | Auto from `supported_color_modes` | Show glowing brightness slider (`0%` calls `light.turn_off`). |
| `color_support` | boolean | Auto from `supported_color_modes` | Show 8 matte RGB swatches + custom color picker. |
| `color_temp` | boolean | Auto from `supported_color_modes` | Show glowing Kelvin slider + `2700K`/`4000K`/`5500K` chips filtered to entity range. |
| `collapse_when_off` | boolean | `false` | Collapse controls into a compact header row while the light is off. |
| `scene_entity` | string | — | Optional companion `select.*` entity (e.g., Govee scenes); search and pin favorites in the visual editor. |
| `pinned_scenes` | list | `[]` | Only pinned options from `scene_entity` render in the **Presets** pill row (`select.select_option`). |
| `presets` | list | `[]` | Custom mood presets (`name`, `icon`, `rgb_color` or `color_temp_kelvin`, optional `brightness_pct`/`effect`) and/or HA `scene.*`/`script.*` entities. |
| `show_effects` | boolean | `false` | Render effect selector pills from `attributes.effect_list` (kept separate from presets). |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed light actions. |
| `accent` | string | `amber` | Fallback glow color when `rgb_color` is absent. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions (`unavailable` falls back to `more-info`). |

</details>

---

#### Matte Fan Card (`custom:matte-fan-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Fan Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/fan-on-active-dark.png) | ![Matte Fan Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/fan-on-active-light.png) |

Fan and air purifier card with a smoothly rotating glowing icon when running, glowing speed percentage slider, oscillate and direction toggles, and preset mode pills.

**Setup & Usage**
- **Setup**: Select a `fan` entity. Toggle `show_percentage`, `show_oscillate`, `show_direction`, and `show_schedule` under **Controls**, adjust `accent`/`icon`/`secondary_info` under **Appearance**, and configure header gestures under **Interactions**.
- **How to use**: Tap the power button to toggle power (or configure a header `tap_action` under **Interactions**). Drag the slider to adjust speed from `0–100%`, and tap **Oscillate**, **Forward/Reverse**, or any `preset_modes` pill to update immediately.
- **Tips**: Turning off all three control toggles automatically shrinks the card's section grid hint to a compact half-width 1-row tile (`columns: 6, rows: 1`) for simple exhaust fans.

```yaml
type: custom:matte-fan-card
entity: fan.bedroom_fan
name: Bedroom Fan
icon: mdi:fan
accent: cyan                 # cyan | blue | amber | green | red
show_power: true
show_percentage: true
show_oscillate: true
show_direction: true
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `fan` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:fan` | Icon override (rotates smoothly when on; respects `prefers-reduced-motion`). |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |
| `show_power` | boolean | `true` | Show/hide the top-right header power toggle button (with optimistic feedback). |
| `show_percentage` | boolean | `true` | Show glowing speed percentage slider (`0–100%`). |
| `show_oscillate` | boolean | `true` | Show Oscillate pill when supported. |
| `show_direction` | boolean | `true` | Show Forward/Reverse direction pill when supported. |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed fan actions. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions (`unavailable` falls back to `more-info`). |

</details>

---

#### Matte Cover Card (`custom:matte-cover-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Cover Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/cover-partial-open-dark.png) | ![Matte Cover Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/cover-partial-open-light.png) |

Cover card for blinds, shades, curtains, shutters, gates, windows, doors, awnings, and garage doors with device-class icons, glowing position and optional tilt sliders, optional speed selector (HA 2026.9+), and Open/Stop/Close controls.

**Setup & Usage**
- **Setup**: Pick a `cover` entity. Toggle `show_position`, `show_tilt`, `show_speed`, and `show_schedule` under **Controls**, adjust `accent`/`icon`/`secondary_info` under **Appearance**, and optional gestures under **Interactions**.
- **How to use**: Drag the **Position** or **Tilt** slider to set an exact percentage, optionally pick a speed pill when your cover reports `supported_speeds`, or use the **Open**, **Stop**, and **Close** buttons below. Icons update dynamically based on the cover's `device_class` and open/closed state.
- **Tips**: Leave `show_tilt: false` for roller shades or garage doors; enable it for Venetian blinds that report `current_tilt_position`. Selected speed is sent on `open_cover`, `close_cover`, and `set_cover_position`, and automatically omitted on `stop_cover` and `set_cover_tilt_position`.

```yaml
type: custom:matte-cover-card
entity: cover.living_room_blinds
name: Living Room Blinds
accent: blue                 # blue | cyan | amber | green | red
show_position: true
show_tilt: true
show_speed: true             # Auto-shown only when entity exposes supported_speeds
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `cover` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by `device_class` | Icon override. |
| `accent` | string | `blue` | `blue`, `cyan`, `amber`, `green`, or `red`. |
| `show_position` | boolean | `true` | Show glowing position slider (`0–100%`) when supported. |
| `show_tilt` | boolean | `false` | Show glowing tilt slider when `current_tilt_position` exists. |
| `show_speed` | boolean | `true` | Show speed selector pills when the cover exposes `attributes.supported_speeds` (HA 2026.9+). Sent on `open_cover`, `close_cover`, and `set_cover_position`; omitted on `stop_cover` and `set_cover_tilt_position`. |
| `confirm_actions` | boolean | `false` | Show the inline frosted `.mm-confirm` prompt before Open/Close actions (**Stop** remains instant). |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed cover actions. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Weather Card (`custom:matte-weather-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Weather Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/weather-sunny-daily-dark.png) | ![Matte Weather Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/weather-sunny-daily-light.png) |

Weather card with a condition-tinted glowing header, hairline-divided metrics strip (humidity, wind, pressure/feels like), optional interactive **Daily | Day/Night | Hourly** switcher, precipitation readouts, and cached 15-minute forecasts via `weather.get_forecasts`.

**Setup & Usage**
- **Setup**: Select any `weather` entity and optional location `name`. Configure `show_details`, `show_forecast`, `forecast_type` (`daily`, `twice_daily`, or `hourly`), `forecast_count` (`3`–`7`), `show_forecast_toggle`, `show_precipitation`, and `precipitation_type` (`probability` or `amount`) inside **Forecast & Details**.
- **How to use**: View current condition, temperature, atmospheric metrics, and upcoming daily highs/lows, day/night splits, or hourly temperatures with subtle precipitation drops when rain/snow is forecast. When `show_forecast_toggle` is enabled, switch between supported forecast modes right on the card.
- **Tips**: Turn off both `show_details` and `show_forecast` for a compact current-conditions header card inside a sidebar or room dashboard.

```yaml
type: custom:matte-weather-card
entity: weather.forecast_home
name: Home Weather
show_details: true
show_forecast: true
forecast_type: daily         # daily | twice_daily | hourly
forecast_count: 5            # 3 to 7
show_forecast_toggle: false  # Inline Daily | Day/Night | Hourly switcher
show_precipitation: true     # Show drop readout when precip > 0
precipitation_type: probability # probability | amount
accent: cyan                 # cyan | blue | amber | green | red
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `weather` entity. |
| `name` | string | Entity friendly name | Location / card title. |
| `show_details` | boolean | `true` | Show humidity, wind speed & pressure/apparent temp strip. |
| `show_forecast` | boolean | `true` | Show forecast columns below details. |
| `forecast_type` | string | `daily` | `daily`, `twice_daily` (Day/Night), or `hourly`. |
| `forecast_count` | number | `5` | Number of forecast columns (`3`–`7`). |
| `show_forecast_toggle` | boolean | `false` | Show inline segmented switcher filtered to entity-supported forecast types. |
| `show_precipitation` | boolean | `true` | Show precipitation readout inside forecast columns when `> 0`. |
| `precipitation_type` | string | `probability` | `probability` (`%`) or `amount` (`mm`/`in`), falling back to the other if absent. |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

### Media, Appliances & Robotics

#### Matte Media Player Card (`custom:matte-media-player-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Media Player Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/media-player-playing-dark.png) | ![Matte Media Player Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/media-player-playing-light.png) |

Media player card with rounded album artwork (or glowing fallback icon), live track/artist/app subtitle, optimistic power button, transport controls with optional Shuffle & Repeat, glowing volume slider with frosted drag pill, mute toggle, source pills, and sound mode pills.

**Setup & Usage**
- **Setup**: Select a `media_player` entity. Toggle `show_artwork`, `show_volume`, `show_sources`, `show_sound_modes`, `show_shuffle_repeat`, and `show_schedule` under **Controls**, adjust `accent`/`icon`/`secondary_info` under **Appearance**, and add optional header gestures under **Interactions**.
- **How to use**: Tap the power button to turn the player on/off, use Shuffle / Previous / Play-Pause / Next / Repeat buttons for playback (Repeat cycles `off → all → one`), tap the speaker icon to mute, drag the volume slider for exact levels, and tap source or sound mode pills to switch inputs/EQ presets.
- **Tips**: Shuffle and Repeat automatically appear only on players that advertise those capabilities and expose `shuffle`/`repeat` attributes, so TVs keep a clean 3-button transport row.

```yaml
type: custom:matte-media-player-card
entity: media_player.living_room_tv
name: Living Room TV
icon: mdi:cast
accent: blue                 # blue | cyan | amber | green | red
show_artwork: true
show_volume: true
show_sources: true
show_sound_modes: true
show_shuffle_repeat: true
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `media_player` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:cast` | Icon shown when artwork is hidden or unavailable. |
| `accent` | string | `blue` | `blue`, `cyan`, `amber`, `green`, or `red`. |
| `show_artwork` | boolean | `true` | Display `entity_picture` artwork thumbnail when active. |
| `show_volume` | boolean | `true` | Show mute button and glowing volume slider. |
| `show_steppers` | boolean | `true` | Show `−` / `+` volume stepper buttons flanking the volume slider (debounced 250ms). |
| `show_sources` | boolean | `true` | Show source selector pills when `source_list` is present. |
| `show_sound_modes` | boolean | `true` | Show sound mode selector pills when `sound_mode_list` is present. |
| `show_shuffle_repeat` | boolean | `true` | Show Shuffle and Repeat buttons flanking transport controls when supported. |
| `show_schedule` | boolean | `false` | Show a timer button to schedule delayed media player actions (e.g., sleep timer). |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Appliance Card (`custom:matte-appliance-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Appliance Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/appliance-running-dark.png) | ![Matte Appliance Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/appliance-running-light.png) |

Progress bar, cycle phase/remaining-time readout, and telemetry pill row designed for washers, dryers, dishwashers, and UPS battery backups.

**Setup & Usage**
- **Setup**: Set a `name`, `icon`, and numeric `progress_entity` (`0–100`). Add `running_entity`, `time_left_entity`, `phase_entity`, `idle_text_entity`/`idle_prefix`, and extra `pills` inside **Cycle Details & Pills**, configure `accent`, `auto_color`, and `secondary_info` under **Appearance**, and gestures under **Interactions**.
- **How to use**: While running, the card lights up with a glowing progress bar, phase label, and remaining time. Extra `pills` below the bar display live telemetry or controllable switches (like **Extra Rinse**).
- **Tips**: For always-on UPS or battery progress cards, omit `running_entity`, set `always_show_bar: true`, and enable `auto_color: true` so the bar shifts automatically from green to amber to red as battery drops.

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
accent: blue                 # amber | blue | cyan | green | red
auto_color: false
pills:
  - sensor.washer_power
  - switch.washer_extra_rinse
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | string | Required | Appliance name. |
| `progress_entity` | string | Required | Numeric `0–100` progress sensor. |
| `icon` | string | `mdi:washing-machine` | Icon override. |
| `running_entity` | string | — | Binary/state entity indicating an active cycle. |
| `time_left_entity` | string | — | Remaining time sensor. |
| `show_finish_time` | boolean | `false` | Append estimated local completion time (`· ~HH:MM`) alongside remaining time while running. |
| `phase_entity` | string | — | Current cycle phase sensor. |
| `idle_text_entity` / `idle_prefix` | string | — | Subtitle shown when idle. |
| `always_show_bar` | boolean | `false` | Keep progress bar visible when idle (useful for UPS/battery sensors). |
| `accent` | string | `blue` | `amber`, `blue`, `cyan`, `green`, or `red`. |
| `auto_color` | boolean | `false` | Automatically color the progress bar by `progress_entity`'s `device_class` thresholds. |
| `thresholds` | list | — | Custom `[{ value, color }]` severity stops overriding `auto_color`. |
| `pills` | list | `[]` | Extra telemetry/switch pills below the bar. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Vacuum Card (`custom:matte-vacuum-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Vacuum Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/vacuum-cleaning-map-dark.png) | ![Matte Vacuum Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/vacuum-cleaning-map-light.png) |

Full robot vacuum control card featuring a pulsing status icon, battery badge, cleaned area/duration pills, Start/Pause/Stop/Dock/Spot/Locate controls (with a solid non-glowing accent **Start**/**Resume** button that switches to a glowing **Pause** or **Stop** button once cleaning starts), collapsible live auto-refreshing map preview, multi-room pick-and-clean chips, dock maintenance buttons, suction/mop selectors, and shortcuts.

**Setup & Usage**
- **Setup**: Select your `vacuum` entity. Add, edit, reorder, or remove rooms in the visual **Rooms** section (`matte-vacuum-card-editor`) — pick a Home Assistant Area to auto-fill `name` & `icon` and default `id`, or enter a numeric segment ID (automatically coerced to a number for `app_segment_clean`). Wire `fan_speed_entity`, `mop_entity`, `dock_actions`, `shortcuts`, `clean_rooms_service`, and `clean_rooms_command` under **Controls**; add `battery_entity`, `area_entity`, `time_entity`, and `map_entity` (`camera`/`image`) plus map refresh settings under **Telemetry & Map**; toggle Spot/Locate/Stop buttons, `compact_when_docked`, and `accent` under **Appearance**.
- **How to use**: Toggle **Map** to expand or collapse the live cleaning map (auto-refreshes every `map_refresh_seconds` while cleaning or returning). Select one or more **Rooms** chips, then tap **Clean (N)** to invoke native `vacuum.clean_area` (when supported on HA 2026.3+ and selected rooms map `area_id`, sending `cleaning_area_id` in `data` and `entity_id` in `target`) or fall back to `vacuum.send_command` / a custom service. Tap dock pills to empty dustbin, wash mop, or dry mop.
- **Tips**: Enable `compact_when_docked: true` so secondary pill rows fold cleanly behind an **Options** toggle while the robot is parked on the dock.

```yaml
type: custom:matte-vacuum-card
entity: vacuum.roborock_s8
name: Roborock S8
icon: mdi:robot-vacuum
battery_entity: sensor.roborock_s8_battery
area_entity: sensor.roborock_s8_cleaning_area
time_entity: sensor.roborock_s8_cleaning_time
map_entity: image.roborock_s8_map
map_expanded: false
map_refresh_seconds: 10
fan_speed_entity: select.roborock_s8_fan_speed
mop_entity: select.roborock_s8_mop_intensity
# Optional override; defaults to vacuum.clean_area (HA 2026.3+) when supported & rooms set area_id
# clean_rooms_service: vacuum.send_command
rooms:
  - name: Kitchen
    id: 16
    area_id: kitchen              # Enables native vacuum.clean_area (HA 2026.3+)
    icon: mdi:silverware-fork-knife
  - name: Living Room
    id: 17
    area_id: living_room
    icon: mdi:sofa
dock_actions:
  - button.roborock_s8_empty_dustbin
  - button.roborock_s8_wash_mop
  - button.roborock_s8_dry_mop
shortcuts:
  - script.clean_kitchen
  - script.clean_living_room
compact_when_docked: false
accent: cyan                 # cyan | blue | amber | green | red
show_spot: true
show_locate: true
show_stop: true
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `vacuum` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | `mdi:robot-vacuum` | Icon override. |
| `battery_entity` | string | — | Battery sensor (falls back to `attributes.battery_level`). |
| `area_entity` / `time_entity` | string | — | Optional telemetry pills for area and duration. |
| `map_entity` | string | — | `camera` or `image` entity for collapsible map preview. |
| `map_expanded` | boolean | `false` | Expand the map preview by default. |
| `map_refresh_seconds` | number | `10` | Live map cache-busting refresh interval (seconds) while `cleaning` or `returning` when expanded (`0` disables). |
| `rooms` | list | `[]` | Multi-room pick-and-clean definitions (`{ name, id, area_id?, icon? }`), editable visually in the **Rooms** accordion or in YAML. Picking an `area_id` auto-fills `name`/`icon`, defaults `id`, and enables native `vacuum.clean_area` (HA 2026.3+). Numeric string IDs are coerced to numbers. |
| `clean_rooms_service` | string | Auto (`vacuum.clean_area` / `vacuum.send_command`) | Optional override. Auto-selects native `vacuum.clean_area` (passing `cleaning_area_id` in `data` and `entity_id` in `target`) when supported and all selected rooms set `area_id`; otherwise falls back to `vacuum.send_command`. Also accepts integration services or custom `script.*`. |
| `clean_rooms_command` | string | `app_segment_clean` | Command parameter sent when `clean_rooms_service` is `vacuum.send_command` (editable under **Controls**). |
| `dock_actions` | list | `[]` | Buttons, scripts, switches, or scenes for dock maintenance with smart icon defaults. |
| `fan_speed_entity` | string | — | `select` entity for suction speed (falls back to `fan_speed_list`). |
| `mop_entity` | string | — | `select` entity for mop intensity/mode pills. |
| `shortcuts` | list | `[]` | Scripts, buttons, scenes, or switches for room/zone shortcuts. |
| `compact_when_docked` | boolean | `false` | Collapse secondary pill sections behind an **Options** toggle while docked. |
| `accent` | string | `cyan` | `cyan`, `blue`, `amber`, `green`, or `red`. |
| `show_spot` / `show_locate` / `show_stop` | boolean | `true` | Show/hide Spot, Locate, and Stop buttons. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

### Security, Monitoring & Trends

#### Matte Alarm Card (`custom:matte-alarm-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Alarm Card armed with keypad (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/alarm-armed-keypad-dark.png) | ![Matte Alarm Card armed with keypad (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/alarm-armed-keypad-light.png) |

Alarm control panel card compatible with Alarmo, Ring, SimpliSafe, and HA Manual Alarm—featuring a glowing/pulsing status shield, live arming/pending countdown bar, open-sensor warning strip, auto-detected Arm buttons, smart collapsible PIN keypad with keyboard entry, and shake/`"Invalid PIN"` rejection feedback.

**Setup & Usage**
- **Setup**: Select your `alarm_control_panel` entity. Configure `keypad_mode`, `states` (optional subset/order), and `monitored_sensors` inside **Security & Keypad**, `icon`/`secondary_info` under **Appearance**, and header gestures under **Interactions**.
- **How to use**: Tap **Disarm**, **Home**, **Away**, **Night**, or any supported arm button. Enter digits via the on-screen keypad or physical keyboard (`0–9`, `Backspace`, `Escape`, `Enter`); `code_format: text` renders a text input field automatically.
- **Tips**: Use `keypad_mode: auto` so the keypad stays neatly tucked away until you tap an action that requires a PIN. Open-sensor warnings automatically merge Alarmo's `attributes.open_sensors` with any `monitored_sensors` you list.

```yaml
type: custom:matte-alarm-card
entity: alarm_control_panel.home_alarm
name: Home Alarm
keypad_mode: auto            # auto | always | never
monitored_sensors:           # Optional; also reads Alarmo open_sensors automatically
  - binary_sensor.front_door
  - binary_sensor.living_room_window
states:                      # Optional; auto-detected from supported_features
  - armed_home
  - armed_away
  - armed_night
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `alarm_control_panel` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by alarm state | Icon override. |
| `states` | list | Auto from `supported_features` | Subset/order of `armed_home`, `armed_away`, `armed_night`, `armed_vacation`, `armed_custom_bypass`. |
| `keypad_mode` | string | `auto` | `auto` (expands when a code-requiring action is tapped), `always` (always shown when code is supported), or `never` (opens HA more-info). Legacy `show_keypad: false` maps to `never`. |
| `monitored_sensors` | list | `[]` | Entities checked for open/unlocked states and surfaced in an amber warning strip before arming (merges Alarmo `attributes.open_sensors`). |
| `confirm_actions` | boolean | `false` | Show the inline frosted `.mm-confirm` prompt before non-PIN arm/disarm actions. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Lock Card (`custom:matte-lock-card`)

Dedicated `lock` card matching the shared matte design language with status-based glow, side-by-side **Lock** / **Unlock** action buttons, optional battery and door contact sensor pills, inline frosted confirmation before unlocking (`confirm_actions`, default `true`), and built-in delayed scheduling (`show_schedule`).

**Setup & Usage**
- **Setup**: Select a `lock` entity. Wire optional `battery_entity` and `door_entity` (`binary_sensor`) plus toggle `confirm_actions` and `show_schedule` inside **Sensors & Safety**, tweak `icon` / `secondary_info` under **Appearance**, and configure header gestures under **Interactions**.
- **How to use**: Tap **Lock** to lock immediately, or **Unlock** (displays an inline confirmation overlay unless `confirm_actions: false`). When `show_schedule: true`, tap the top-right timer button to schedule a delayed `lock.lock` or `lock.unlock` action.

```yaml
type: custom:matte-lock-card
entity: lock.front_door
name: Front Door
battery_entity: sensor.front_door_battery
door_entity: binary_sensor.front_door_contact
confirm_actions: true
show_schedule: true
secondary_info: state
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | `lock` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Auto by lock state | Icon override. |
| `battery_entity` | string | — | Optional battery sensor pill shown below the buttons. |
| `door_entity` | string | — | Optional door contact `binary_sensor` pill (`Open` / `Closed`). |
| `confirm_actions` | boolean | `true` | Shows the inline frosted `.mm-confirm` prompt before unlocking. |
| `show_schedule` | boolean | `false` | Displays a timer button to schedule delayed Lock / Unlock actions. |
| `schedule_notify_service` | string | — | Optional notify service (e.g. `notify.mobile_app_phone`) alerted if a scheduled action fails. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional header gesture actions. |

</details>

---

#### Matte Battery Card (`custom:matte-battery-card`)

Auto-discovered battery monitor (`device_class: battery`) sorted offline-first then lowest-to-highest, tinted with the shared `ACCENTS` threshold colors, with entity exclusion and a collapsible healthy-devices toggle.

**Setup & Usage**
- **Setup**: Drop onto any dashboard with `auto_discover: true` (default) to scan every battery sensor automatically, or provide explicit `entities`. Set `warning_threshold`, `critical_threshold`, `exclude_entities`, and `collapse_healthy` inside the visual editor.
- **How to use**: Scan low and offline devices immediately at the top of the list; tap any row to open Home Assistant's `more-info` dialog for that sensor, and expand **Show N healthy device(s)** when `collapse_healthy: true`.

```yaml
type: custom:matte-battery-card
title: Batteries
auto_discover: true
warning_threshold: 30
critical_threshold: 15
collapse_healthy: true
exclude_entities:
  - sensor.tablet_battery
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | string | `Batteries` | Header title. |
| `auto_discover` | boolean | `true` | Automatically include all `sensor.*` entities with `device_class: battery`. |
| `entities` | list | `[]` | Explicit list of battery sensor entity IDs (used instead of or alongside discovery). |
| `exclude_entities` | list | `[]` | Entity IDs excluded from auto-discovery. |
| `warning_threshold` | number | `30` | Percentage below which devices highlight amber. |
| `critical_threshold` | number | `15` | Percentage below which devices highlight red. |
| `collapse_healthy` | boolean | `false` | Collapse healthy devices behind an accessible toggle button (`aria-expanded`). |

</details>

---

#### Matte Attention Card (`custom:matte-attention-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Attention Card 2-column (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/attention-multi-alert-2col-dark.png) | ![Matte Attention Card 2-column (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/attention-multi-alert-2col-light.png) |

Dynamic alert grid that automatically surfaces only the entities currently needing attention—low batteries, high CO₂, unlocked locks, open doors/windows, active leaks/smoke, triggered alarms, vacuum errors, or offline entities.

**Setup & Usage**
- **Setup**: Add a `title` and the list of `entities` to watch. Adjust `battery_threshold`, `co2_threshold`, and `include_unavailable` under **Thresholds & Filtering**, pick `columns` (`1` or `2`) and `hide_when_empty` under **Appearance**, and configure tile gestures under **Interactions**.
- **How to use**: Only active alerts appear in the grid alongside a live count badge in the header. When everything returns to normal, the card shows a calm **All clear** state (or disappears entirely when `hide_when_empty: true`).
- **Tips**: Add YAML `rules` for custom checks beyond the built-in defaults—for example, flagging a server temperature above `70°C` or a specific sensor matching a text state.

```yaml
type: custom:matte-attention-card
title: Needs Attention
entities:
  - lock.front_door
  - binary_sensor.balcony_door
  - sensor.living_room_co2
  - sensor.button_battery
  - sensor.patio_sensor
battery_threshold: 25
co2_threshold: 1000
include_unavailable: true
hide_when_empty: false
columns: 2
rules:                       # Optional custom YAML alert rules
  - entity: sensor.rack_temp
    above: 70
    label: Rack Hot
    color: red
```

<details>
<summary>Configuration options</summary>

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
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional gesture actions dispatched for the tapped alert's entity. |

</details>

---

#### Matte Gauge Card (`custom:matte-gauge-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte Gauge Card arc (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/gauge-arc-normal-dark.png) | ![Matte Gauge Card arc (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/gauge-arc-normal-light.png) |
| ![Matte Gauge Card bar (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/gauge-bar-warning-dark.png) | ![Matte Gauge Card bar (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/gauge-bar-warning-light.png) |

Hero sensor gauge rendered as either a glowing 200° SVG arc or a sleek horizontal bar, with automatic `device_class` coloring and optional custom severity thresholds.

**Setup & Usage**
- **Setup**: Choose a numeric `sensor` entity and pick `style` (`arc` or `bar`). Set `min`, `max`, and optional `unit` override inside **Scale & Unit**, adjust `accent`, `auto_color`, and `secondary_info` inside **Appearance**, and configure gestures under **Interactions**.
- **How to use**: Read key metrics like CO₂, battery, power, or humidity from across the room with `tabular-nums` alignment and glowing threshold feedback. Pair two `arc` gauges side by side (`columns: 6` each in HA sections view) for a balanced row.
- **Tips**: Set `min: 400` and `max: 2000` for CO₂ sensors so normal indoor air quality maps meaningfully along the arc instead of hugging the bottom corner.

```yaml
type: custom:matte-gauge-card
entity: sensor.living_room_co2
name: CO₂
style: arc                   # arc | bar
min: 400
max: 2000
auto_color: true
accent: cyan                 # cyan | blue | amber | green | red
```

<details>
<summary>Configuration options</summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | string | Required | Numeric `sensor` entity. |
| `name` | string | Entity friendly name | Card title. |
| `icon` | string | Entity icon / `mdi:gauge` | Icon override. |
| `style` | string | `arc` | `arc` (200° glowing SVG arc) or `bar` (glowing horizontal bar). |
| `min` / `max` / `unit` | number / string | `0` / `100` / Entity unit | Scale bounds and display unit. |
| `auto_color` | boolean | `true` | Automatic `device_class` threshold coloring. |
| `thresholds` | list | — | Custom `[{ value, color }]` severity stops. |
| `accent` | string | `cyan` | Fallback accent when no threshold applies. |
| `secondary_info` | string | `state` | `state`, `last-changed`, `last-updated`, or `none`. |
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional card gesture actions. |

</details>

---

#### Matte 24h Trend Card (`custom:matte-trend-card`)

| Dark | Light |
| :---: | :---: |
| ![Matte 24h Trend Card (Dark)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/trend-dual-line-dark.png) | ![Matte 24h Trend Card (Light)](tests/ui/__screenshots__/visual/cards.visual.spec.ts/trend-dual-line-light.png) |

Interactive single- or dual-line glowing SVG history sparkline with a hover/drag scrub cursor, exact timestamp interpolation, min/max extrema summary, and an inline `6h | 24h | 72h | 7d` timeframe switcher.

**Setup & Usage**
- **Setup**: Choose `primary_entity` (with optional `primary_label` and `primary_color`) and an optional `secondary_entity` to compare two series on the same chart. Configure `hours`, `decimals`, `show_extrema`, and `show_range_selector` inside **Chart Options**, and gestures under **Interactions**.
- **How to use**: Hover or drag horizontally across the chart to reveal the vertical hairline scrub cursor, glowing point markers, exact timestamp badge, and interpolated legend values. Tap **`6h`**, **`24h`**, **`72h`**, or **`7d`** pills to switch timeframes live.
- **Tips**: Compare indoor vs. outdoor temperature or temperature vs. humidity in a single card; history is cached for 5 minutes and automatically refetched when you change timeframe.

```yaml
type: custom:matte-trend-card
primary_entity: sensor.indoor_temperature
primary_label: Temperature
primary_color: amber         # Accent name, hex, or [r, g, b]
secondary_entity: sensor.indoor_humidity
secondary_label: Humidity
secondary_color: cyan
hours: 24
decimals: 1
show_extrema: true
show_range_selector: true
```

<details>
<summary>Configuration options</summary>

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
| `tap_action` / `hold_action` / `double_tap_action` | action | `none` | Optional card gesture actions. |

</details>

---

## Theme Compatibility

All 20 cards and the native badge automatically adapt to any Home Assistant theme (**light**, **dark**, or custom) using standard Home Assistant CSS variables (`--ha-card-background`, `--card-background-color`, `--ha-card-border-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`, `--error-color`) with safe fallbacks.

For custom Matte themes, optional `--matte-*` overrides take precedence when defined:

- `--matte-card-bg`
- `--matte-card-inner-bg`
- `--matte-border-color`
- `--matte-text-primary`
- `--matte-text-secondary`
- `--matte-text-subtle`
- `--matte-icon-bg`
- `--matte-icon-color`
- `--matte-icon-border`
- `--matte-icon-glow-idle`
- `--matte-track-bg`
- `--matte-img-outline`

All components share unified concentric radius and typography tokens (`--mm-radius-*`, `--mm-focus-ring`), consistent circular icon outlines and glows (`--mm-icon-border`, `--mm-icon-glow-idle`, and uniform active glow), and automatically tint active card surfaces and accent text via `color-mix` with `--mm-bg` / `--mm-text` so contrast stays crisp on both light and dark themes. Continuous animations (fan spin, vacuum/cover/alarm pulse) respect `prefers-reduced-motion: reduce`.

## Development & Release Workflow

See [CHANGELOG.md](CHANGELOG.md) for the full release history.

```bash
npm ci                  # Install dependencies
npm run typecheck       # TypeScript checks
npm run test:unit       # Vitest unit tests
npm run test:ui         # Playwright functional + visual tests
npm run build:release   # Production bundle -> dist/matte-minimal-cards.js
```

### Releasing a New Version

1. Bump `package.json` and the manual install `?v=` query string in this README together:

   ```bash
   npm run version:bump -- 1.0.3
   ```

2. Update [CHANGELOG.md](CHANGELOG.md) with the release notes.
3. Commit and push to `main`, then either push the version tag (`git tag v1.0.4 && git push origin v1.0.4`) or create a **draft** GitHub Release (`gh release create v1.0.4 --draft --notes "..."`).
4. `.github/workflows/release.yml` runs all CI checks (`typecheck`, `unit-tests`, `ui-tests`, and `build`) first. Only after **everything passes** does it upload the verified `dist/matte-minimal-cards.js` bundle, publish the release, and run HACS validation (`dist/` is gitignored and never committed to Git).

To update Playwright visual regression snapshots after intentional UI changes:

```bash
npm run test:ui:update
```

## Support

Found a bug or have a feature request? [Open an issue](https://github.com/TehFlatch/matte-minimal-cards/issues).

## License

MIT — see [LICENSE](LICENSE).
