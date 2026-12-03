import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { contactSubmissionSchema, initiativeDraftSchema } from '@/src/schemas/terraSchemas';
import { validateUploadFile, sanitizeFilename } from '@/src/services/storage/fileValidation';
import { isSafeHttpUrl, escapeCsvCell, slugify } from '@/src/utils/formatters';
import { TerraProvider } from '@/src/app/providers/TerraProvider';
import { MainLayout } from '@/src/components/layout/MainLayout';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/src/pages/Home/HomePage';
import InitiativesPage from '@/src/pages/Initiatives/InitiativesPage';
import ContactPage from '@/src/pages/Contact/ContactPage';
import ClimatePage from '@/src/pages/Climate/ClimatePage';
import AdminPage from '@/src/pages/Admin/AdminPage';

function renderWithRouter(ui: React.ReactElement, initialEntries = ['/']) {
  return render(
    <TerraProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/climate" element={<ClimatePage />} />
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={ui} />
          </Routes>
        </MainLayout>
      </MemoryRouter>
    </TerraProvider>
  );
}

describe('TERRA Security, Validation & Formatting Utilities', () => {
  it('blocks unsafe javascript: and data: URLs while allowing https:', () => {
    expect(isSafeHttpUrl('https://data.giss.nasa.gov/gistemp/')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
  });

  it('escapes potential CSV formula injection payloads', () => {
    expect(escapeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(escapeCsvCell('+1.28')).toBe("'+1.28");
    expect(escapeCsvCell('Global, 2024')).toBe('"Global, 2024"');
  });

  it('sanitizes filenames against path traversal and unsafe characters', () => {
    expect(sanitizeFilename('../../etc/passwd')).toBe('passwd');
    expect(sanitizeFilename('Forest Report (2026).PDF')).toBe('forest-report-2026-.pdf');
  });

  it('validates upload MIME types and file size limits strictly', () => {
    expect(
      validateUploadFile({ name: 'photo.webp', type: 'image/webp', size: 1024 * 500 }).valid
    ).toBe(true);
    expect(
      validateUploadFile({ name: 'script.svg', type: 'image/svg+xml', size: 1024 }).valid
    ).toBe(false);
    expect(
      validateUploadFile({ name: 'huge.jpg', type: 'image/jpeg', size: 9 * 1024 * 1024 }).valid
    ).toBe(false);
  });

  it('generates clean URL slugs', () => {
    expect(slugify('Olympic Watershed Corridor!')).toBe('olympic-watershed-corridor');
  });

  it('validates contact form schema and rejects honeypot spam', () => {
    const valid = contactSubmissionSchema.safeParse({
      name: 'Ada Lovelace',
      email: 'ada@example.org',
      subject: 'Dataset methodology question',
      category: 'Data & Sources',
      message: 'Could you clarify the baseline period used in the GISTEMP chart?',
      websiteHoneypot: '',
    });
    expect(valid.success).toBe(true);

    const spam = contactSubmissionSchema.safeParse({
      name: 'Bot',
      email: 'bot@example.org',
      subject: 'Spam offer',
      category: 'General Inquiry',
      message: 'Click here for automated promotion links and spam content.',
      websiteHoneypot: 'http://spam.example',
    });
    expect(spam.success).toBe(false);
  });

  it('validates admin initiative draft schema', () => {
    const result = initiativeDraftSchema.safeParse({
      title: 'Cascade Riparian Pilot',
      category: 'Forest Conservation',
      region: 'Americas',
      locationName: 'Oregon, USA',
      status: 'Planning',
      progressPercent: 20,
      summary: 'Sample watershed corridor pilot linking upland old growth.',
      challenge: 'Summer stream temperatures exceed cold-water thresholds.',
      approach: 'Plant native shade species and monitor flow sensors.',
    });
    expect(result.success).toBe(true);
  });
});

describe('TERRA UI & Core Workflows', () => {
  beforeEach(() => {
    window.scrollTo = () => {};
  });

  it('renders HomePage hero, baseline indicators, and navigation links', () => {
    renderWithRouter(<HomePage />, ['/']);
    expect(
      screen.getByRole('heading', {
        name: /Protecting living ecosystems through transparent climate data and fieldwork/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Climate Data/i })).toBeInTheDocument();
    expect(screen.getByText(/\+1\.28/)).toBeInTheDocument();
  });

  it('renders ClimatePage and toggles accessible data table', () => {
    renderWithRouter(<ClimatePage />, ['/climate']);
    expect(
      screen.getByRole('heading', { name: /Verified Baselines & Environmental Indicators/i })
    ).toBeInTheDocument();

    const tableToggle = screen.getByRole('button', { name: /Accessible Table/i });
    fireEvent.click(tableToggle);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
  });

  it('filters Conservation Initiatives by category and search', () => {
    renderWithRouter(<InitiativesPage />, ['/initiatives']);
    const oceanBtn = screen.getByRole('button', { name: 'Ocean Conservation' });
    fireEvent.click(oceanBtn);
    expect(screen.getByText(/Nearshore Bull Kelp & Cold-Water Refuge/i)).toBeInTheDocument();
    expect(screen.queryByText(/Highland Cloud Forest Regeneration/i)).not.toBeInTheDocument();
  });

  it('validates Contact form errors and logs local demo submission cleanly', async () => {
    renderWithRouter(<ContactPage />, ['/contact']);
    const submitBtn = screen.getByRole('button', { name: /Validate & Preview Message/i });
    fireEvent.click(submitBtn);

    expect(
      await screen.findByText(/Please enter your full name/i)
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Dr. Elena Rostova' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'elena@example.org' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'CO2 baseline verification' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: {
        value: 'Testing full validation flow for the TERRA climate contact form.',
      },
    });

    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(
        screen.getByText(/Validated locally \(No remote email sent\)/i)
      ).toBeInTheDocument();
    });
  });

  it('renders AdminPage in Local Demonstration Mode with diagnostics', () => {
    renderWithRouter(<AdminPage />, ['/admin']);
    expect(
      screen.getByRole('heading', { name: /CMS & Data Governance Console/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Local Demonstration Mode/i).length).toBeGreaterThanOrEqual(1);
  });
});
