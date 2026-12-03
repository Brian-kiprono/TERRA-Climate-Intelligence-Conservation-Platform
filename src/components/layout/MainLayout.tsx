import React from 'react';
import { Header } from '@/src/components/navigation/Header';
import { Footer } from '@/src/components/layout/Footer';
import { ToastViewport } from '@/src/components/feedback/ToastViewport';
import { ErrorBoundary } from '@/src/components/feedback/ErrorBoundary';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--terra-bg-canvas)] text-[var(--terra-ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--terra-radius-sm)] focus:bg-[var(--terra-forest-deep)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>
      <Footer />
      <ToastViewport />
    </div>
  );
}
