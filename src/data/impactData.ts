import type { ImpactReportDocument } from '@/src/types/terra';

export const SEED_IMPACT_REPORTS: ImpactReportDocument[] = [
  {
    id: 'impact-2026-demo',
    title: 'TERRA 2026 Annual Portfolio Synthesis (Demonstration Model)',
    reportingPeriod: 'Jan 2025 – Feb 2026',
    geographicCoverage: '6 Pilot Regions (Americas, Europe, Africa, Asia-Pacific)',
    verificationStatus: 'demonstration',
    summary:
      'Illustrative impact synthesis demonstrating how TERRA structures transparent ecological metrics, methodology disclosures, and downloadable reporting archives without fabricating real-world charitable claims.',
    methodology:
      'All numerical totals in this local demonstration report aggregate the sample initiative and project records bundled in TERRA Local Demonstration Mode. When connected to Firestore and field verification workflows, each figure binds to uploaded audit evidence and third-party registry IDs.',
    updatedAt: '2026-02-24',
    highlights: [
      {
        label: 'Sample Forest & Riparian Footprint (Demo)',
        value: '2,155',
        unit: 'hectares',
        status: 'demonstration',
        note: 'Aggregated across sample watershed & cloud-forest demonstrations.',
      },
      {
        label: 'Sample Wetland & Estuarine Area (Demo)',
        value: '860',
        unit: 'hectares',
        status: 'demonstration',
        note: 'Illustrative coastal mangrove restoration zone.',
      },
      {
        label: 'Sample Clean Energy Capacity (Demo)',
        value: '4.25',
        unit: 'MWp',
        status: 'demonstration',
        note: 'Sample prairie agrivoltaics + field station estimate.',
      },
      {
        label: 'Sample Marine Plastic Diverted (Demo)',
        value: '34.8',
        unit: 'metric tons',
        status: 'demonstration',
        note: 'Illustrative port collection loop dataset.',
      },
    ],
    ecosystemBreakdown: [
      { ecosystem: 'Temperate & Highland Forest', hectares: 2155, sharePercent: 64 },
      { ecosystem: 'Coastal Mangrove Wetlands', hectares: 860, sharePercent: 25 },
      { ecosystem: 'Agroforestry & Pollinator Prairie', hectares: 328, sharePercent: 10 },
      { ecosystem: 'Alpine Catchment Buffers', hectares: 45, sharePercent: 1 },
    ],
  },
  {
    id: 'impact-2025-demo',
    title: 'TERRA 2025 Baseline Audit Framework (Demonstration Model)',
    reportingPeriod: 'Jan 2024 – Dec 2024',
    geographicCoverage: '5 Pilot Regions',
    verificationStatus: 'demonstration',
    summary:
      'Baseline demonstration report illustrating year-over-year survivorship tracking, culvert remediation milestones, and data quality classification.',
    methodology:
      'Structured demonstration baseline comparing initial site inventories against 12-month survivorship transects.',
    updatedAt: '2025-03-10',
    highlights: [
      {
        label: 'Sample Saplings Monitored (Demo)',
        value: '48,500',
        unit: 'stems',
        status: 'demonstration',
        note: 'Illustrative 12-month survival tracking cohort.',
      },
      {
        label: 'Sample Hydrological Stations (Demo)',
        value: '23',
        unit: 'gauges',
        status: 'demonstration',
        note: 'Combined alpine and watershed telemetry nodes.',
      },
      {
        label: 'Sample Coastline Surveyed (Demo)',
        value: '24.5',
        unit: 'km',
        status: 'demonstration',
        note: 'Illustrative intertidal reef transects.',
      },
      {
        label: 'Sample Smallholdings Engaged (Demo)',
        value: '140',
        unit: 'farms',
        status: 'demonstration',
        note: 'Demonstrative agroforestry participation count.',
      },
    ],
    ecosystemBreakdown: [
      { ecosystem: 'Temperate & Highland Forest', hectares: 1620, sharePercent: 67 },
      { ecosystem: 'Coastal Mangrove Wetlands', hectares: 540, sharePercent: 22 },
      { ecosystem: 'Agroforestry & Pollinator Prairie', hectares: 240, sharePercent: 10 },
      { ecosystem: 'Alpine Catchment Buffers', hectares: 30, sharePercent: 1 },
    ],
  },
];
