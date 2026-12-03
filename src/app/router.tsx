import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/src/components/layout/MainLayout';

const HomePage = lazy(() => import('@/src/pages/Home/HomePage'));
const ClimatePage = lazy(() => import('@/src/pages/Climate/ClimatePage'));
const MapPage = lazy(() => import('@/src/pages/Map/MapPage'));
const InitiativesPage = lazy(() => import('@/src/pages/Initiatives/InitiativesPage'));
const InitiativeDetailPage = lazy(() => import('@/src/pages/Initiatives/InitiativeDetailPage'));
const ProjectsPage = lazy(() => import('@/src/pages/Projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/src/pages/Projects/ProjectDetailPage'));
const JournalPage = lazy(() => import('@/src/pages/Journal/JournalPage'));
const ArticleDetailPage = lazy(() => import('@/src/pages/Journal/ArticleDetailPage'));
const ImpactPage = lazy(() => import('@/src/pages/Impact/ImpactPage'));
const TakeActionPage = lazy(() => import('@/src/pages/TakeAction/TakeActionPage'));
const AboutPage = lazy(() => import('@/src/pages/About/AboutPage'));
const ContactPage = lazy(() => import('@/src/pages/Contact/ContactPage'));
const AuthPage = lazy(() => import('@/src/pages/Auth/AuthPage'));
const AdminPage = lazy(() => import('@/src/pages/Admin/AdminPage'));
const NotFoundPage = lazy(() => import('@/src/pages/NotFoundPage'));

function RouteLoadingSkeleton() {
  return (
    <div className="terra-container py-16" aria-busy="true" aria-label="Loading view">
      <div className="h-8 w-64 animate-pulse rounded bg-[var(--terra-bg-elevated)]" />
      <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-[var(--terra-bg-elevated)]" />
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="h-56 animate-pulse rounded bg-[var(--terra-bg-elevated)]" />
        <div className="h-56 animate-pulse rounded bg-[var(--terra-bg-elevated)]" />
        <div className="h-56 animate-pulse rounded bg-[var(--terra-bg-elevated)]" />
      </div>
    </div>
  );
}

export function TerraRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<RouteLoadingSkeleton />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/climate" element={<ClimatePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/initiatives/:slug" element={<InitiativeDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<ArticleDetailPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/take-action" element={<TakeActionPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
