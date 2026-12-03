import React, { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { contactSubmissionSchema } from '@/src/schemas/terraSchemas';
import { submitContactInquiry } from '@/src/services/data/terraRepository';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { PageMeta } from '@/src/components/feedback/PageMeta';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  category?: string;
  message?: string;
}

export default function ContactPage() {
  const { config, recordContactSubmission, showToast } = useTerra();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<
    'General Inquiry' | 'Data & Sources' | 'Conservation' | 'Press & Editorial'
  >('General Inquiry');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<'local-demo-preview' | 'firestore' | 'api-endpoint' | null>(null);

  const backendEmailConfigured = Boolean(config.contactApiEndpoint || config.firebaseConfigured);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsed = contactSubmissionSchema.safeParse({
      name,
      email,
      subject,
      category,
      message,
      websiteHoneypot: honeypot,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const saved = await submitContactInquiry({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        category: parsed.data.category,
        message: parsed.data.message,
      });
      recordContactSubmission(saved);
      setSubmittedMode(saved.deliveryMode);
      showToast({
        tone: saved.deliveryMode === 'local-demo-preview' ? 'info' : 'success',
        title:
          saved.deliveryMode === 'local-demo-preview'
            ? 'Validated in Local Demo Mode'
            : 'Message delivered',
        detail:
          saved.deliveryMode === 'local-demo-preview'
            ? 'Stored in local Admin Demo Inbox. Use the email link below for real correspondence.'
            : undefined,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit inquiry right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${encodeURIComponent(
    subject || 'TERRA Platform Inquiry'
  )}&body=${encodeURIComponent(message ? `${message}\n\nFrom: ${name} (${email})` : '')}`;

  return (
    <>
      <PageMeta
        title="Contact – TERRA"
        description="Contact the TERRA platform team regarding climate datasets, data provenance, conservation submissions, or editorial inquiries."
      />

      <div className="terra-container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
              Correspondence
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              Contact TERRA
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
              Questions about dataset citations, regional conservation records, or platform architecture? Reach out using the validated form or direct email fallback.
            </p>

            <div className="mt-8 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[var(--terra-forest-deep)]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[var(--terra-ink-primary)]">
                    Direct Email Fallback
                  </h2>
                  <p className="mt-1 text-xs text-[var(--terra-ink-secondary)]">
                    Configured contact address:{' '}
                    <a
                      href={mailtoHref}
                      className="font-medium text-[var(--terra-forest-deep)] underline"
                    >
                      {config.contactEmail}
                    </a>
                  </p>
                </div>
              </div>

              {!backendEmailConfigured && (
                <div className="rounded-[var(--terra-radius-sm)] bg-[var(--terra-alert-soft)] p-3.5 text-xs leading-relaxed text-[var(--terra-ink-primary)]">
                  <strong>Local Demonstration Mode Notice:</strong> No email delivery server or Firestore backend is connected in this environment. Submitting the form validates your input and logs a local session preview in the Admin Console rather than sending a real email.
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8 space-y-5"
            >
              {/* Honeypot anti-spam field hidden from assistive & visual users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave blank</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-2 text-sm text-[var(--terra-ink-primary)]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-2 text-sm text-[var(--terra-ink-primary)]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-category" className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                    Topic
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as
                          | 'General Inquiry'
                          | 'Data & Sources'
                          | 'Conservation'
                          | 'Press & Editorial'
                      )
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-2 text-sm text-[var(--terra-ink-primary)]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Data & Sources">Data &amp; Sources</option>
                    <option value="Conservation">Conservation</option>
                    <option value="Press & Editorial">Press &amp; Editorial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="mt-1.5 min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-2 text-sm text-[var(--terra-ink-primary)]"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-red-700">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--terra-ink-primary)]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] p-3 text-sm text-[var(--terra-ink-primary)]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div role="alert" className="flex items-start gap-2 rounded bg-red-50 p-3 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              {submittedMode && (
                <div
                  role="status"
                  className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-forest-soft)] p-4 text-xs text-[var(--terra-ink-primary)]"
                >
                  <div className="flex items-center gap-2 font-semibold text-[var(--terra-forest-deep)]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {submittedMode === 'local-demo-preview'
                      ? 'Validated locally (No remote email sent)'
                      : 'Inquiry submitted successfully'}
                  </div>
                  <p className="mt-1 text-[var(--terra-ink-secondary)]">
                    {submittedMode === 'local-demo-preview' ? (
                      <>
                        Your validated inquiry was recorded in the local session Admin Inbox. To send an actual email without a backend,{' '}
                        <a href={mailtoHref} className="font-semibold underline">
                          open your email client
                        </a>
                        .
                      </>
                    ) : (
                      'Your inquiry has been persisted to the connected backend.'
                    )}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--terra-forest-mid)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting
                    ? 'Validating...'
                    : backendEmailConfigured
                      ? 'Send Inquiry'
                      : 'Validate & Preview Message'}
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--terra-ink-primary)] hover:bg-[var(--terra-bg-elevated)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Open Email Client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
