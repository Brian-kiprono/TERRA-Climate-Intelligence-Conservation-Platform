import type { JournalArticle } from '@/src/types/terra';

export const SEED_ARTICLES: JournalArticle[] = [
  {
    id: 'art-watershed-memory',
    slug: 'why-old-growth-watersheds-regulate-heat',
    title: 'The Thermal Memory of Old-Growth Watersheds',
    subtitle:
      'How multi-layered forest canopies, deep mossy soils, and cold hyporheic flows buffer rivers against extreme summer heat.',
    category: 'Investigations',
    authorName: 'Dr. Clara Lindqvist',
    authorRole: 'Forest Hydrology Editor',
    publishedAt: '2026-02-20',
    readingTimeMinutes: 7,
    featured: true,
    heroImageId: 'heroForest',
    supportingImageId: 'reforestation',
    excerpt:
      'When clear-cut slopes replace multi-century conifers, streams lose more than shade—they lose the subterranean sponge that keeps meltwater cool into August.',
    pullQuote:
      'A forest is not merely an inventory of standing timber; it is a vertical hydraulic engine operating across centuries.',
    marginNote:
      'Field note: Multi-canopy temperate stands routinely hold understory air temperatures 3°C to 5°C cooler than adjacent open clearings during midsummer heat domes.',
    paragraphs: [
      'Walk from an exposed logging road into an intact coastal temperate rainforest at noon in late July and the shift is immediate. The air thickens with humidity, moss cushions absorb footsteps, and the roar of a snowmelt creek carries a sharp chill even when valley ridges bake under thirty-degree sunlight.',
      'For decades, forest policy treated trees primarily as board-feet or, more recently, as simple carbon-storage cylinders. Yet hydrological instrumentation across Pacific Northwest and European mountain catchments reveals a far more intricate reality: mature forests regulate water temperature and seasonal scarcity through structural complexity that monoculture plantations cannot replicate quickly.',
      'Beneath two-hundred-year-old Sitka spruce and Douglas fir crowns, decaying nurse logs hold up to four times their dry weight in water. That moisture percolates slowly through porous mineral soil into the hyporheic zone—the saturated gravel bed beneath and beside every river channel—where cold groundwater continuously exchanges with surface flow.',
      'When watersheds are simplified into even-aged rows, peak winter storms flush sediment rapidly downstream while August baseflows drop precipitously. Restoring resilience therefore requires more than counting saplings planted; it demands protecting remaining intact corridors, reconnecting floodplains, and measuring long-term stream thermal stability.',
    ],
    citations: [
      {
        id: 'cit-1',
        title: 'NASA GISS Surface Temperature Analysis (GISTEMP v4)',
        publisher: 'NASA Goddard Institute for Space Studies',
        year: '2025',
        url: 'https://data.giss.nasa.gov/gistemp/',
      },
      {
        id: 'cit-2',
        title: 'Riparian Shade and Hyporheic Exchange in Forested Catchments',
        publisher: 'USDA Forest Service Research Archive',
        year: '2023',
        url: 'https://www.fs.usda.gov/research/',
      },
    ],
    relatedSlugs: ['reading-kelp-canopies-from-below', 'glacier-hydrology-after-peak-melt'],
  },
  {
    id: 'art-kelp-canopies',
    slug: 'reading-kelp-canopies-from-below',
    title: 'Reading the Cold-Water Coast from Below the Tide Line',
    subtitle:
      'Understanding why nearshore kelp forests fluctuate dramatically with marine heatwaves—and what patient monitoring reveals.',
    category: 'Wildlife',
    authorName: 'Mateo Alvarez',
    authorRole: 'Marine Ecology Correspondent',
    publishedAt: '2026-02-05',
    readingTimeMinutes: 6,
    featured: false,
    heroImageId: 'oceanKelp',
    supportingImageId: 'wetlandMangrove',
    excerpt:
      'Beneath turbulent Pacific swells, bull kelp anchors entire coastal food webs—yet its fate is tied tightly to subtle shifts in upwelling and ocean warmth.',
    pullQuote:
      'Coastal restoration succeeds when we measure ecosystems over full oceanographic cycles, not single press releases.',
    marginNote:
      'Upwelling note: Cold, nutrient-rich deep water rising along eastern boundary currents sustains rapid spring kelp blade elongation.',
    paragraphs: [
      'From the basalt headlands of the North Pacific, bull kelp looks sparse at low tide—a handful of bronze pneumatocysts bobbing in whitewater surge. Slip beneath the surface with a cold-water drysuit, however, and those floating bulbs anchor a cathedral of sunlit amber blades thirty feet tall.',
      'Unlike tropical coral reefs, cold-water kelp forests grow at extraordinary speeds when spring winds drive deep, nitrate-rich water toward the coast. Yet that very dynamism makes them sensitive barometers of ocean warming. Prolonged marine heatwaves starve kelp of nitrogen while favoring grazing purple sea urchins.',
      'Long-term reef transects demonstrate that recovery rarely follows a straight line. Sheltered rocky coves where cold water pools or where sea otters and predatory sea stars persist act as vital spore banks, seeding adjacent coastline when cooler La Niña currents return.',
    ],
    citations: [
      {
        id: 'cit-3',
        title: 'Global Mean Sea Level & Ocean Heat Observations',
        publisher: 'NASA Sea Level Change Portal',
        year: '2025',
        url: 'https://sealevel.nasa.gov/',
      },
    ],
    relatedSlugs: ['why-old-growth-watersheds-regulate-heat', 'blue-carbon-in-tidal-estuaries'],
  },
  {
    id: 'art-glacier-hydrology',
    slug: 'glacier-hydrology-after-peak-melt',
    title: 'After Peak Water: Mapping Braided Alpine Catchments',
    subtitle:
      'As mountain glaciers thin, downstream valleys face a quiet shift from reliable August meltwater to volatile spring runoff.',
    category: 'Climate Explainers',
    authorName: 'Nadia Benali',
    authorRole: 'Cryosphere & Data Journalist',
    publishedAt: '2026-01-24',
    readingTimeMinutes: 8,
    featured: false,
    heroImageId: 'alpineGlacier',
    supportingImageId: 'heroForest',
    excerpt:
      'Glaciers act as multi-century water towers. Tracking when a basin crosses "peak water" helps mountain communities prepare decades ahead.',
    pullQuote:
      'Open hydrological data transforms abstract global temperature curves into practical watershed planning.',
    marginNote:
      'Methodology note: Peak water refers to the turning point after which total annual glacial meltwater volume begins a long-term decline as ice area shrinks.',
    paragraphs: [
      'At 2,400 meters in late summer, a braided glacial river carries milky rock flour across wide gravel bars. To an untrained eye, the swollen grey channels look abundant—even reassuring. Yet glaciologists call this deceptive phase "peak water": the decades when accelerating ice melt temporarily swells summer rivers before the shrinking reservoir runs low.',
      'Understanding that curve matters deeply for valleys far below the snowline. Alpine snowpack and glacial ice traditionally release cold freshwater precisely during dry summer months when rain is scarce and agricultural demand peaks.',
      'Combining multi-decade surface temperature baselines with high-elevation gauge telemetry allows communities to plan storage wetlands, modernize irrigation efficiency, and safeguard high-altitude peatlands that hold moisture without concrete dams.',
    ],
    citations: [
      {
        id: 'cit-4',
        title: 'IPCC Sixth Assessment Report — High Mountain Areas',
        publisher: 'Intergovernmental Panel on Climate Change',
        year: '2023',
        url: 'https://www.ipcc.ch/',
      },
    ],
    relatedSlugs: ['why-old-growth-watersheds-regulate-heat', 'agrivoltaics-and-living-soil'],
  },
  {
    id: 'art-agrivoltaics',
    slug: 'agrivoltaics-and-living-soil',
    title: 'Solar Understory: When Clean Energy Shares Space with Prairie Roots',
    subtitle:
      'Why utility-scale solar farms do not have to choose between megawatts and native biodiversity.',
    category: 'Sustainability Guides',
    authorName: 'Samuel Okafor',
    authorRole: 'Energy Systems Analyst',
    publishedAt: '2026-01-12',
    readingTimeMinutes: 5,
    featured: false,
    heroImageId: 'solarGrassland',
    supportingImageId: 'reforestation',
    excerpt:
      'Replacing gravel pads beneath photovoltaic rows with deep-rooted native grasses stabilizes topsoil, supports pollinators, and boosts panel efficiency.',
    pullQuote:
      'Land-use intelligence means designing renewable infrastructure that leaves soil biology healthier than it arrived.',
    marginNote:
      'Energy context: Global wind and solar electricity generation passed 13% of total power in 2023 according to Ember & OWID historical compilations.',
    paragraphs: [
      'Early solar installations treated the ground beneath photovoltaic panels as inert real estate—scraped bare, compacted, and covered in crushed limestone or turfgrass requiring repeated mowing. That approach missed an ecological opportunity right beneath the steel racking.',
      'Across temperate plains and agricultural regions, pairing slightly elevated solar arrays with native prairie wildflowers creates a mutually beneficial microclimate. Deep-rooted grasses infiltrate stormwater during heavy downpours, store organic carbon underground, and shelter native bees.',
      'In turn, plant transpiration cools the air layer beneath the panels during hot summer afternoons, slightly improving photovoltaic conversion efficiency compared with heat-trapping gravel beds.',
    ],
    citations: [
      {
        id: 'cit-5',
        title: 'Electricity Mix & Renewable Share Datasets',
        publisher: 'Our World in Data / Ember',
        year: '2024',
        url: 'https://ourworldindata.org/renewable-energy',
      },
    ],
    relatedSlugs: ['glacier-hydrology-after-peak-melt', 'blue-carbon-in-tidal-estuaries'],
  },
  {
    id: 'art-blue-carbon',
    slug: 'blue-carbon-in-tidal-estuaries',
    title: 'Between Tides: Why Coastal Mangroves Outlast Seawalls',
    subtitle:
      'Field observations from restored estuarine channels where living root networks absorb storm energy and trap rich tidal sediment.',
    category: 'Field Dispatches',
    authorName: 'Linnea Morales',
    authorRole: 'Coastal Systems Writer',
    publishedAt: '2025-12-28',
    readingTimeMinutes: 6,
    featured: false,
    heroImageId: 'wetlandMangrove',
    supportingImageId: 'oceanKelp',
    excerpt:
      'Hard concrete embankments reflect waves and scour nearby beaches; intact mangrove belts dissipate wave energy across thousands of flexible stems.',
    pullQuote:
      'Living shorelines adapt with rising tides when given room to migrate inland.',
    marginNote:
      'Scientific caution: Blue carbon sequestration estimates vary widely by sediment depth and tidal regime; transparent baselines are essential.',
    paragraphs: [
      'Viewed from above at low tide, a healthy mangrove estuary resembles a branching circulatory system. Narrow dendritic creeks wind through dark organic mud, feeding tidal water deep into saltmarshes and carrying leaf litter back toward coastal fisheries.',
      'Unlike rigid concrete walls that eventually crack or undermine under relentless wave reflection, prop-root systems slow water velocity gradually. Sediment suspended in incoming tides settles peacefully among the roots, allowing healthy wetlands to accrete vertically over decades.',
      'Equally important is scientific humility: not every mudflat should be planted with mangroves, especially natural seagrass meadows or migratory shorebird flats. Successful coastal restoration always begins by reopening blocked tidal hydrology rather than forcing trees where tides do not naturally support them.',
    ],
    citations: [
      {
        id: 'cit-6',
        title: 'NOAA Atmospheric CO2 & Coastal Climate Indicators',
        publisher: 'NOAA Global Monitoring Laboratory',
        year: '2025',
        url: 'https://gml.noaa.gov/ccgg/trends/',
      },
    ],
    relatedSlugs: ['reading-kelp-canopies-from-below', 'why-old-growth-watersheds-regulate-heat'],
  },
];
