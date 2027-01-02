# Changelog

All notable changes to **Matte Minimal Cards** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2.1] - 2027-01-02

### Improved & Fixed
- **Snappier Motion & Press Feedback**: Tightened `--mm-dur` (`0.35s` → `0.22s`), `--mm-dur-glow` (`0.45s` → `0.28s`), and `alarm-card` `keypad-nudge` (`0.42s` → `0.24s`). Added `:active` (`scale(0.97)`) press feedback to `.schedule-sub-badge`, `.schedule-preset-btn`, `light-card` `.mode-btn`, `lock-card` `.pill`, `timer-card` `.cancel-timer-btn`, `trend-card` `.range-btn`, and `weather-card` `.forecast-toggle-btn`.
- **Hybrid Pointer Hover & Hidden Bubbles**: Upgraded `@media (hover: hover)` to `@media (hover: hover) and (pointer: fine)` across `src/styles/shared.ts` and 14 cards. Added `visibility: hidden` (and `visibility` transition) to `.mm-drag-bubble.hidden` and `.bubble.hidden`.
- **Copy & Editor Consistency**: Changed `alarm-card`'s fallback keypad CTA from `'Submit'` to `'Confirm'`, `ScheduleTimerController` default title/CTA to `'Set timer'` / `'Start timer'`, and `battery-card`'s healthy badge from `'All OK'` to `'All clear'`. Removed `text-transform: uppercase` on `light-card` editor `.subsection-title`.

## [1.2.0] - 2027-01-02

### Added
- **Matte Lock Card** (`custom:matte-lock-card`): Dedicated lock card matching existing matte tokens with dynamic status glow, Lock / Unlock buttons, optional battery & door contact pills, inline `.mm-confirm` unlock confirmation (`confirm_actions`, default `true`), and built-in delayed scheduling (`show_schedule`).
- **Matte Battery Card** (`custom:matte-battery-card`): Auto-discovered battery monitor (`device_class: battery`) sorted lowest-first with offline entities pinned at top, `ACCENTS` threshold coloring, entity include/exclude filtering, and optional `collapse_healthy` toggle with `aria-expanded`.
- **Cover & Alarm Inline Confirmation**: Added optional `confirm_actions` boolean to `matte-cover-card` (Open/Close; Stop stays instant) and `matte-alarm-card` (non-PIN arm/disarm actions), reusing the existing frosted `.mm-confirm` overlay.
- **Appliance Finish Time**: Added `formatFinishTime()` in `src/utils/time.ts` and optional `show_finish_time` toggle on `matte-appliance-card` to append local estimated completion time (`· ~HH:MM`) alongside remaining time while running.

### Improved & Fixed
- **Media Player Volume Stepper Debounce**: Added 250ms debounce (`VOLUME_DEBOUNCE_MS = 250`) to `matte-media-player-card`'s volume stepper taps, matching `climate-card` and `water-heater-card`.
- **Accessibility & Focus Management**: Added `for`/`id` label associations and `Tab`/`Shift+Tab` focus trap + initial focus/restore on the shared schedule dialog (`src/utils/schedule.ts`) and inline `.mm-confirm` overlay (`src/utils/feedback.ts`). Added `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation and roving `tabindex` to `role="tablist"` tabs on `matte-light-card` and `matte-weather-card`, plus `aria-expanded` on `matte-battery-card`'s collapse button.
- **UI/UX & `/better-ui` Polish**: Wrapped all 53 `:hover` rules across `src/styles/shared.ts` and 13 card files in `@media (hover: hover)` to eliminate sticky touch hovers; added `overscroll-behavior: contain` to `.schedule-dialog`, `.pin-grid`, and `.row.scroll`; replaced image borders with pure black/white inset outlines (`--mm-img-outline`: `oklch(0 0 0 / 0.1)` light / `oklch(1 0 0 / 0.1)` dark) on `.artwork`, `.pill-avatar`, `.person-avatar`, and `.map-img`; deferred `--mm-error` to HA `--error-color` and removed hardcoded error reds; switched `.schedule-btn-primary` to high-contrast dark ink (`#0b0f17`); standardized radius tokens (`--mm-radius-tile` / `--mm-radius-btn`), bumped `10.5px` micro-text to `11px`, nudged compact controls toward `32px` (`.keypad-close`, humidity steppers, `.chip-btn`, `.map-zoom-btn`), added optical `mdi:play` & icon-side padding nudges, and added RTL `.icon-directional` mirroring for volume wave icons.
- **Documentation**: Updated `README.md` with full setup/YAML sections for `matte-lock-card` (including `show_schedule`) and `matte-battery-card`, updated card/scheduling counts (`20 cards`, `9` schedulable cards), documented `confirm_actions`, `show_finish_time`, debounced volume steppers, and `--matte-img-outline`.

