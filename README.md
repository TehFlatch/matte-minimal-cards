# Matte Minimal Cards

A minimalist, matte-styled suite of custom Lovelace cards for [Home Assistant](https://www.home-assistant.io/), built with Lit and TypeScript.

## Preview

| Home & Rooms | Room Controls, Climate & Trends |
| :---: | :---: |
| ![Home Dashboard](docs/images/home.png) | ![Living Room Controls & Climate](docs/images/living-room.png) |

| Water Heater & Appliances | UPS Progress & Control Tiles |
| :---: | :---: |
| ![Bathroom Boiler & Laundry](docs/images/bathroom.png) | ![System & Garage](docs/images/system.png) |

## Included Cards

| Card Type | Name | Description |
| :--- | :--- | :--- |
| `custom:matte-room-card` | Matte Room Card | Minimalist room tile with temperature/humidity sensors, status badge & navigation. |
| `custom:matte-control-tile` | Matte Control Tile | Compact toggle tile for lights, media, switches & locks. |
| `custom:matte-pill-bar` | Matte Pill Bar | Horizontal scrolling row of status, sensor & scene pills. |
| `custom:matte-summary-bar` | Matte Summary Bar | Hairline-divided home metrics summary bar. |
| `custom:matte-climate-card` | Matte Climate Card | Glowing temperature slider with current temp marker, Heat/Cool/Auto/Fan/Off modes & fan speed pills. |
| `custom:matte-water-heater-card` | Matte Water Heater Card | Dedicated boiler card with glowing temperature slider, current temp marker, power status & 2×2 switches. |
| `custom:matte-light-card` | Matte Light Card | Dedicated light card with tap-to-toggle, glowing brightness slider & optional color swatches/picker. |
| `custom:matte-appliance-card` | Matte Appliance Card | Progress bar & status pills for Washer, Dryer, Dishwasher & UPS. |
| `custom:matte-trend-card` | Matte 24h Trend Card | Luminous glowing dual-line sparkline with live dot legend. |

## Theme Compatibility

All 9 cards automatically adapt to any Home Assistant theme (**light**, **dark**, or custom) using standard Home Assistant CSS variables (`--ha-card-background`, `--card-background-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`) with safe fallbacks.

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

## Installation

### HACS (Recommended)

1. Open **HACS** in Home Assistant.
2. Click the three-dots menu in the top right and select **Custom repositories**.
3. Add `https://github.com/TehFlatch/matte-minimal-cards` with category **Dashboard**.
4. Find **Matte Minimal Cards** in HACS and click **Download**.
5. Reload your browser (clear cache if needed).

### Manual Installation

1. Download `matte-minimal-cards.js` from the [latest release](https://github.com/TehFlatch/matte-minimal-cards/releases/latest).
2. Copy it to `<config>/www/matte-minimal-cards.js`.
3. Add `/local/matte-minimal-cards.js` as a **JavaScript Module** in **Settings → Dashboards → Resources**.

## Usage Examples

### Matte Room Card (`custom:matte-room-card`)
```yaml
type: custom:matte-room-card
name: Living Room
icon: mdi:sofa
layout: vertical # vertical | horizontal
navigation_path: /lovelace/living-room
temperature_entity: sensor.living_room_temperature
humidity_entity: sensor.living_room_humidity
status_entity: light.living_room
```

### Matte Control Tile (`custom:matte-control-tile`)
```yaml
type: custom:matte-control-tile
entity: light.desk_lamp
name: Desk Lamp
icon: mdi:desk-lamp
accent: amber # amber | blue | cyan | green | red
```

### Matte Pill Bar (`custom:matte-pill-bar`)
```yaml
type: custom:matte-pill-bar
entities:
  - sensor.outside_temperature
  - scene.movie_night
active_only_entities:
  - binary_sensor.front_door
```

### Matte Summary Bar (`custom:matte-summary-bar`)
```yaml
type: custom:matte-summary-bar
entities:
  - sensor.home_power
  - sensor.average_temperature
  - sensor.lights_on
  - sensor.doors_open
```

### Matte Climate Card (`custom:matte-climate-card`)
Dedicated `climate` card with a live current-temperature marker on the slider track, customizable gradient colors, Heat/Cool/Auto/Fan/Off mode buttons, and fan-speed pills (automatically shown when `fan_modes` are available and the unit is on).

```yaml
type: custom:matte-climate-card
entity: climate.living_room_ac
name: Living Room AC
icon: mdi:thermostat # Optional override
min_temp: 16
max_temp: 30
step: 0.5
cold_color: [56, 189, 248] # Optional RGB or hex (#38BDF8)
hot_color: [245, 158, 11]  # Optional RGB or hex (#F59E0B)
```

### Matte Water Heater Card (`custom:matte-water-heater-card`)
Dedicated `water_heater` card with a glowing temperature slider, current-temperature track marker, optional live power readout, and a 2×2 switch grid.

```yaml
type: custom:matte-water-heater-card
entity: water_heater.electric_water_heater
name: Water Heater
icon: mdi:water-boiler
min_temp: 40
max_temp: 75
step: 1
cold_color: [56, 189, 248] # Optional RGB or hex (#38BDF8)
hot_color: [245, 158, 11]  # Optional RGB or hex (#F59E0B)
power_entity: sensor.water_heater_power
switches:
  - switch.boiler_boost
  - switch.boiler_eco
```

### Matte Light Card (`custom:matte-light-card`)
Dedicated `light` card with tap-to-toggle header, right-click more-info, optional glowing brightness slider, and optional matte color swatches + custom color picker.

```yaml
type: custom:matte-light-card
entity: light.living_room
name: Living Room Light
icon: mdi:lightbulb
dimmable: true       # Optional, default true
color_support: true  # Optional, default false
accent: amber        # amber | blue | cyan | green | red
```

### Matte Appliance Card (`custom:matte-appliance-card`)
```yaml
type: custom:matte-appliance-card
name: Washer
icon: mdi:washing-machine
running_entity: binary_sensor.washer_running
progress_entity: sensor.washer_progress
time_left_entity: sensor.washer_remaining_time
phase_entity: sensor.washer_phase
accent: blue
pills:
  - sensor.washer_power
```

### Matte 24h Trend Card (`custom:matte-trend-card`)
Smooth dual-line SVG sparklines with luminous amber & blue drop-shadow glow and live dot legend.

```yaml
type: custom:matte-trend-card
primary_entity: sensor.indoor_temperature
primary_label: Indoor
secondary_entity: sensor.outdoor_temperature
secondary_label: Outdoor
hours: 24
```

## Development

```bash
npm install
npm run build         # Local Home Assistant build -> ../../www/matte-minimal-cards.js
npm run watch         # Watch mode for local Home Assistant dev
npm run build:release # Release build -> dist/matte-minimal-cards.js
```

## License

MIT — see [LICENSE](LICENSE).
