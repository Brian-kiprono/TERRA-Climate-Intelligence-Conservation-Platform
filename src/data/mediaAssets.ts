import type { MediaAsset } from '@/src/types/terra';

export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  heroForest: {
    id: 'heroForest',
    title: 'Temperate Old-Growth Canopy at Dawn',
    url: '/src/assets/images/hero_temperate_forest_1796317294054.jpg',
    alt: 'Misty ancient temperate rainforest mountains and sunlit conifer valley ridge at dawn',
    caption: 'Fig. 1 — Coastal temperate rainforest canopy and watershed ridge at first light.',
    credit: 'TERRA Editorial Archive',
    aspectRatio: '16:9',
    width: 1408,
    height: 792,
    category: 'forest',
  },
  oceanKelp: {
    id: 'oceanKelp',
    title: 'Pacific Kelp Beds and Coastal Swells',
    url: '/src/assets/images/ocean_kelp_coast_1796317294554.jpg',
    alt: 'Cold Pacific ocean waves breaking against volcanic sea stacks over submerged kelp beds',
    caption: 'Fig. 2 — Cold-water rocky intertidal zone supporting nearshore bull kelp ecosystems.',
    credit: 'TERRA Marine Documentation',
    aspectRatio: '4:3',
    width: 1200,
    height: 900,
    category: 'ocean',
  },
  alpineGlacier: {
    id: 'alpineGlacier',
    title: 'Braided Glacial Meltwater Basin',
    url: '/src/assets/images/alpine_glacier_basin_1796317295412.jpg',
    alt: 'High-altitude glacial mountain valley with braided silver meltwater rivers and alpine tundra',
    caption: 'Fig. 3 — Alpine catchment monitoring station along braided glacial outwash channels.',
    credit: 'TERRA Cryosphere Dispatch',
    aspectRatio: '4:3',
    width: 1200,
    height: 900,
    category: 'alpine',
  },
  reforestation: {
    id: 'reforestation',
    title: 'Highland Native Reforestation Fieldwork',
    url: '/src/assets/images/reforestation_fieldwork_1796317295983.jpg',
    alt: 'Conservation worker planting native saplings along misty highland slopes with ferns and morning light',
    caption: 'Fig. 4 — Mixed-species native sapling establishment in degraded upland watershed soils.',
    credit: 'TERRA Restoration Field Notes',
    aspectRatio: '4:3',
    width: 1200,
    height: 900,
    category: 'restoration',
  },
  solarGrassland: {
    id: 'solarGrassland',
    title: 'Agrivoltaic Native Prairie Solar Array',
    url: '/src/assets/images/solar_grassland_array_1796317295540.jpg',
    alt: 'Photovoltaic solar panel rows integrated among blooming native prairie wildflowers at sunset',
    caption: 'Fig. 5 — Pollinator-friendly native meadow restoration beneath ground-mounted solar arrays.',
    credit: 'TERRA Energy & Land Use Archive',
    aspectRatio: '4:3',
    width: 1200,
    height: 900,
    category: 'energy',
  },
  wetlandMangrove: {
    id: 'wetlandMangrove',
    title: 'Tidal Mangrove Estuary Waterways',
    url: '/src/assets/images/wetland_mangrove_estuary_1796317296842.jpg',
    alt: 'Aerial perspective of winding coastal mangrove channels and tidal wetlands in warm afternoon light',
    caption: 'Fig. 6 — Estuarine mangrove buffer attenuating coastal storm surge and sequestering blue carbon.',
    credit: 'TERRA Coastal Wetlands Survey',
    aspectRatio: '4:3',
    width: 1200,
    height: 900,
    category: 'wetland',
  },
};

export function getMediaAsset(id: string): MediaAsset {
  return MEDIA_ASSETS[id] ?? MEDIA_ASSETS.heroForest;
}

export const ALL_MEDIA_ASSETS: MediaAsset[] = Object.values(MEDIA_ASSETS);