## [1.2.0-beta.1] - 2027-01-02

### Added
- **Matte Lock Card** (`custom:matte-lock-card`): Dedicated lock card matching existing matte tokens with dynamic status glow, Lock / Unlock buttons, optional battery & door contact pills, and inline `.mm-confirm` unlock confirmation (`confirm_actions`, default `true`).
- **Matte Battery Card** (`custom:matte-battery-card`): Auto-discovered battery monitor (`device_class: battery`) sorted lowest-first with offline entities pinned at top, `ACCENTS` threshold coloring, entity include/exclude filtering, and optional `collapse_healthy` toggle.
- **Cover & Alarm Inline Confirmation**: Added optional `confirm_actions` boolean to `matte-cover-card` (Open/Close; Stop stays instant) and `matte-alarm-card` (non-PIN arm/disarm actions), reusing the existing frosted `.mm-confirm` overlay.
- **Appliance Finish Time**: Added `formatFinishTime()` in `src/utils/time.ts` and optional `show_finish_time` toggle on `matte-appliance-card` to append local estimated completion time (`· ~HH:MM`) alongside remaining time while running.

### Improved
- **Media Player Volume Stepper Debounce**: Added 250ms debounce (`VOLUME_DEBOUNCE_MS = 250`) to `matte-media-player-card`'s volume stepper taps, matching `climate-card` and `water-heater-card`.

## [1.1.2] - 2027-01-02

### Changed & Removed
- **Climate Card Editor Icon Picker**: Replaced plain text inputs in `matte-climate-card-editor`'s promoted `mode_toggles` section with a native `<ha-form>` using `selector: { icon: {} }` (autocomplete icon picker with live previews) and a dropdown/custom selector for `off_option`.
- **Control Tile**: Removed `fallback_entity` from `matte-control-tile`, its visual editor, unit tests, and `README.md`.

## [1.1.1] - 2027-01-02

### Added & Improved
- **Climate Card Visual Editor & Fan Speeds Override**:
  - Added `fan_modes` override to `matte-climate-card` to filter/reorder which fan speeds appear in the Fan row.
  - Added `matte-climate-card-editor` (`getConfigElement()`) with a **Fan Speeds & Action Toggles** section that reads live `fan_modes`, `preset_modes`, `swing_modes`, and `swing_horizontal_modes` from the selected climate entity so you can override fan speeds and promote/configure `mode_toggles` visually without editing YAML.
  - Clarified `hvac_modes` label (**HVAC Operating Modes**) and helper text so it explicitly states it only controls main HVAC modes (`Heat`, `Cool`, `Auto`, `Dry`, `Fan`, `Off`), not fan speeds.

## [1.1.0] - 2027-01-02

