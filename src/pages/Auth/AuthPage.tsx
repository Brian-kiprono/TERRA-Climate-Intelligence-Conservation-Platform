import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Bookmark, LogOut, UserCheck } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { authCredentialsSchema } from '@/src/schemas/terraSchemas';
import {
  signInWithFirebase,
  registerWithFirebase,
  requestPasswordReset,
} from '@/src/services/auth/authService';
import { PageMeta } from '@/src/components/feedback/PageMeta';

export default function AuthPage() {
  const {
    config,
    user,
    demoPreviewActive,
    toggleDemoPreview,
    signOut,
    initiatives,
    projects,
    articles,
    savedInitiatives,
    savedProjects,
    savedArticles,
    showToast,
  } = useTerra();

  const [mode, setMode] = useState<'signin' | 'register' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleFirebaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'reset') {
        if (!email.includes('@')) {
          throw new Error('Enter a valid email address for password reset.');
        }
        await requestPasswordReset(email);
        showToast({ tone: 'success', title: 'Password reset email dispatched' });
      } else {
        const parsed = authCredentialsSchema.safeParse({
          email,
          password,
          displayName: mode === 'register' ? displayName : undefined,
        });
        if (!parsed.success) {
          throw new Error(parsed.error.issues[0]?.message ?? 'Invalid credentials');
        }
        if (mode === 'register') {
          await registerWithFirebase(email, password, displayName || 'TERRA Reader');
          showToast({ tone: 'success', title: 'Account created' });
        } else {
          await signInWithFirebase(email, password);
          showToast({ tone: 'success', title: 'Signed in successfully' });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const savedInitList = initiatives.filter((i) => savedInitiatives.includes(i.slug));
  const savedProjList = projects.filter((p) => savedProjects.includes(p.slug));
  const savedArtList = articles.filter((a) => savedArticles.includes(a.slug));

  return (
    <>
      <PageMeta
        title="Account & Saved Library – TERRA"
        description="Manage saved initiatives, projects, and journal stories, or configure Firebase Authentication."
      />

      <div className="terra-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
                <Lock className="h-4 w-4" aria-hidden="true" />
                {config.firebaseConfigured
                  ? 'Firebase Authentication Connected'
                  : 'Authentication Architecture (Local Demo)'}
              </div>

              {user ? (
                <div className="mt-4 space-y-4">
                  <h1 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                    {user.displayName}
                  </h1>
                  <p className="text-sm text-[var(--terra-ink-secondary)]">
                    {user.email} · Role: <strong className="capitalize">{user.role}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] px-4 py-2 text-xs font-semibold text-[var(--terra-ink-primary)]"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              ) : config.firebaseConfigured ? (
                <form onSubmit={handleFirebaseSubmit} className="mt-5 space-y-4">
                  <h1 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                    {mode === 'signin'
                      ? 'Sign In'
                      : mode === 'register'
                        ? 'Create Account'
                        : 'Reset Password'}
                  </h1>

                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setMode('signin')}
                      className={`px-2.5 py-1 rounded ${mode === 'signin' ? 'bg-[var(--terra-forest-soft)] font-semibold text-[var(--terra-forest-deep)]' : 'text-[var(--terra-ink-muted)]'}`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className={`px-2.5 py-1 rounded ${mode === 'register' ? 'bg-[var(--terra-forest-soft)] font-semibold text-[var(--terra-forest-deep)]' : 'text-[var(--terra-ink-muted)]'}`}
                    >
                      Register
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('reset')}
                      className={`px-2.5 py-1 rounded ${mode === 'reset' ? 'bg-[var(--terra-forest-soft)] font-semibold text-[var(--terra-forest-deep)]' : 'text-[var(--terra-ink-muted)]'}`}
                    >
                      Reset
                    </button>
                  </div>

                  {mode === 'register' && (
                    <div>
                      <label className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                        Display Name
                      </label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 min-h-[40px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 text-sm"
                    />
                  </div>

                  {mode !== 'reset' && (
                    <div>
                      <label className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 text-sm"
                      />
                    </div>
                  )}

                  {error && <p className="text-xs text-red-700">{error}</p>}

                  <button
                    type="submit"
                    disabled={busy}
                    className="min-h-[42px] w-full rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    {busy ? 'Processing...' : mode === 'reset' ? 'Send Reset Link' : 'Continue'}
                  </button>
                </form>
              ) : (
                <div className="mt-4 space-y-4">
                  <h1 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                    Firebase Auth Not Configured
                  </h1>
                  <p className="text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    TERRA is running in Local Demonstration Mode. Real accounts and role-based permissions activate automatically when <code className="font-mono-tabular text-xs">VITE_FIREBASE_*</code> variables are configured.
                  </p>
                  <div className="rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] p-4 text-xs text-[var(--terra-ink-secondary)]">
                    We never simulate fake login sessions. You can toggle the non-privileged Local Reader Preview below to inspect bookmark views without backend authentication.
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleDemoPreview(!demoPreviewActive)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--terra-ink-primary)]"
                  >
                    <UserCheck className="h-4 w-4 text-[var(--terra-forest-deep)]" aria-hidden="true" />
                    {demoPreviewActive
                      ? 'Exit Local Reader Preview'
                      : 'Enable Local Reader Preview (Unauthenticated)'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Saved Reading & Bookmarks */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-[var(--terra-forest-deep)]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Saved Library
                </h2>
              </div>
              <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">
                {user
                  ? 'Synchronized with your Firestore profile.'
                  : 'Persisted in current browser session while running in Local Demonstration Mode.'}
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                    Saved Initiatives ({savedInitList.length})
                  </h3>
                  {savedInitList.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">No saved initiatives yet.</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {savedInitList.map((i) => (
                        <li key={i.id}>
                          <Link
                            to={`/initiatives/${i.slug}`}
                            className="text-sm font-medium text-[var(--terra-forest-deep)] hover:underline"
                          >
                            {i.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="border-t border-[var(--terra-border-hairline)] pt-4">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                    Saved Sustainability Projects ({savedProjList.length})
                  </h3>
                  {savedProjList.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">No saved projects yet.</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {savedProjList.map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/projects/${p.slug}`}
                            className="text-sm font-medium text-[var(--terra-ocean-blue)] hover:underline"
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="border-t border-[var(--terra-border-hairline)] pt-4">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                    Bookmarked Journal Stories ({savedArtList.length})
                  </h3>
                  {savedArtList.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">No bookmarked stories yet.</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {savedArtList.map((a) => (
                        <li key={a.id}>
                          <Link
                            to={`/journal/${a.slug}`}
                            className="text-sm font-medium text-[var(--terra-forest-deep)] hover:underline"
                          >
                            {a.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
