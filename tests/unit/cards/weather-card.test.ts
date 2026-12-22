import { describe, expect, it } from 'vitest';
import '../../../src/cards/weather-card';
import { createMockHass } from '../../helpers/mock-hass';
import { mountCard } from '../../setup';

describe('matte-weather-card', () => {
  it('throws when entity is missing', () => {
    const el = document.createElement('matte-weather-card') as any;
    expect(() => el.setConfig({ type: 'custom:matte-weather-card' })).toThrow(
      'Weather entity is required',
    );
  });

  it('renders missing entity placeholder', async () => {
    const el = await mountCard(
      'matte-weather-card',
      { type: 'custom:matte-weather-card', entity: 'weather.missing' },
      createMockHass(),
    );
    expect(el.shadowRoot!.querySelector('.mm-missing')).not.toBeNull();
  });

  it('renders current weather, details, and fetches daily forecast via callWS', async () => {
    const hass = createMockHass({
      states: {
        'weather.home': {
          entity_id: 'weather.home',
          state: 'sunny',
          attributes: {
            friendly_name: 'Home Weather',
            temperature: 21,
            humidity: 45,
            wind_speed: 12,
            wind_speed_unit: 'km/h',
          },
        },
      },
    });
    const el = await mountCard(
      'matte-weather-card',
      {
        type: 'custom:matte-weather-card',
        entity: 'weather.home',
        show_details: true,
        show_forecast: true,
        forecast_type: 'daily',
      },
      hass,
    );
    expect(el.shadowRoot!.textContent).toContain('21');
    expect(
      hass.wsCalls.some(
        (c) => c.domain === 'weather' && c.service === 'get_forecasts',
      ),
    ).toBe(true);
  });

  it('shows forecast unavailable on callWS failure and unavailable card state', async () => {
    const hass = createMockHass({
      states: {
        'weather.home': {
          entity_id: 'weather.home',
          state: 'rainy',
          attributes: { friendly_name: 'Home', temperature: 14 },
        },
        'weather.dead': {
          entity_id: 'weather.dead',
          state: 'unavailable',
          attributes: { friendly_name: 'Dead' },
        },
      },
      wsOverrides: { failForecast: true },
    });
    const errEl = await mountCard(
      'matte-weather-card',
      { type: 'custom:matte-weather-card', entity: 'weather.home', show_forecast: true },
      hass,
    );
    expect(errEl.shadowRoot!.textContent).toContain('Forecast unavailable');

    const deadEl = await mountCard(
      'matte-weather-card',
      { type: 'custom:matte-weather-card', entity: 'weather.dead' },
      hass,
    );
    expect(deadEl.shadowRoot!.querySelector('.card')?.classList.contains('unavailable')).toBe(true);
  });

  it('supports twice_daily forecasts, interactive toggle, and precipitation probability/amount', async () => {
    const hass = createMockHass({
      states: {
        'weather.home': {
          entity_id: 'weather.home',
          state: 'partlycloudy',
          attributes: {
            friendly_name: 'Home',
            temperature: 18,
            precipitation_unit: 'mm',
            supported_features: 1 | 2 | 4,
          },
        },
      },
    });
    const el = await mountCard(
      'matte-weather-card',
      {
        type: 'custom:matte-weather-card',
        entity: 'weather.home',
        show_forecast: true,
        forecast_type: 'twice_daily',
        show_forecast_toggle: true,
        show_precipitation: true,
      },
      hass,
    );
    expect(
      hass.wsCalls.some(
        (c) => c.service === 'get_forecasts' && c.service_data?.type === 'twice_daily',
      ),
    ).toBe(true);
    expect(el.shadowRoot!.textContent).toContain('75%');
    expect(el.shadowRoot!.querySelector('.forecast-toggle')).not.toBeNull();

    // Switch interactively to Hourly
    const hourlyBtn = Array.from(
      el.shadowRoot!.querySelectorAll('.forecast-toggle-btn'),
    ).find((b) => b.textContent?.trim() === 'Hourly') as HTMLButtonElement;
    expect(hourlyBtn).toBeTruthy();
    hourlyBtn.click();
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(
      hass.wsCalls.some(
        (c) => c.service === 'get_forecasts' && c.service_data?.type === 'hourly',
      ),
    ).toBe(true);

    // precipitation_type: amount renders mm when present
    const amtEl = await mountCard(
      'matte-weather-card',
      {
        type: 'custom:matte-weather-card',
        entity: 'weather.home',
        show_forecast: true,
        forecast_type: 'twice_daily',
        precipitation_type: 'amount',
      },
      hass,
    );
    expect(amtEl.shadowRoot!.textContent).toContain('3.2 mm');

    // show_precipitation: false hides drops
    const noPrecipEl = await mountCard(
      'matte-weather-card',
      {
        type: 'custom:matte-weather-card',
        entity: 'weather.home',
        show_forecast: true,
        forecast_type: 'twice_daily',
        show_precipitation: false,
      },
      hass,
    );
    expect(noPrecipEl.shadowRoot!.querySelector('.forecast-precip')).toBeNull();
  });
});