### Added
- **Climate Card `mode_toggles`**: Added `mode_toggles` configuration to `matte-climate-card` to promote toggle-like options (such as Sensibo's `strong` fan mode) out of the normal Fan / Preset / Swing pill rows into a dedicated **Actions** toggle button row with custom `name`, `icon`, and optional `off_option` fallback (or IR re-toggle when omitted).

## [1.0.4] - 2027-01-01

### Added & Fixed
- **Light Card Default Tap Action**: `matte-light-card` now defaults `tap_action` to `toggle` when none is configured (explicit `tap_action: { action: none }` and other overrides are still respected; unavailable/unknown entities still open `more-info`).
- **Media Player Volume Steppers**: Added `−` / `+` volume stepper buttons (`show_steppers`, defaulting to `true`) flanking the volume slider on `matte-media-player-card`, matching the climate card style, with ±5% stepping, clamping (`0–100%`), haptic feedback, and a **Show Volume Steppers (− / +)** editor toggle.

## [1.0.3] - 2026-12-30

### Changed & Improved
- Stopped tracking `dist/matte-minimal-cards.js` in Git (it is already in `.gitignore` and built/attached automatically by `.github/workflows/release.yml`).
- Added `scripts/bump-version.mjs` (`npm run version:bump -- <version>`) to keep `package.json` and the `?v=` cache-busting URL in `README.md` in sync.
- Added state-aware fallback icons for nested switch/helper tiles on **Matte Water Heater Card** (`mdi:toggle-switch` when on, `mdi:toggle-switch-off-outline` when off).
- Updated dev dependencies (`vitest` and `happy-dom`) to resolve all `npm audit` vulnerabilities (0 vulnerabilities). Updated `tests/unit/actions.test.ts` to use `vi.stubGlobal('confirm', ...)` for `happy-dom` v21 compatibility.
- Expanded `README.md` with documentation for standardized time formatting, state-aware lock/opening icons, debounced temperature controls, `fallback_entity` on Control Tile, `input_boolean` helpers & fallback icons on Water Heater Card, and a **Development & Release Workflow** section linking to `CHANGELOG.md`.

## [1.0.2] - 2026-12-30

### Fixed
- **Water Heater Nested Switches**: Added `input_boolean` helper support in the `switches` visual editor picker (`domain: ["switch", "input_boolean"]`) and derived the toggle service domain from the entity ID so `input_boolean.*` entities call `input_boolean.toggle` instead of `switch.toggle`.

### Docs & Maintenance
- Updated manual resource cache-busting example in `README.md` to `?v=1.0.2`.
- Bumped `package.json` to `1.0.2`.

## [1.0.1] - 2026-12-29

### Fixed & Improved
- **Standardized Timer & Time Formatting** (`62e1a5f`): Introduced shared `src/utils/time.ts` helpers (`formatMinutes`, `formatDurationMs`, `formatDurationSeconds`, `formatTimeLeft`, `formatElapsed`, `formatTimeSince`, `formatTimeRemainingEntity`) so countdowns, time-left, and time-since labels consistently use compact, spaced, lowercase formatting (e.g., `45s`, `22m`, `1h 30m`, `5h 20m`, `… left`, `… ago`, `Just now`).
- **Climate & Water Heater Debouncing** (`475336c`): Added a 250ms debounce when adjusting target temperatures in Climate and Water Heater cards (slider updates apply on release via `change`, then debounce).
- **Dynamic Lock & Opening Icons, Auto Colors & Fallback Entity** (`05caae2`): Added dynamic state-aware icons for locks and opening entities (`door`, `opening`, `garage_door`, `garage`, `window`, `shutter`), status-based auto accent colors for locks, and an optional `fallback_entity` on Control Tile for when the primary entity is `unavailable` or `unknown`.
- **Timer Indicator Alignment** (`c2c72b0`): Aligned inline `.schedule-sub-badge` timer indicators with card state text (`vertical-align: baseline`) and explicitly centered/sized their icons.

### Docs & Maintenance
- Updated manual resource cache-busting example in `README.md` to `?v=1.0.1` and documented `fallback_entity` on Control Tile.
- Bumped `package.json` to `1.0.1`.

## [1.0.0] - 2026-12-29

### Added
- **18 Cards + 1 Badge**: Room Card, Control Tile, Climate, Water Heater, Light, Fan, Cover, Media Player, Vacuum (with visual Rooms editor & map), Appliance, Alarm, Weather, Gauge, Trend, Summary Bar, Pill Bar, Attention, Timer, and Pill Badge.
- **Unified Visual Editors**: Native Home Assistant Tile-Card editor pattern across all cards, plus custom visual editors for Room badges (with per-badge accent colors), Light live scene pinning, and Vacuum room segmentation.
- **Built-In Delayed Scheduling**: Zero-setup Home Assistant backend `timer` + `automation` scheduling across controllable domains (`light`, `switch`, `fan`, `climate`, `water_heater`, `cover`, `media_player`, `input_boolean`, `lock`, `humidifier`, `siren`, `valve`), with minimalist inline subtitle countdowns and persistent/optional push error notifications.
- **Consistent Matte Design System**: Concentric radii, adaptive light/dark theme tokens, unified circular icon outlines and active glows, and `prefers-reduced-motion` support.
