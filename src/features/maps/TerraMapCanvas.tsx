import { useEffect, useRef, useState } from 'react';
import {
  Map as MapLibreMap,
  Marker,
  AttributionControl,
  type StyleSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ZoomIn, ZoomOut, RotateCcw, Globe2 } from 'lucide-react';
import type { MapSiteFeature } from '@/src/types/terra';
import { getTerraConfig } from '@/src/services/config/env';

interface TerraMapCanvasProps {
  features: MapSiteFeature[];
  selectedId: string | null;
  onSelectFeature: (feature: MapSiteFeature) => void;
}

function colorForKind(kind: MapSiteFeature['kind']): string {
  switch (kind) {
    case 'initiative':
      return '#1B4332';
    case 'project':
      return '#1D4E68';
    case 'station':
    default:
      return '#B45309';
  }
}

export function TerraMapCanvas({
  features,
  selectedId,
  onSelectFeature,
}: TerraMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [tileLoading, setTileLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || fallbackMode) {
      return;
    }

    const config = getTerraConfig();
    let map: MapLibreMap;
    try {
      const styleSource: string | StyleSpecification = config.mapStyleUrl
        ? config.mapStyleUrl
        : {
            version: 8,
            sources: {
              carto: {
                type: 'raster',
                tiles: [
                  'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
                  'https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
                ],
                tileSize: 256,
                attribution: '© OpenStreetMap contributors © CARTO',
              },
            },
            layers: [
              {
                id: 'carto-light',
                type: 'raster',
                source: 'carto',
                minzoom: 0,
                maxzoom: 19,
              },
            ],
          };

      map = new MapLibreMap({
        container: el,
        style: styleSource,
        center: [5, 22],
        zoom: 1.45,
        attributionControl: false,
      });

      map.addControl(new AttributionControl({ compact: true }), 'bottom-right');

      map.on('load', () => {
        setTileLoading(false);
      });

      map.on('error', () => {
        // If remote tiles cannot be reached in offline/restricted networks, switch to SVG projection fallback
        setTileLoading(false);
        setFallbackMode(true);
      });

      mapRef.current = map;
    } catch {
      setTileLoading(false);
      setFallbackMode(true);
      return;
    }

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [fallbackMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || fallbackMode) {
      return;
    }

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    features.forEach((feature) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `${feature.title} — ${feature.locationName}`);
      const isSelected = feature.id === selectedId;
      btn.style.width = isSelected ? '20px' : '15px';
      btn.style.height = isSelected ? '20px' : '15px';
      btn.style.borderRadius = '9999px';
      btn.style.border = '2.5px solid #FFFFFF';
      btn.style.backgroundColor = colorForKind(feature.kind);
      btn.style.boxShadow = '0 2px 6px rgba(0,0,0,0.35)';
      btn.style.cursor = 'pointer';

      btn.addEventListener('click', () => {
        onSelectFeature(feature);
        map.flyTo({ center: feature.coordinates, zoom: Math.max(map.getZoom(), 4.2), duration: 600 });
      });

      const marker = new Marker({ element: btn })
        .setLngLat(feature.coordinates)
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [features, selectedId, onSelectFeature, fallbackMode]);

  const handleZoomIn = () => {
    if (fallbackMode) {
      setZoomLevel((z) => Math.min(2.5, z + 0.35));
      return;
    }
    mapRef.current?.zoomIn({ duration: 250 });
  };

  const handleZoomOut = () => {
    if (fallbackMode) {
      setZoomLevel((z) => Math.max(1, z - 0.35));
      return;
    }
    mapRef.current?.zoomOut({ duration: 250 });
  };

  const handleReset = () => {
    if (fallbackMode) {
      setZoomLevel(1);
      return;
    }
    mapRef.current?.flyTo({ center: [5, 22], zoom: 1.45, duration: 450 });
  };

  return (
    <div className="relative h-[460px] w-full overflow-hidden rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[#E7ECE9] sm:h-[540px]">
      {!fallbackMode ? (
        <>
          <div ref={containerRef} className="h-full w-full" aria-label="Interactive environmental map" />
          {tileLoading && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#E7ECE9]/70 text-xs font-medium text-[var(--terra-ink-secondary)]">
              Initializing MapLibre GL basemap...
            </div>
          )}
        </>
      ) : (
        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#DCE6E2] p-4"
          aria-label="Offline equirectangular coordinate projection"
        >
          <svg
            viewBox="0 0 1000 500"
            className="h-full w-full transition-transform duration-200"
            style={{ transform: `scale(${zoomLevel})` }}
            role="img"
            aria-label="Global coordinate grid with environmental project markers"
          >
            <rect width="1000" height="500" fill="#D5E2DF" />
            {/* Latitude / Longitude Graticule */}
            {[-60, -30, 0, 30, 60].map((lat) => {
              const y = ((90 - lat) / 180) * 500;
              return (
                <line
                  key={`lat-${lat}`}
                  x1={0}
                  y1={y}
                  x2={1000}
                  y2={y}
                  stroke="#B8C9C3"
                  strokeWidth={lat === 0 ? 1.5 : 0.75}
                  strokeDasharray={lat === 0 ? undefined : '4 4'}
                />
              );
            })}
            {[-120, -60, 0, 60, 120].map((lng) => {
              const x = ((lng + 180) / 360) * 1000;
              return (
                <line
                  key={`lng-${lng}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={500}
                  stroke="#B8C9C3"
                  strokeWidth={0.75}
                  strokeDasharray="4 4"
                />
              );
            })}
            {/* Simplified Continental Landmass Silhouettes */}
            <path
              d="M95,95 L235,80 L280,150 L215,215 L170,225 L140,180 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />
            <path
              d="M235,245 L320,260 L335,340 L285,435 L250,410 L240,320 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />
            <path
              d="M460,95 L570,85 L605,145 L555,175 L470,170 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />
            <path
              d="M465,190 L575,195 L615,280 L555,390 L505,365 L485,270 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />
            <path
              d="M585,95 L845,95 L875,215 L765,250 L660,225 L615,170 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />
            <path
              d="M765,305 L865,310 L875,385 L775,385 Z"
              fill="#BFCDBB"
              stroke="#9BAE98"
              strokeWidth="1"
            />

            {features.map((feature) => {
              const x = ((feature.coordinates[0] + 180) / 360) * 1000;
              const y = ((90 - feature.coordinates[1]) / 180) * 500;
              const isSelected = feature.id === selectedId;
              return (
                <g
                  key={feature.id}
                  onClick={() => onSelectFeature(feature)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 10 : 7}
                    fill={colorForKind(feature.kind)}
                    stroke="#FFFFFF"
                    strokeWidth={2.5}
                  />
                  <title>{`${feature.title} (${feature.locationName})`}</title>
                </g>
              );
            })}
          </svg>
          <div className="absolute bottom-3 left-3 rounded-[var(--terra-radius-sm)] bg-white/90 px-3 py-1.5 text-xs text-[var(--terra-ink-secondary)]">
            Local Equirectangular Fallback Projection Active (No WebGL/Tile Connection Required)
          </div>
        </div>
      )}

      {/* Map Toolbar Controls */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in map"
          className="flex h-10 w-10 items-center justify-center rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs hover:bg-[var(--terra-bg-elevated)]"
        >
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out map"
          className="flex h-10 w-10 items-center justify-center rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs hover:bg-[var(--terra-bg-elevated)]"
        >
          <ZoomOut className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset map view"
          className="flex h-10 w-10 items-center justify-center rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs hover:bg-[var(--terra-bg-elevated)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setFallbackMode((prev) => !prev)}
          aria-label="Toggle fallback coordinate projection"
          title="Switch between MapLibre tiles and offline coordinate projection"
          className="flex h-10 w-10 items-center justify-center rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs hover:bg-[var(--terra-bg-elevated)]"
        >
          <Globe2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
