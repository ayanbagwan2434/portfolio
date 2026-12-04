import type { ProjectFilterKey, ProjectItem } from '../config/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProjects(
  projects: readonly ProjectItem[],
  filter: ProjectFilterKey
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  if (filter === 'featured') {
    return projects.filter((project) => Boolean(project.featured));
  }
  if (filter === 'ai-wellness') {
    return projects.filter(
      (project) => project.category === 'ai-wellness' || project.category === 'systems'
    );
  }
  return projects.filter((project) => project.category === filter);
}

export function isValidPdfResponse(status: number, contentType: string | null): boolean {
  if (status < 200 || status >= 300) {
    return false;
  }
  if (!contentType) {
    return false;
  }
  const normalized = contentType.toLowerCase();
  return normalized.includes('application/pdf');
}

const KNOWN_SECTION_PATHS = new Set([
  '/home',
  '/about',
  '/education',
  '/skills',
  '/projects',
  '/resume',
  '/contact',
]);

export function isKnownRoute(pathname: string): boolean {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return (
    normalized === '/' ||
    normalized === '/index.html' ||
    KNOWN_SECTION_PATHS.has(normalized)
  );
}

export function getSectionFromPathname(pathname: string): string | null {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (KNOWN_SECTION_PATHS.has(normalized)) {
    return normalized.slice(1);
  }
  return null;
}

export function buildMailtoHref(email: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Ayan,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
  );
  return `mailto:${email.trim()}?subject=${subject}&body=${body}`;
}
