import { describe, expect, it } from 'vitest';
import '../../../src/cards/room-card';
import { ACCENTS } from '../../../src/types';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-room-card', () => {
  it('throws when room name is missing', () => {
    const el = document.createElement('matte-room-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-room-card' })).toThrow(
      'You need to define a room name',
    );
  });

  it('renders vertical layout with sensors, badges, and fetches sparkline history', async () => {
    const hass = createMockHass({
      states: {
        'sensor.living_temp': {
          entity_id: 'sensor.living_temp',
          state: '22.1',
          attributes: { unit_of_measurement: '°C' },
        },
        'sensor.living_hum': {
          entity_id: 'sensor.living_hum',
          state: '44',
          attributes: { unit_of_measurement: '%' },
        },
        'light.living': {
          entity_id: 'light.living',
          state: 'on',
          attributes: { friendly_name: 'Living Lights' },
        },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Living Room',
        icon: 'mdi:sofa',
        temperature_entity: 'sensor.living_temp',
        humidity_entity: 'sensor.living_hum',
        status_entity: 'light.living',
        badges: [{ entity: 'light.living', icon: 'mdi:lightbulb' }],
        show_sparkline: true,
        sparkline_entity: 'sensor.living_temp',
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('Living Room');
    expect(el.shadowRoot!.textContent).toContain('22.1');
    expect(hass.wsCalls.some((c) => c.type === 'history/history_during_period')).toBe(true);
    expect(el.shadowRoot!.querySelector('.mini-badge')).not.toBeNull();
  });

  it('renders horizontal layout and unavailable state', async () => {
    const hass = createMockHass({
      states: {
        'light.dead': { entity_id: 'light.dead', state: 'unavailable', attributes: {} },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Storage',
        layout: 'horizontal',
        status_entity: 'light.dead',
      },
      hass,
    );
    const card = el.shadowRoot!.querySelector('.card');
    expect(card?.classList.contains('horizontal')).toBe(true);
    expect(card?.classList.contains('unavailable')).toBe(true);
  });

  it('auto-discovers room metadata, sensors, sparkline, and active badges from area_id', async () => {
    const hass = createMockHass({
      areas: {
        kitchen: { area_id: 'kitchen', name: 'Kitchen', icon: 'mdi:silverware-fork-knife' },
      },
      devices: {
        dev_kitchen_env: { id: 'dev_kitchen_env', name: 'Kitchen Sensor', area_id: 'kitchen' },
        dev_kitchen_light: { id: 'dev_kitchen_light', name: 'Island', area_id: 'kitchen' },
      },
      entities: {
        'sensor.kitchen_temp': { entity_id: 'sensor.kitchen_temp', area_id: 'kitchen' },
        'sensor.kitchen_temp_diag': {
          entity_id: 'sensor.kitchen_temp_diag',
          area_id: 'kitchen',
          entity_category: 'diagnostic',
        },
        'sensor.kitchen_temp_hidden': {
          entity_id: 'sensor.kitchen_temp_hidden',
          area_id: 'kitchen',
          hidden: true,
        },
        'sensor.kitchen_hum': {
          entity_id: 'sensor.kitchen_hum',
          device_id: 'dev_kitchen_env',
        },
        'sensor.kitchen_hum_excluded': {
          entity_id: 'sensor.kitchen_hum_excluded',
          area_id: 'kitchen',
        },
        'light.kitchen_island': {
          entity_id: 'light.kitchen_island',
          device_id: 'dev_kitchen_light',
        },
        'fan.kitchen_hood': {
          entity_id: 'fan.kitchen_hood',
          area_id: 'kitchen',
        },
        'binary_sensor.kitchen_leak': {
          entity_id: 'binary_sensor.kitchen_leak',
          area_id: 'kitchen',
        },
        'light.kitchen_excluded': {
          entity_id: 'light.kitchen_excluded',
          area_id: 'kitchen',
        },
      },
      states: {
        'sensor.kitchen_temp': {
          entity_id: 'sensor.kitchen_temp',
          state: '21.3',
          attributes: { device_class: 'temperature', unit_of_measurement: '°C' },
        },
        'sensor.kitchen_temp_diag': {
          entity_id: 'sensor.kitchen_temp_diag',
          state: '99.9',
          attributes: { device_class: 'temperature', unit_of_measurement: '°C' },
        },
        'sensor.kitchen_temp_hidden': {
          entity_id: 'sensor.kitchen_temp_hidden',
          state: '88.8',
          attributes: { device_class: 'temperature', unit_of_measurement: '°C' },
        },
        'sensor.kitchen_hum': {
          entity_id: 'sensor.kitchen_hum',
          state: '52',
          attributes: { device_class: 'humidity', unit_of_measurement: '%' },
        },
        'sensor.kitchen_hum_excluded': {
          entity_id: 'sensor.kitchen_hum_excluded',
          state: '10',
          attributes: { device_class: 'humidity', unit_of_measurement: '%' },
        },
        'light.kitchen_island': {
          entity_id: 'light.kitchen_island',
          state: 'on',
          attributes: { friendly_name: 'Island Light' },
        },
        'fan.kitchen_hood': {
          entity_id: 'fan.kitchen_hood',
          state: 'off',
          attributes: { friendly_name: 'Range Hood' },
        },
        'binary_sensor.kitchen_leak': {
          entity_id: 'binary_sensor.kitchen_leak',
          state: 'on',
          attributes: { friendly_name: 'Sink Leak', device_class: 'moisture' },
        },
        'light.kitchen_excluded': {
          entity_id: 'light.kitchen_excluded',
          state: 'on',
          attributes: { friendly_name: 'Cabinet Debug' },
        },
      },
    });

    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        area_id: 'kitchen',
        show_sparkline: true,
        exclude_entities: ['sensor.kitchen_hum_excluded', 'light.kitchen_excluded'],
      },
      hass,
    );

    expect(el.shadowRoot!.querySelector('.name')?.textContent).toBe('Kitchen');
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any)?.icon).toBe(
      'mdi:silverware-fork-knife',
    );
    expect(el.shadowRoot!.querySelector('.metrics')?.textContent).toContain('21.3°C');
    expect(el.shadowRoot!.querySelector('.metrics')?.textContent).toContain('52%');
    // Critical moisture sensor promoted over active light
    expect(el.shadowRoot!.querySelector('.badge')?.textContent?.trim()).toBe(
      'Sink Leak: Moisture',
    );
    // Default active-only badges for area auto-discovery: leak + island (excludes hood & excluded light)
    expect(el.shadowRoot!.querySelectorAll('.mini-badge').length).toBe(2);
    // Sparkline fetched automatically for discovered temperature sensor
    const sparkCall = hass.wsCalls.find((c) => c.type === 'history/history_during_period');
    expect(sparkCall?.entity_ids).toEqual(['sensor.kitchen_temp']);

    // Manual active_only_badges: false shows idle hood too
    el.setConfig({
      type: 'custom:matte-room-card',
      area_id: 'kitchen',
      active_only_badges: false,
      exclude_entities: ['sensor.kitchen_hum_excluded', 'light.kitchen_excluded'],
    });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('.mini-badge').length).toBe(3);

    // Explicit name/icon override auto-discovered metadata
    el.setConfig({
      type: 'custom:matte-room-card',
      area_id: 'kitchen',
      name: 'Chef Kitchen',
      icon: 'mdi:chef-hat',
    });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.name')?.textContent).toBe('Chef Kitchen');
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any)?.icon).toBe(
      'mdi:chef-hat',
    );
  });

  it('reflects climate hvac_action and fan_only/dry modes in status pill', async () => {
    const mountClimate = (state: string, attrs: Record<string, any> = {}) =>
      mountCard(
        'matte-room-card',
        {
          type: 'custom:matte-room-card',
          name: 'Bedroom',
          status_entity: 'climate.ac',
        },
        createMockHass({
          states: {
            'climate.ac': {
              entity_id: 'climate.ac',
              state,
              attributes: { friendly_name: 'Air Conditioner', ...attrs },
            },
          },
        }),
      );

    // state: 'heat' + hvac_action: 'fan' -> Fan with cyan accent
    const fanAction = await mountClimate('heat', { hvac_action: 'fan' });
    const fanBadge = fanAction.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(fanBadge?.textContent?.trim()).toBe('Air Conditioner: Fan');
    expect(fanBadge?.classList.contains('muted')).toBe(false);
    expect(fanBadge?.getAttribute('style')).toContain(ACCENTS.cyan.hex);

    // state: 'fan_only' even with stale hvac_action: 'heating' -> Fan
    const fanOnly = await mountClimate('fan_only', { hvac_action: 'heating' });
    expect(fanOnly.shadowRoot!.querySelector('.badge')?.textContent?.trim()).toBe(
      'Air Conditioner: Fan',
    );

    // state: 'heat' + hvac_action: 'idle' -> Idle in muted style
    const idleAction = await mountClimate('heat', { hvac_action: 'idle' });
    const idleBadge = idleAction.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(idleBadge?.textContent?.trim()).toBe('Air Conditioner: Idle');
    expect(idleBadge?.classList.contains('muted')).toBe(true);

    // state: 'heat' with no hvac_action -> Heating
    const heatNoAction = await mountClimate('heat');
    expect(heatNoAction.shadowRoot!.querySelector('.badge')?.textContent?.trim()).toBe(
      'Air Conditioner: Heating',
    );

    // state: 'auto' + hvac_action: 'cooling' -> Cooling
    const autoCool = await mountClimate('auto', { hvac_action: 'cooling' });
    expect(autoCool.shadowRoot!.querySelector('.badge')?.textContent?.trim()).toBe(
      'Air Conditioner: Cooling',
    );

    // hvac_mode fallback when hvac_action is missing
    // hvac_mode: 'fan_only' -> Fan with cyan accent
    const fanMode = await mountClimate('heat', { hvac_mode: 'fan_only' });
    const fanModeBadge = fanMode.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(fanModeBadge?.textContent?.trim()).toBe('Air Conditioner: Fan');
    expect(fanModeBadge?.classList.contains('muted')).toBe(false);
    expect(fanModeBadge?.getAttribute('style')).toContain(ACCENTS.cyan.hex);

    // hvac_mode: 'dry' -> Drying with cyan accent
    const dryMode = await mountClimate('heat', { hvac_mode: 'dry' });
    const dryModeBadge = dryMode.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(dryModeBadge?.textContent?.trim()).toBe('Air Conditioner: Drying');
    expect(dryModeBadge?.classList.contains('muted')).toBe(false);
    expect(dryModeBadge?.getAttribute('style')).toContain(ACCENTS.cyan.hex);

    // hvac_mode: 'auto' -> Auto with cyan accent
    const autoMode = await mountClimate('heat', { hvac_mode: 'auto' });
    const autoModeBadge = autoMode.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(autoModeBadge?.textContent?.trim()).toBe('Air Conditioner: Auto');
    expect(autoModeBadge?.classList.contains('muted')).toBe(false);
    expect(autoModeBadge?.getAttribute('style')).toContain(ACCENTS.cyan.hex);

    // hvac_mode: 'heat_cool' -> Auto with cyan accent
    const heatCoolMode = await mountClimate('heat', { hvac_mode: 'heat_cool' });
    const heatCoolModeBadge = heatCoolMode.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(heatCoolModeBadge?.textContent?.trim()).toBe('Air Conditioner: Auto');
    expect(heatCoolModeBadge?.classList.contains('muted')).toBe(false);
    expect(heatCoolModeBadge?.getAttribute('style')).toContain(ACCENTS.cyan.hex);

    // hvac_mode: 'cool' -> Cooling with blue accent
    const coolMode = await mountClimate('heat', { hvac_mode: 'cool' });
    const coolModeBadge = coolMode.shadowRoot!.querySelector('.badge') as HTMLElement;
    expect(coolModeBadge?.textContent?.trim()).toBe('Air Conditioner: Cooling');
    expect(coolModeBadge?.classList.contains('muted')).toBe(false);
    expect(coolModeBadge?.getAttribute('style')).toContain(ACCENTS.blue.hex);
  });

  it('registers and configures matte-room-card-editor without storing device_id', async () => {
    const editor = document.createElement('matte-room-card-editor') as any;
    const emitted: any[] = [];
    editor.addEventListener('config-changed', (ev: CustomEvent) => {
      emitted.push(ev.detail?.config);
    });
    editor.setConfig({ type: 'custom:matte-room-card', name: 'Office' });
    editor.hass = createMockHass({
      devices: {
        dev_office: { id: 'dev_office', name: 'Office Sensor', area_id: 'office' },
      },
      entities: {
        'sensor.office_temp': { entity_id: 'sensor.office_temp', device_id: 'dev_office' },
      },
    });
    document.body.appendChild(editor);
    await editor.updateComplete;
    expect(editor.shadowRoot).not.toBeNull();
    expect(editor.shadowRoot.innerHTML).not.toContain('device_id');
    expect(editor._config).not.toHaveProperty('device_id');
    expect(JSON.stringify(emitted)).not.toContain('device_id');

    const card = document.createElement('matte-room-card') as any;
    card.setConfig({ type: 'custom:matte-room-card', name: 'Office', layout: 'vertical' });
    expect(card.getCardSize()).toBe(3);
    card.setConfig({ type: 'custom:matte-room-card', name: 'Office', layout: 'horizontal' });
    expect(card.getCardSize()).toBe(2);
  });

  it('applies optional per-badge accent color when active and omits it when idle', async () => {
    const hass = createMockHass({
      states: {
        'light.desk': {
          entity_id: 'light.desk',
          state: 'on',
          attributes: { friendly_name: 'Desk Light' },
        },
        'light.shelf': {
          entity_id: 'light.shelf',
          state: 'off',
          attributes: { friendly_name: 'Shelf Light' },
        },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Studio',
        active_only_badges: false,
        badges: [
          { entity: 'light.desk', accent: 'cyan' },
          { entity: 'light.shelf', accent: 'red' },
        ],
      },
      hass,
    );
    const badges = el.shadowRoot!.querySelectorAll('.mini-badge');
    expect(badges).toHaveLength(2);
    expect(badges[0].getAttribute('style') ?? '').toContain(ACCENTS.cyan.hex);
    expect(badges[1].getAttribute('style') ?? '').toBe('');
  });

  it('updates room icon and badge icon when status entity is a lock', async () => {
    const lockedHass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'locked',
          attributes: { friendly_name: 'Front Door', icon: 'mdi:lock' },
        },
      },
    });
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Entry',
        icon: 'mdi:door',
        status_entity: 'lock.front',
        active_only_badges: false,
        badges: [{ entity: 'lock.front', icon: 'mdi:lock' }],
      },
      lockedHass,
    );
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any).icon).toBe('mdi:lock');
    expect((el.shadowRoot!.querySelector('.mini-badge ha-icon') as any).icon).toBe('mdi:lock');

    (el as any).hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'unlocked',
          attributes: { friendly_name: 'Front Door', icon: 'mdi:lock' },
        },
      },
    });
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any).icon).toBe(
      'mdi:lock-open-variant',
    );
    expect((el.shadowRoot!.querySelector('.mini-badge ha-icon') as any).icon).toBe(
      'mdi:lock-open-variant',
    );
    expect((el.shadowRoot!.querySelector('.icon-circle') as HTMLElement).style.cssText).toContain(
      ACCENTS.red.hex,
    );

    (el as any).hass = createMockHass({
      states: {
        'lock.front': {
          entity_id: 'lock.front',
          state: 'locking',
          attributes: { friendly_name: 'Front Door', icon: 'mdi:lock' },
        },
      },
    });
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any).icon).toBe(
      'mdi:lock-clock',
    );
    expect((el.shadowRoot!.querySelector('.icon-circle') as HTMLElement).style.cssText).toContain(
      ACCENTS.amber.hex,
    );
  });

  it('updates room icon and badge icon for door binary_sensor entities', async () => {
    const el = await mountCard(
      'matte-room-card',
      {
        type: 'custom:matte-room-card',
        name: 'Entry',
        icon: 'mdi:home',
        status_entity: 'binary_sensor.entry_door',
        active_only_badges: false,
        badges: [{ entity: 'binary_sensor.entry_door' }],
      },
      createMockHass({
        states: {
          'binary_sensor.entry_door': {
            entity_id: 'binary_sensor.entry_door',
            state: 'off',
            attributes: { friendly_name: 'Entry Door', device_class: 'door' },
          },
        },
      }),
    );
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any).icon).toBe(
      'mdi:door-closed',
    );
    expect((el.shadowRoot!.querySelector('.mini-badge ha-icon') as any).icon).toBe(
      'mdi:door-closed',
    );

    (el as any).hass = createMockHass({
      states: {
        'binary_sensor.entry_door': {
          entity_id: 'binary_sensor.entry_door',
          state: 'on',
          attributes: { friendly_name: 'Entry Door', device_class: 'door' },
        },
      },
    });
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector('.icon-circle ha-icon') as any).icon).toBe(
      'mdi:door-open',
    );
    expect((el.shadowRoot!.querySelector('.mini-badge ha-icon') as any).icon).toBe(
      'mdi:door-open',
    );
  });
});
