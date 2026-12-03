import type { ActionGuide } from '@/src/types/terra';

export const ACTION_GUIDES: ActionGuide[] = [
  {
    id: 'action-native-habitat',
    title: 'Replace High-Water Turf with Native Meadow Pockets',
    domain: 'Biodiversity',
    effortLevel: 'Household Shift',
    summary:
      'Even a small corner of regionally native perennial plants provides nectar, host foliage, and soil infiltration without synthetic fertilizers.',
    evidenceNote:
      'Ecological studies consistently find native plant assemblages support significantly higher native insect and pollinator diversity than ornamental turfgrass.',
    steps: [
      'Identify 3–5 keystone perennial species native to your local watershed or ecoregion.',
      'Eliminate broad-spectrum garden pesticides so caterpillar and ground-nesting bee life cycles survive.',
      'Leave dried stems standing through winter as shelter for overwintering beneficial insects.',
    ],
    cautionNote:
      'Verify species lists with a regional botanical extension so non-native lookalikes are not planted accidentally.',
  },
  {
    id: 'action-waste-audit',
    title: 'Run a 14-Day Household Material & Food Waste Audit',
    domain: 'Waste Reduction',
    effortLevel: 'Everyday Habit',
    summary:
      'Measuring what enters your kitchen trash for two weeks reveals high-leverage ways to cut single-use packaging and wasted food.',
    evidenceNote:
      'According to UNEP Food Waste Index research, household food waste accounts for the majority of global post-harvest food losses, generating avoidable methane in landfills.',
    steps: [
      'Log discarded perishable groceries for 14 days to spot recurring over-purchases.',
      'Plan two weekly "use-first" meals around aging produce and grains.',
      'Compost vegetable scraps locally or through municipal organics collection.',
    ],
    cautionNote:
      'Focus on upstream reduction before relying on recycling symbols; many mixed plastics remain difficult to reprocess.',
  },
  {
    id: 'action-freshwater',
    title: 'Cut Peak Outdoor Irrigation & Track Household Leaks',
    domain: 'Freshwater',
    effortLevel: 'Everyday Habit',
    summary:
      'Simple leak checks and soil-moisture timing reduce municipal water demand during drought-prone summer months.',
    evidenceNote:
      'Standard municipal water audits show silent toilet flapper and irrigation valve leaks account for a disproportionate share of residential water loss.',
    steps: [
      'Read your water meter before bed and again before morning use to detect hidden leaks.',
      'Water established garden beds deeply at dawn rather than frequent shallow midday sprinkling.',
      'Install a simple rain barrel where local plumbing codes permit to capture roof runoff for ornamentals.',
    ],
    cautionNote:
      'Check local rainwater harvesting regulations and keep barrels screened against mosquitoes.',
  },
  {
    id: 'action-native-trees',
    title: 'Support Locally Adapted Native Tree Stewardship',
    domain: 'Native Trees',
    effortLevel: 'Community Effort',
    summary:
      'Effective reforestation depends on matching native species to local soil hydrology and funding multi-year sapling care—not one-day planting counts.',
    evidenceNote:
      'Forest ecology research emphasizes that natural regeneration and multi-year post-planting maintenance determine long-term survival far more than seedling counts alone.',
    steps: [
      'Prioritize local watershed or urban forestry groups that track 3- to 5-year tree survival rates.',
      'Volunteer for invasive weed clearing and mulching around young urban street trees during dry summers.',
      'Avoid supporting programs that plant non-native monocultures on natural grasslands or peatlands.',
    ],
    cautionNote:
      'Planting trees in intact native prairies or wetlands can actually harm biodiversity and release soil carbon.',
  },
  {
    id: 'action-clean-energy',
    title: 'Shift Home Thermal Loads & Evaluate Clean Grid Options',
    domain: 'Clean Energy',
    effortLevel: 'Household Shift',
    summary:
      'Understanding your utility’s electricity mix and reducing baseline heating/cooling leakage lowers fossil fuel demand year-round.',
    evidenceNote:
      'Building science assessments consistently identify air-sealing and insulation upgrades as the most cost-effective first step before sizing heat pumps or solar.',
    steps: [
      'Inspect window weatherstripping, attic hatches, and water-heater pipe insulation before winter.',
      'Review whether your local utility offers transparent time-of-use tariffs or community solar subscriptions.',
      'Compare lifecycle efficiency ratings when replacing aging gas water heaters or appliances.',
    ],
    cautionNote:
      'Verify any renewable energy tariff is backed by traceable regional certificates rather than unbundled legacy credits.',
  },
  {
    id: 'action-community-cleanup',
    title: 'Join Citizen Watershed Monitoring & Coastal Cleanups',
    domain: 'Community Action',
    effortLevel: 'Community Effort',
    summary:
      'Participating in structured waterway cleanups and citizen science logs builds both cleaner habitats and local environmental data.',
    evidenceNote:
      'Standardized litter tallies help municipalities identify chronic storm-drain pollution sources rather than relying solely on reactive cleanups.',
    steps: [
      'Join seasonal riverbend or coastal cleanups organized by verified municipal or watershed groups.',
      'Record recurring packaging or fishing gear types using standardized citizen-science tally cards.',
      'Share aggregated findings with local park and stormwater boards.',
    ],
    cautionNote:
      'Always wear puncture-resistant gloves and follow safety protocols near fast currents or tides.',
  },
];
