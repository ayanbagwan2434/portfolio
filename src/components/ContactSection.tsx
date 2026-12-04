import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent' }
  | { status: 'unconfigured'; payload: ContactFormValues }
  | { status: 'error'; message: string };

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(portfolioConfig.social.email.trim());
  const hasLinkedIn = Boolean(portfolioConfig.social.linkedInUrl.trim());
  const hasEndpoint = Boolean(portfolioConfig.social.contactFormEndpoint.trim());

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitState({ status: 'idle' });
      return;
    }

    setErrors({});

    if (!hasEndpoint) {
      setSubmitState({ status: 'unconfigured', payload: { ...values } });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(portfolioConfig.social.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setSubmitState({ status: 'sent' });
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Could not reach the configured form endpoint. Please try again later.',
      });
    }
  };

  const handleCopyMessage = async (payload: ContactFormValues) => {
    const formatted = `Name: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\n${payload.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-zinc-100/50 dark:bg-zinc-950/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Left Column: Info & Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Contact</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                style={{ textWrap: 'balance' }}
              >
                {portfolioConfig.contact.heading}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {portfolioConfig.contact.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
              {/* GitHub */}
              <a
                href={portfolioConfig.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">GitHub</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      github.com/ayanbagwan2434
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </a>

              {/* Email */}
              {hasEmail ? (
                <a
                  href={`mailto:${portfolioConfig.social.email}`}
                  className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Email</p>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {portfolioConfig.social.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </a>
              ) : (
                <div className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/30">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Email Address
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                        Configurable in <code className="font-mono-tabular">src/config/portfolio.ts</code>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* LinkedIn */}
              {hasLinkedIn ? (
                <a
                  href={portfolioConfig.social.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </a>
              ) : (
                <div className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/30">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        LinkedIn Profile
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                        Configurable in <code className="font-mono-tabular">src/config/portfolio.ts</code>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship, collaboration, or project inquiry"
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share details about what you would like to build or discuss..."
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                {!hasEndpoint && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Form validates locally until an email endpoint is configured.
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback States */}
              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  data-testid="contact-unconfigured-notice"
                  className="rounded-xl border border-blue-500/40 bg-blue-50/70 dark:bg-blue-950/25 p-4 space-y-3 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Message validated — email backend not configured yet
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-300 text-xs leading-relaxed">
                        To enable live email delivery, add a Formspree or Web3Forms endpoint to{' '}
                        <code className="font-mono-tabular">social.contactFormEndpoint</code> in{' '}
                        <code className="font-mono-tabular">src/config/portfolio.ts</code>. No
                        message was transmitted.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopyMessage(submitState.payload)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>

                    {hasEmail && (
                      <a
                        href={buildMailtoHref(portfolioConfig.social.email, submitState.payload)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-medium hover:bg-zinc-800 dark:hover:bg-white transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/25 p-4 flex items-center gap-2.5 text-sm text-emerald-900 dark:text-emerald-200"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Your message has been delivered successfully.</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-50/70 dark:bg-red-950/25 p-4 flex items-center gap-2.5 text-sm text-red-900 dark:text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
