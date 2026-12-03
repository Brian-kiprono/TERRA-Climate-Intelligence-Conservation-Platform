import { openMeteoResponseSchema } from '@/src/schemas/terraSchemas';
import { getTerraConfig } from '@/src/services/config/env';

export interface LiveStationTemperatureReading {
  stationName: string;
  latitude: number;
  longitude: number;
  period: string;
  averageTempC: number;
  minTempC: number;
  maxTempC: number;
  points: { date: string; tempC: number }[];
  sourceOrganization: string;
  sourceUrl: string;
  license: string;
  retrievedAt: string;
}

const memoryCache = new Map<string, LiveStationTemperatureReading>();

export async function fetchOpenMeteoStationSample(params: {
  stationName: string;
  latitude: number;
  longitude: number;
}): Promise<LiveStationTemperatureReading> {
  const config = getTerraConfig();
  if (!config.enableLiveClimateAdapters) {
    throw new Error('Live external climate adapters are disabled in configuration.');
  }

  const cacheKey = `${params.latitude.toFixed(2)},${params.longitude.toFixed(2)}`;
  const cached = memoryCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const end = new Date();
  end.setDate(end.getDate() - 5);
  const start = new Date(end);
  start.setDate(start.getDate() - 30);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const url = new URL('https://archive-api.open-meteo.com/v1/archive');
  url.searchParams.set('latitude', String(params.latitude));
  url.searchParams.set('longitude', String(params.longitude));
  url.searchParams.set('start_date', fmt(start));
  url.searchParams.set('end_date', fmt(end));
  url.searchParams.set('daily', 'temperature_2m_mean');
  url.searchParams.set('timezone', 'UTC');

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 7000);

  try {
    const response = await fetch(url.toString(), { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Open-Meteo returned HTTP ${response.status}`);
    }
    const json: unknown = await response.json();
    const parsed = openMeteoResponseSchema.parse(json);

    const points: { date: string; tempC: number }[] = [];
    parsed.daily.time.forEach((date, idx) => {
      const value = parsed.daily.temperature_2m_mean[idx];
      if (typeof value === 'number' && Number.isFinite(value)) {
        points.push({ date, tempC: Number(value.toFixed(1)) });
      }
    });

    if (points.length === 0) {
      throw new Error('No valid temperature observations returned for this period.');
    }

    const temps = points.map((p) => p.tempC);
    const sum = temps.reduce((acc, v) => acc + v, 0);

    const reading: LiveStationTemperatureReading = {
      stationName: params.stationName,
      latitude: parsed.latitude,
      longitude: parsed.longitude,
      period: `${points[0].date} to ${points[points.length - 1].date}`,
      averageTempC: Number((sum / temps.length).toFixed(1)),
      minTempC: Math.min(...temps),
      maxTempC: Math.max(...temps),
      points,
      sourceOrganization: 'Open-Meteo Historical Weather API (ERA5 Reanalysis)',
      sourceUrl: 'https://open-meteo.com/',
      license: 'CC BY 4.0',
      retrievedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC',
    };

    memoryCache.set(cacheKey, reading);
    return reading;
  } finally {
    window.clearTimeout(timeout);
  }
}
