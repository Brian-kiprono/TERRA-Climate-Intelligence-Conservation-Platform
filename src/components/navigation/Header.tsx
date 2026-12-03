import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const PRIMARY_NAV = [
  { to: '/climate', label: 'Climate' },
  { to: '/map', label: 'Map' },
  { to: '/initiatives', label: 'Initiatives' },
  { to: '/journal', label: 'Journal' },
  { to: '/impact', label: 'Impact' },
];

const DRAWER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/climate', label: 'Climate Intelligence' },
  { to: '/map', label: 'Interactive Map' },
  { to: '/initiatives', label: 'Conservation Initiatives' },
  { to: '/projects', label: 'Sustainability Projects' },
  { to: '/journal', label: 'Journal & Storytelling' },
  { to: '/impact', label: 'Impact Reporting' },
  { to: '/take-action', label: 'Take Action' },
  { to: '/about', label: 'About TERRA' },
  { to: '/contact', label: 'Contact' },
  { to: '/auth', label: 'Account & Saved Items' },
  { to: '/admin', label: 'Admin Console' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-canvas)]/95 backdrop-blur-sm">
      <div className="terra-container flex h-16 items-center justify-between gap-8">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight text-[var(--terra-forest-deep)] whitespace-nowrap shrink-0"
        >
          TERRA
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--terra-ink-secondary)]"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'border-[var(--terra-forest-deep)] text-[var(--terra-ink-primary)]'
                    : 'border-transparent hover:border-[var(--terra-border-strong)] hover:text-[var(--terra-ink-primary)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/take-action"
            className="hidden sm:inline-flex items-center justify-center rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--terra-forest-mid)] whitespace-nowrap shrink-0"
          >
            Take Action
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="terra-mobile-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          id="terra-mobile-drawer"
          className="border-t border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="terra-container grid grid-cols-1 gap-1 py-4 sm:grid-cols-2"
          >
            {DRAWER_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-[var(--terra-radius-sm)] px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--terra-forest-soft)] text-[var(--terra-forest-deep)]'
                      : 'text-[var(--terra-ink-secondary)] hover:bg-[var(--terra-bg-elevated)] hover:text-[var(--terra-ink-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
