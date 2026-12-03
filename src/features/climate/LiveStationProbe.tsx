import { useState } from 'react';
import { RefreshCw, Radio, AlertCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  fetchOpenMeteoStationSample,
  type LiveStationTemperatureReading,
} from '@/src/services/climate/externalAdapters';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';

const MONITORING_STATIONS = [
  { id: 'olympic', name: 'Olympic Temperate Basin, WA', latitude: 47.8, longitude: -123.6 },
  { id: 'valais', name: 'Valais Alpine Catchment, CH', latitude: 46.02, longitude: 7.66 },
  { id: 'mauna-loa', name: 'Mauna Loa Slope, HI', latitude: 19.54, longitude: -155.58 },
  { id: 'sundarbans', name: 'Sundarbans Fringe, IN', latitude: 21.95, longitude: 88.85 },
];

export function LiveStationProbe() {
  const [selectedId, setSelectedId] = useState(MONITORING_STATIONS[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reading, setReading] = useState<LiveStationTemperatureReading | null>(null);

  const selectedStation =
    MONITORING_STATIONS.find((s) => s.id === selectedId) ?? MONITORING_STATIONS[0];

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOpenMeteoStationSample({
        stationName: selectedStation.name,
        latitude: selectedStation.latitude,
        longitude: selectedStation.longitude,
      });
      setReading(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} Local historical datasets remain available above.`
          : 'Live external adapter unavailable; local datasets remain active.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--terra-ocean-blue)]">
            <Radio className="h-4 w-4" aria-hidden="true" />
            Optional Live External Adapter (Keyless Open-Meteo ERA5)
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
            Recent 30-Day Reanalysis Mean Temperature Check
          </h3>
          <p className="mt-1 text-sm text-[var(--terra-ink-secondary)]">
            On-demand query to Open-Meteo Archive API (CC BY 4.0). No API key required; gracefully falls back if offline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select monitoring coordinate"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="min-h-[42px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-2 text-sm text-[var(--terra-ink-primary)]"
          >
            {MONITORING_STATIONS.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleFetch}
            disabled={loading}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-ocean-blue)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:opacity-90 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            {loading ? 'Fetching ERA5...' : 'Query Live Reference'}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[var(--terra-radius-sm)] border border-amber-300 bg-[var(--terra-alert-soft)] p-4 text-sm text-[var(--terra-ink-primary)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--terra-alert-amber)]" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {reading && (
        <div className="mt-6 space-y-4 border-t border-[var(--terra-border-hairline)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <VerificationLabel status="live-api" />
              <p className="mt-1 text-sm font-semibold text-[var(--terra-ink-primary)]">
                {reading.stationName} ({reading.latitude.toFixed(2)}°, {reading.longitude.toFixed(2)}°)
              </p>
              <p className="text-xs text-[var(--terra-ink-muted)]">
                Window: {reading.period} · Source: {reading.sourceOrganization} ({reading.license})
              </p>
            </div>
            <div className="flex gap-6 font-mono-tabular text-sm">
              <div>
                <span className="block text-xs text-[var(--terra-ink-muted)]">30d Mean</span>
                <span className="text-lg font-semibold text-[var(--terra-ink-primary)]">
                  {reading.averageTempC} °C
                </span>
              </div>
              <div>
                <span className="block text-xs text-[var(--terra-ink-muted)]">Min / Max</span>
                <span className="text-lg font-semibold text-[var(--terra-ink-primary)]">
                  {reading.minTempC} / {reading.maxTempC} °C
                </span>
              </div>
            </div>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reading.points} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DED4" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#5A625D' }} minTickGap={24} />
                <YAxis tick={{ fontSize: 11, fill: '#5A625D' }} unit="°C" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="tempC"
                  name="Daily Mean (°C)"
                  stroke="#1D4E68"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}
