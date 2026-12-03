import { z } from 'zod';

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(4, 'Subject must be at least 4 characters.')
    .max(160, 'Subject must be 160 characters or fewer.'),
  category: z.enum([
    'General Inquiry',
    'Data & Sources',
    'Conservation',
    'Press & Editorial',
  ]),
  message: z
    .string()
    .trim()
    .min(20, 'Please include at least 20 characters in your message.')
    .max(4000, 'Message cannot exceed 4,000 characters.'),
  websiteHoneypot: z.string().max(0, 'Spam protection check triggered.').optional().default(''),
});

export type ContactFormValues = z.infer<typeof contactSubmissionSchema>;

export const initiativeDraftSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters.').max(140),
  category: z.enum([
    'Forest Conservation',
    'Ocean Conservation',
    'Wildlife Protection',
    'Wetland Restoration',
    'Biodiversity',
    'Watershed Protection',
  ]),
  region: z.enum(['Americas', 'Europe', 'Asia-Pacific', 'Africa', 'Global Oceans']),
  locationName: z.string().trim().min(3, 'Location name is required.').max(100),
  status: z.enum(['Active', 'Monitoring', 'Planning', 'Completed']),
  progressPercent: z.number().min(0).max(100),
  summary: z.string().trim().min(20, 'Summary must be at least 20 characters.').max(500),
  challenge: z.string().trim().min(20, 'Challenge description is required.').max(1200),
  approach: z.string().trim().min(20, 'Approach description is required.').max(1200),
});

export type InitiativeDraftValues = z.infer<typeof initiativeDraftSchema>;

export const projectDraftSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters.').max(140),
  category: z.enum([
    'Solar Energy',
    'Regenerative Farming',
    'Water Conservation',
    'Circular Economy',
    'Green Buildings',
    'Community Cleanups',
    'Reforestation',
  ]),
  region: z.enum(['Americas', 'Europe', 'Asia-Pacific', 'Africa']),
  locationName: z.string().trim().min(3, 'Location is required.').max(100),
  status: z.enum(['Active', 'Monitoring', 'Planning', 'Completed']),
  objective: z.string().trim().min(10, 'Objective is required.').max(200),
  summary: z.string().trim().min(20, 'Summary must be at least 20 characters.').max(500),
});

export type ProjectDraftValues = z.infer<typeof projectDraftSchema>;

export const articleDraftSchema = z.object({
  title: z.string().trim().min(8, 'Title must be at least 8 characters.').max(150),
  subtitle: z.string().trim().min(10, 'Subtitle must be at least 10 characters.').max(240),
  category: z.enum([
    'Investigations',
    'Climate Explainers',
    'Field Dispatches',
    'Wildlife',
    'Sustainability Guides',
  ]),
  authorName: z.string().trim().min(2, 'Author name is required.').max(80),
  readingTimeMinutes: z.number().int().min(1).max(45),
  excerpt: z.string().trim().min(20, 'Excerpt must be at least 20 characters.').max(400),
  bodyText: z.string().trim().min(40, 'Article body must be at least 40 characters.').max(10000),
});

export type ArticleDraftValues = z.infer<typeof articleDraftSchema>;

export const authCredentialsSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  displayName: z.string().trim().min(2).max(80).optional(),
});

export const openMeteoResponseSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  daily: z.object({
    time: z.array(z.string()),
    temperature_2m_mean: z.array(z.number().nullable()),
  }),
});
