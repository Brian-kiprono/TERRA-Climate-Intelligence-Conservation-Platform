import type { ConservationInitiative } from '@/src/types/terra';

export const SEED_INITIATIVES: ConservationInitiative[] = [
  {
    id: 'init-olympic-watershed',
    slug: 'temperate-watershed-corridor',
    title: 'Coastal Temperate Watershed Corridor',
    category: 'Forest Conservation',
    region: 'Americas',
    locationName: 'Olympic Peninsula, Washington, USA',
    coordinates: [-123.6044, 47.8021],
    status: 'Active',
    progressPercent: 74,
    summary:
      'Sample demonstration initiative modeling multi-decade riparian buffer restoration and old-growth connectivity across coastal salmon-bearing watersheds.',
    challenge:
      'Historic timber clear-cutting and unpaved logging roads fragment cold-water streams, increasing sediment runoff and raising summer water temperatures for migratory fish.',
    objectives: [
      'Reconnect 18 km of fragmented riparian forest corridors using native conifer and alder guilds.',
      'Decommission legacy culvert barriers to restore natural sediment and nutrient transport.',
      'Establish long-term stream temperature sensors for open scientific monitoring.',
    ],
    approach:
      'Combines targeted native sapling underplanting with culvert removal and passive bioacoustic canopy monitoring across seasonal hydrology cycles.',
    stewardshipNote:
      'Sample Demonstration Record — Designed to illustrate TERRA initiative structure without implying endorsement by real-world land trusts.',
    verificationStatus: 'demonstration',
    heroImageId: 'heroForest',
    galleryImageIds: ['heroForest', 'reforestation', 'alpineGlacier'],
    metrics: [
      {
        label: 'Riparian Zone Targeted (Demo)',
        value: '1,420',
        unit: 'hectares',
        status: 'demonstration',
        note: 'Illustrative demonstration scope figure.',
      },
      {
        label: 'Native Saplings Tracked (Demo)',
        value: '48,500',
        unit: 'trees',
        status: 'demonstration',
        note: 'Sample cohort tracked across five plots.',
      },
      {
        label: 'Stream Sensors Deployed (Demo)',
        value: '14',
        unit: 'stations',
        status: 'demonstration',
        note: 'Simulated telemetry nodes for local mode.',
      },
    ],
    updatedAt: '2026-02-18',
    relatedSlugs: ['pacific-kelp-refuge', 'alpine-meltwater-observatory'],
  },
  {
    id: 'init-pacific-kelp',
    slug: 'pacific-kelp-refuge',
    title: 'Nearshore Bull Kelp & Cold-Water Refuge',
    category: 'Ocean Conservation',
    region: 'Americas',
    locationName: 'Mendocino Coast, California, USA',
    coordinates: [-123.7995, 39.3077],
    status: 'Monitoring',
    progressPercent: 58,
    summary:
      'Sample marine conservation program tracking cold-water upwelling zones, urchin barrens recovery, and nearshore kelp canopy resilience.',
    challenge:
      'Marine heatwaves and trophic imbalances have severely reduced bull kelp canopies along rocky temperate reefs, diminishing habitat for rockfish and coastal invertebrates.',
    objectives: [
      'Map seasonal kelp surface canopy density across 24 km of rocky shoreline.',
      'Support cold-water thermal refuge zones during warm-water anomaly summers.',
      'Publish open reef biodiversity transects for coastal researchers.',
    ],
    approach:
      'Uses diver transect surveys paired with intertidal temperature loggers to evaluate natural spore recruitment in sheltered coves.',
    stewardshipNote:
      'Sample Demonstration Record — Metrics represent illustrative coastal monitoring models.',
    verificationStatus: 'demonstration',
    heroImageId: 'oceanKelp',
    galleryImageIds: ['oceanKelp', 'wetlandMangrove'],
    metrics: [
      {
        label: 'Coastline Surveyed (Demo)',
        value: '24.5',
        unit: 'km',
        status: 'demonstration',
        note: 'Sample intertidal monitoring transect length.',
      },
      {
        label: 'Reef Plots Monitored (Demo)',
        value: '32',
        unit: 'sites',
        status: 'demonstration',
        note: 'Illustrative quarterly dive survey plots.',
      },
    ],
    updatedAt: '2026-02-10',
    relatedSlugs: ['temperate-watershed-corridor', 'estuarine-mangrove-buffer'],
  },
  {
    id: 'init-alpine-meltwater',
    slug: 'alpine-meltwater-observatory',
    title: 'High-Alpine Glacial Catchment Study',
    category: 'Watershed Protection',
    region: 'Europe',
    locationName: 'Valais Alps, Switzerland',
    coordinates: [7.6586, 46.0207],
    status: 'Active',
    progressPercent: 82,
    summary:
      'Sample hydrological monitoring initiative studying alpine snowpack timing, braided meltwater shifts, and downstream community water security.',
    challenge:
      'Accelerated glacier retreat alters seasonal peak runoff timing, straining late-summer irrigation, hydropower stability, and high-altitude wetland ecosystems.',
    objectives: [
      'Document braided meltwater turbidity and seasonal flow curves across three elevations.',
      'Protect fragile alpine peat mosses that naturally buffer flash snowmelt surges.',
      'Deliver open seasonal runoff forecasts in local demonstration datasets.',
    ],
    approach:
      'Solar-powered weather stations and stream gauges log meltwater conductivity and discharge every hour across ice-free summer windows.',
    stewardshipNote:
      'Sample Demonstration Record — Coordinates mark real geographic terrain for demonstration mapping.',
    verificationStatus: 'demonstration',
    heroImageId: 'alpineGlacier',
    galleryImageIds: ['alpineGlacier', 'heroForest'],
    metrics: [
      {
        label: 'Catchment Elevation Span',
        value: '1,950–3,400',
        unit: 'm ASL',
        status: 'estimated',
        note: 'Representative alpine basin elevation band.',
      },
      {
        label: 'Hydrological Gauges (Demo)',
        value: '9',
        unit: 'sensors',
        status: 'demonstration',
        note: 'Sample catchment sensor network.',
      },
    ],
    updatedAt: '2026-01-29',
    relatedSlugs: ['temperate-watershed-corridor', 'highland-native-canopy'],
  },
  {
    id: 'init-mangrove-estuary',
    slug: 'estuarine-mangrove-buffer',
    title: 'Tidal Mangrove & Blue Carbon Estuary',
    category: 'Wetland Restoration',
    region: 'Asia-Pacific',
    locationName: 'Sundarbans Fringe, West Bengal, India',
    coordinates: [88.851, 21.9497],
    status: 'Active',
    progressPercent: 67,
    summary:
      'Sample wetland restoration initiative restoring natural tidal hydrology and multi-species mangrove buffers along cyclone-exposed delta channels.',
    challenge:
      'Salinity intrusion and embankment erosion weaken coastal flood protection while degrading nursery waters for estuarine fisheries.',
    objectives: [
      'Re-establish natural tidal flushing across abandoned aquaculture impoundments.',
      'Plant salt-tolerant pioneer mangrove belts to stabilize exposed mudflats.',
      'Measure sediment accretion and pore-water salinity quarterly.',
    ],
    approach:
      'Community-stewarded nursery beds raise native Avicennia and Rhizophora propagules synchronized with monsoon tidal cycles.',
    stewardshipNote:
      'Sample Demonstration Record — Illustrates coastal wetland modeling in TERRA.',
    verificationStatus: 'demonstration',
    heroImageId: 'wetlandMangrove',
    galleryImageIds: ['wetlandMangrove', 'oceanKelp'],
    metrics: [
      {
        label: 'Estuarine Area Modeled (Demo)',
        value: '860',
        unit: 'hectares',
        status: 'demonstration',
        note: 'Sample tidal restoration footprint.',
      },
      {
        label: 'Tidal Channels Cleared (Demo)',
        value: '11.4',
        unit: 'km',
        status: 'demonstration',
        note: 'Illustrative hydrological reconnection length.',
      },
    ],
    updatedAt: '2026-02-04',
    relatedSlugs: ['pacific-kelp-refuge', 'highland-native-canopy'],
  },
  {
    id: 'init-highland-canopy',
    slug: 'highland-native-canopy',
    title: 'Highland Cloud Forest Regeneration',
    category: 'Biodiversity',
    region: 'Americas',
    locationName: 'Chocó Andean Slopes, Ecuador',
    coordinates: [-78.732, 0.089],
    status: 'Active',
    progressPercent: 63,
    summary:
      'Sample biodiversity corridor linking fragmented montane cloud forest patches to support epiphytes, amphibians, and migratory birds.',
    challenge:
      'Steep pasture conversion disrupts cloud moisture capture and isolates forest-dependent wildlife populations across elevation gradients.',
    objectives: [
      'Establish mixed-canopy agroforestry buffers along steep headwater slopes.',
      'Monitor amphibian acoustic diversity across connected forest fragments.',
      'Protect soil organic matter against heavy tropical rainfall erosion.',
    ],
    approach:
      'Local field crews cultivate diverse native seedlings in shade nurseries and track survival rates at 6-, 12-, and 36-month intervals.',
    stewardshipNote:
      'Sample Demonstration Record — Built for local-first exploration without fabricated institutional claims.',
    verificationStatus: 'demonstration',
    heroImageId: 'reforestation',
    galleryImageIds: ['reforestation', 'heroForest'],
    metrics: [
      {
        label: 'Corridor Span (Demo)',
        value: '640',
        unit: 'hectares',
        status: 'demonstration',
        note: 'Sample cloud forest linkage zone.',
      },
      {
        label: 'Native Tree Species (Demo)',
        value: '38',
        unit: 'species',
        status: 'demonstration',
        note: 'Diverse native nursery propagation count.',
      },
    ],
    updatedAt: '2026-02-22',
    relatedSlugs: ['temperate-watershed-corridor', 'savanna-wildlife-corridor'],
  },
  {
    id: 'init-savanna-wildlife',
    slug: 'savanna-wildlife-corridor',
    title: 'Rift Valley Seasonal Grazing & Wildlife Corridor',
    category: 'Wildlife Protection',
    region: 'Africa',
    locationName: 'Tarangire–Manyara Basin, Tanzania',
    coordinates: [35.95, -3.83],
    status: 'Planning',
    progressPercent: 41,
    summary:
      'Sample wildlife coexistence corridor preserving seasonal dry-season migration paths and natural waterholes between savanna reserves.',
    challenge:
      'Fencing and expanding road infrastructure block wet-to-dry season movement routes required by large herbivores and carnivores.',
    objectives: [
      'Map open wildlife passageways in collaboration with pastoralist land stewards.',
      'Restore degraded seasonal wetland pans to reduce human-wildlife water conflict.',
      'Monitor corridor permeability using non-invasive camera traps.',
    ],
    approach:
      'Prioritizes open rangeland easements, seasonal grazing rotation calendars, and community water-point maintenance.',
    stewardshipNote:
      'Sample Demonstration Record — Illustrative regional conservation profile.',
    verificationStatus: 'demonstration',
    heroImageId: 'alpineGlacier',
    galleryImageIds: ['alpineGlacier', 'wetlandMangrove'],
    metrics: [
      {
        label: 'Passage Length (Demo)',
        value: '42',
        unit: 'km',
        status: 'demonstration',
        note: 'Sample migration linkage transect.',
      },
      {
        label: 'Water Pans Restored (Demo)',
        value: '6',
        unit: 'basins',
        status: 'demonstration',
        note: 'Illustrative dry-season hydrology nodes.',
      },
    ],
    updatedAt: '2026-01-19',
    relatedSlugs: ['highland-native-canopy', 'estuarine-mangrove-buffer'],
  },
];
