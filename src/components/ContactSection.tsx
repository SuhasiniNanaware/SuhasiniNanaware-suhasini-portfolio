import { useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  RESUME_FILENAME,
  RESUME_PDF_PATH,
  downloadVerifiedResume,
} from '../utils/resumeAsset';

interface ContactSectionProps {
  onViewResume: () => void;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface InquiryErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type FeedbackState = {
  type: 'error' | 'info';
  message: string;
  mailtoHref?: string;
  copyText?: string;
} | null;

export function ContactSection({ onViewResume }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isDownloadingResume, setIsDownloadingResume] = useState(false);
  const [resumeDownloadError, setResumeDownloadError] = useState<string | null>(null);

  const handleResumeDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (isDownloadingResume) return;
    setIsDownloadingResume(true);
    setResumeDownloadError(null);
    try {
      await downloadVerifiedResume();
    } catch (err) {
      console.error('Contact resume download failed:', err);
      setResumeDownloadError(
        err instanceof Error
          ? err.message
          : 'Unable to download resume PDF. Please try again.'
      );
    } finally {
      setIsDownloadingResume(false);
    }
  };

  const handleFieldChange = (field: keyof InquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (copiedMessage) {
      setCopiedMessage(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: leave mailto link accessible
    }
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Fallback: leave mailto link and form text available
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const honeypot = new FormData(e.currentTarget).get('website');
    if (honeypot) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextErrors: InquiryErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim()) nextErrors.message = 'Message is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFeedback({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting your inquiry.',
      });
      const firstKey = (['fullName', 'email', 'subject', 'message'] as const).find(
        (key) => nextErrors[key]
      );
      if (firstKey) document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }

    setErrors({});
    setFeedback(null);
    setIsSubmitting(true);
    setCopiedMessage(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: honeypot,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your inquiry.');
      }

      setFeedback({
        type: 'info',
        message: 'Your inquiry was sent successfully! Thank you for reaching out.',
      });

      setForm({
        fullName: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Contact submission failed:', error);
      setFeedback({
        type: 'error',
        message: error instanceof Error
          ? `${error.message} Please try again or contact me directly at ${PROFILE.email}.`
          : `Unable to send your inquiry. Please contact me directly at ${PROFILE.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full px-gutter-md py-gutter-sm rounded border bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant text-body-md font-body focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary transition-colors duration-state-change';

  return (
    <section id="contact" className="py-section-sm lg:py-section-lg">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left: Resume & Direct Links */}
        <div data-reveal id="resume" className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary">
              Resume &amp; Contact
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Let's Connect
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Open to campus placement opportunities, software engineering internships, and international graduate engineering roles.
            </p>
          </div>

          {/* Resume Card */}
          <div className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Curriculum Vitae / Resume
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Software Engineer Â· B.Tech 2027
                </p>
              </div>
              <FileText
                className="w-6 h-6 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_FILENAME}
                onClick={handleResumeDownload}
                aria-busy={isDownloadingResume}
                className="group flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {isDownloadingResume ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download
                    className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-state-change"
                    aria-hidden="true"
                  />
                )}
                <span>{isDownloadingResume ? 'DownloadingÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦' : 'Download Resume'}</span>
              </a>
              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
            {resumeDownloadError && (
              <p
                role="alert"
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-error dark:text-dark-error"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{resumeDownloadError}</span>
              </p>
            )}
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change w-fit"
              >
                <Mail
                  className="w-4 h-4 text-light-primary dark:text-dark-primary group-hover:translate-x-0.5 transition-transform duration-state-change shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center w-7 h-7 rounded border border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change w-fit"
            >
              <Briefcase
                className="w-4 h-4 text-light-primary dark:text-dark-primary group-hover:translate-x-0.5 transition-transform duration-state-change shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.linkedinDisplay}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change w-fit"
            >
              <Code2
                className="w-4 h-4 text-light-primary dark:text-dark-primary group-hover:translate-x-0.5 transition-transform duration-state-change shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.githubDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div data-reveal style={{ transitionDelay: '80ms' }} className="lg:col-span-7">
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex flex-col gap-gutter-md shadow-sm"
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] opacity-0" style={{ position: 'absolute', left: '-9999px' }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Full Name{' '}
                  <span className="text-light-primary dark:text-dark-primary" aria-hidden="true">
                    *
                  </span>
                </span>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-name' : undefined}
                  placeholder="Recruiter or hiring manager name"
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  className={`${inputBaseClass} ${
                    errors.fullName
                      ? 'border-light-error dark:border-dark-error'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                />
                {errors.fullName && (
                  <span id="error-name" className="font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Email Address{' '}
                  <span className="text-light-primary dark:text-dark-primary" aria-hidden="true">
                    *
                  </span>
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    className={`${inputBaseClass} pl-10 ${
                      errors.email
                        ? 'border-light-error dark:border-dark-error'
                        : 'border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  />
                </div>
                {errors.email && (
                  <span id="error-email" className="font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Subject{' '}
                <span className="text-light-primary dark:text-dark-primary" aria-hidden="true">
                  *
                </span>
              </span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                placeholder="Software Engineer Opportunity / Interview Inquiry"
                value={form.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                className={`${inputBaseClass} ${
                  errors.subject
                    ? 'border-light-error dark:border-dark-error'
                    : 'border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              />
              {errors.subject && (
                <span id="error-subject" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errors.subject}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Message{' '}
                <span className="text-light-primary dark:text-dark-primary" aria-hidden="true">
                  *
                </span>
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Share role details, interview scheduling, or project questions..."
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                className={`${inputBaseClass} ${
                  errors.message
                    ? 'border-light-error dark:border-dark-error'
                    : 'border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              />
              {errors.message && (
                <span id="error-message" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errors.message}
                </span>
              )}
            </label>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`p-gutter-md rounded border font-body text-body-sm text-light-on-surface dark:text-dark-on-surface flex flex-col gap-gutter-sm ${
                  feedback.type === 'error'
                    ? 'border-light-error dark:border-dark-error bg-light-error-container/30 dark:bg-dark-error-container/30'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container'
                }`}
              >
                <p>{feedback.message}</p>
                {(feedback.mailtoHref || feedback.copyText) && (
                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    {feedback.mailtoHref && (
                      <a
                        href={feedback.mailtoHref}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline w-fit"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open pre-filled email to {PROFILE.email}</span>
                      </a>
                    )}
                    {feedback.copyText && (
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(feedback.copyText!)}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change cursor-pointer"
                      >
                        {copiedMessage ? (
                          <Check className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{copiedMessage ? 'Message copied' : 'Copy message'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
  id="contact-submit-btn"
  type="submit"
  disabled={isSubmitting}
  aria-busy={isSubmitting}
  className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-[transform,background-color] duration-state-change ease-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
>
  <span className="font-body text-label-lg">
    {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
  </span>
  {isSubmitting ? (
    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
  ) : (
    <Send
      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-state-change"
      aria-hidden="true"
    />
  )}
</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


