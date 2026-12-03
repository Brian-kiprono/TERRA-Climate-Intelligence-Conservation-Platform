export type OperatingMode = 'local-demo' | 'firebase-connected';

export type VerificationStatus =
  | 'imported-historical'
  | 'demonstration'
  | 'estimated'
  | 'live-api'
  | 'user-submitted';

export type UserRole = 'visitor' | 'member' | 'editor' | 'admin';

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  alt: string;
  caption: string;
  credit: string;
  aspectRatio: '16:9' | '4:3';
  width: number;
  height: number;
  category: 'forest' | 'ocean' | 'alpine' | 'restoration' | 'energy' | 'wetland';
}

export interface ClimateDataPoint {
  year: number;
  label: string;
  value: number;
  secondaryValue?: number;
  region?: string;
}

export interface ClimateDatasetProvenance {
  datasetId: string;
  title: string;
  category:
    | 'temperature'
    | 'co2'
    | 'sea-level'
    | 'renewables'
    | 'forest-cover'
    | 'biodiversity';
  sourceOrganization: string;
  sourceUrl: string;
  indicator: string;
  unit: string;
  regionCoverage: string[];
  dateRange: string;
  retrievalDate: string;
  license: string;
  methodology: string;
  verificationStatus: VerificationStatus;
  summary: string;
  chartDefaultType: 'line' | 'area' | 'bar';
  seriesLabel: string;
  secondarySeriesLabel?: string;
  pointsByRegion: Record<string, ClimateDataPoint[]>;
}

export type InitiativeCategory =
  | 'Forest Conservation'
  | 'Ocean Conservation'
  | 'Wildlife Protection'
  | 'Wetland Restoration'
  | 'Biodiversity'
  | 'Watershed Protection';

export type ProjectStatus = 'Active' | 'Monitoring' | 'Planning' | 'Completed';

export interface ImpactMetric {
  label: string;
  value: string;
  unit: string;
  status: VerificationStatus;
  note: string;
}

export interface ConservationInitiative {
  id: string;
  slug: string;
  title: string;
  category: InitiativeCategory;
  region: 'Americas' | 'Europe' | 'Asia-Pacific' | 'Africa' | 'Global Oceans';
  locationName: string;
  coordinates: [number, number]; // [lng, lat]
  status: ProjectStatus;
  progressPercent: number;
  summary: string;
  challenge: string;
  objectives: string[];
  approach: string;
  stewardshipNote: string;
  verificationStatus: VerificationStatus;
  heroImageId: string;
  galleryImageIds: string[];
  metrics: ImpactMetric[];
  updatedAt: string;
  relatedSlugs: string[];
}

export type SustainabilityCategory =
  | 'Solar Energy'
  | 'Regenerative Farming'
  | 'Water Conservation'
  | 'Circular Economy'
  | 'Green Buildings'
  | 'Community Cleanups'
  | 'Reforestation';

export interface SustainabilityProject {
  id: string;
  slug: string;
  title: string;
  category: SustainabilityCategory;
  region: 'Americas' | 'Europe' | 'Asia-Pacific' | 'Africa';
  locationName: string;
  coordinates: [number, number];
  status: ProjectStatus;
  objective: string;
  summary: string;
  technicalDetails: string;
  verificationStatus: VerificationStatus;
  heroImageId: string;
  galleryImageIds: string[];
  measurableOutcomes: ImpactMetric[];
  updatedAt: string;
}

export type JournalCategory =
  | 'Investigations'
  | 'Climate Explainers'
  | 'Field Dispatches'
  | 'Wildlife'
  | 'Sustainability Guides';

export interface ArticleCitation {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  readingTimeMinutes: number;
  featured: boolean;
  heroImageId: string;
  supportingImageId: string;
  excerpt: string;
  pullQuote: string;
  marginNote: string;
  paragraphs: string[];
  citations: ArticleCitation[];
  relatedSlugs: string[];
}

export interface ImpactReportDocument {
  id: string;
  title: string;
  reportingPeriod: string;
  geographicCoverage: string;
  verificationStatus: VerificationStatus;
  summary: string;
  methodology: string;
  updatedAt: string;
  highlights: ImpactMetric[];
  ecosystemBreakdown: {
    ecosystem: string;
    hectares: number;
    sharePercent: number;
  }[];
}

export interface ActionGuide {
  id: string;
  title: string;
  domain:
    | 'Waste Reduction'
    | 'Freshwater'
    | 'Biodiversity'
    | 'Native Trees'
    | 'Clean Energy'
    | 'Community Action';
  effortLevel: 'Everyday Habit' | 'Household Shift' | 'Community Effort';
  summary: string;
  evidenceNote: string;
  steps: string[];
  cautionNote: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  category: 'General Inquiry' | 'Data & Sources' | 'Conservation' | 'Press & Editorial';
  message: string;
  submittedAt: string;
  deliveryMode: 'local-demo-preview' | 'firestore' | 'api-endpoint';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  mode: OperatingMode;
  savedInitiativeSlugs: string[];
  savedProjectSlugs: string[];
  savedArticleSlugs: string[];
  completedActionIds: string[];
}

export interface MapSiteFeature {
  id: string;
  kind: 'initiative' | 'project' | 'station';
  title: string;
  category: string;
  region: string;
  locationName: string;
  coordinates: [number, number];
  status: string;
  summary: string;
  metricHighlight: string;
  imageId: string;
  detailHref: string;
}
