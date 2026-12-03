import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="terra-container py-20">
          <div className="mx-auto max-w-xl rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-8">
            <div className="flex items-center gap-2 text-[var(--terra-alert-amber)]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                View Recovery
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold text-[var(--terra-ink-primary)]">
              Unable to render this section
            </h1>
            <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="mt-6 inline-flex items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--terra-forest-mid)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reload View
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
