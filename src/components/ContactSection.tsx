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
      className="py-20 lg:py-28 bg-[#F4EDE2]/65 dark:bg-[#181410]"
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
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
                06 · Contact
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
                style={{ textWrap: 'balance' }}
              >
                {portfolioConfig.contact.heading}
              </h2>
              <p className="text-base text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
                {portfolioConfig.contact.description}
              </p>
            </div>

            <div className="space-y-3.5 pt-4 border-t border-[#E4D9C8] dark:border-[#2E2720]">
              {/* GitHub */}
              <a
                href={portfolioConfig.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] hover:border-[#CBBBA4] dark:hover:border-[#493D31] transition-all duration-200 shadow-[0_6px_20px_-14px_rgba(31,26,21,0.1)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#241E18] flex items-center justify-center text-[#1F1A15] dark:text-[#F5EFE6] shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#8C7E70] dark:text-[#988B7D]">GitHub</p>
                    <p className="text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6] truncate">
                      github.com/ayanbagwan2434
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8C7E70] group-hover:text-[#B4532A] dark:group-hover:text-[#D97B48] transition-colors shrink-0" />
              </a>

              {/* Email */}
              {hasEmail ? (
                <a
                  href={`mailto:${portfolioConfig.social.email}`}
                  className="group flex items-center justify-between p-4 rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] hover:border-[#CBBBA4] dark:hover:border-[#493D31] transition-all duration-200 shadow-[0_6px_20px_-14px_rgba(31,26,21,0.1)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#241E18] flex items-center justify-center text-[#1F1A15] dark:text-[#F5EFE6] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C7E70] dark:text-[#988B7D]">Email</p>
                      <p className="text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6] truncate">
                        {portfolioConfig.social.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C7E70] group-hover:text-[#B4532A] dark:group-hover:text-[#D97B48] transition-colors shrink-0" />
                </a>
              ) : (
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9]/70 dark:bg-[#1B1712]/70">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] flex items-center justify-center text-[#8C7E70] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C7E70]">Email Address</p>
                      <p className="text-sm text-[#6A5E52] dark:text-[#A89B8C] truncate">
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
                  className="group flex items-center justify-between p-4 rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] hover:border-[#CBBBA4] dark:hover:border-[#493D31] transition-all duration-200 shadow-[0_6px_20px_-14px_rgba(31,26,21,0.1)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#241E18] flex items-center justify-center text-[#1F1A15] dark:text-[#F5EFE6] shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C7E70] dark:text-[#988B7D]">LinkedIn</p>
                      <p className="text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6] truncate">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C7E70] group-hover:text-[#B4532A] dark:group-hover:text-[#D97B48] transition-colors shrink-0" />
                </a>
              ) : (
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9]/70 dark:bg-[#1B1712]/70">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] flex items-center justify-center text-[#8C7E70] shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C7E70]">LinkedIn Profile</p>
                      <p className="text-sm text-[#6A5E52] dark:text-[#A89B8C] truncate">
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
              className="rounded-3xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] p-6 sm:p-8 lg:p-9 space-y-5 shadow-[0_16px_38px_-22px_rgba(31,26,21,0.14)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#2F2720] dark:text-[#E5DCD0]"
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
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#14110E] text-sm text-[#1F1A15] dark:text-[#F5EFE6] placeholder:text-[#9D8E7F] dark:placeholder:text-[#726558] focus:outline-none focus:border-[#B4532A] dark:focus:border-[#D97B48] focus:ring-2 focus:ring-[#B4532A]/15"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#2F2720] dark:text-[#E5DCD0]"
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
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#14110E] text-sm text-[#1F1A15] dark:text-[#F5EFE6] placeholder:text-[#9D8E7F] dark:placeholder:text-[#726558] focus:outline-none focus:border-[#B4532A] dark:focus:border-[#D97B48] focus:ring-2 focus:ring-[#B4532A]/15"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400"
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
                  className="block text-sm font-medium text-[#2F2720] dark:text-[#E5DCD0]"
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
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#14110E] text-sm text-[#1F1A15] dark:text-[#F5EFE6] placeholder:text-[#9D8E7F] dark:placeholder:text-[#726558] focus:outline-none focus:border-[#B4532A] dark:focus:border-[#D97B48] focus:ring-2 focus:ring-[#B4532A]/15"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#2F2720] dark:text-[#E5DCD0]"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#14110E] text-sm text-[#1F1A15] dark:text-[#F5EFE6] placeholder:text-[#9D8E7F] dark:placeholder:text-[#726558] focus:outline-none focus:border-[#B4532A] dark:focus:border-[#D97B48] focus:ring-2 focus:ring-[#B4532A]/15 resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-700 dark:text-red-400"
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] disabled:opacity-60 text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_18px_-6px_rgba(31,26,21,0.28)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                {!hasEndpoint && (
                  <p className="text-xs text-[#8C7E70] dark:text-[#988B7D]">
                    Form validates locally until an email endpoint is configured.
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback States */}
              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  data-testid="contact-unconfigured-notice"
                  className="rounded-2xl border border-[#D8B9A6] dark:border-[#5D3826] bg-[#FBF1E9] dark:bg-[#271C16] p-4 space-y-3 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#B4532A] dark:text-[#D97B48] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
                        Message validated — email backend not configured yet
                      </p>
                      <p className="text-[#5C5044] dark:text-[#C5B8A8] text-xs leading-relaxed">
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-[#D8CBB8] dark:border-[#493D31] bg-[#FFFDF9] dark:bg-[#1B1712] text-xs font-medium text-[#1F1A15] dark:text-[#F5EFE6] hover:bg-[#F4EDE2] dark:hover:bg-[#241E18] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#4B6352] dark:text-[#7FA88A]" />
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
                        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-[#1F1A15] dark:bg-[#F5EFE6] text-[#FBF7F0] dark:text-[#14110E] text-xs font-medium hover:bg-[#B4532A] dark:hover:bg-[#D97B48] transition-colors"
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
                  className="rounded-2xl border border-[#4B6352]/40 bg-[#EDF3EE] dark:bg-[#19261D] p-4 flex items-center gap-2.5 text-sm text-[#2F4536] dark:text-[#B4D3BC]"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Your message has been delivered successfully.</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-500/40 bg-red-50/80 dark:bg-red-950/25 p-4 flex items-center gap-2.5 text-sm text-red-900 dark:text-red-200"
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
