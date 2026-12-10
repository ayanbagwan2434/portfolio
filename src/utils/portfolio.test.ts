import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioConfig } from '../config/portfolio';
import {
  buildMailtoHref,
  filterProjects,
  getSectionFromPathname,
  isKnownRoute,
  isValidPdfResponse,
  validateContactForm,
} from './portfolio';

test('filterProjects returns all 7 projects for "all"', () => {
  const result = filterProjects(portfolioConfig.projects, 'all');
  assert.equal(result.length, 7);
});

test('filterProjects returns ScholarFlow AI, PharmaReturn, and Subscription Expense Tracker for "featured"', () => {
  const result = filterProjects(portfolioConfig.projects, 'featured');
  assert.equal(result.length, 3);
  assert.deepEqual(
    result.map((p) => p.title),
    ['ScholarFlow AI', 'PharmaReturn', 'Subscription Expense Tracker']
  );
});

test('validateContactForm rejects empty and malformed inputs', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid contact payload', () => {
  const result = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    subject: 'Internship Opportunity',
    message: 'Hi Ayan, we would love to discuss an engineering internship with you.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('isValidPdfResponse rejects SPA HTML fallback and accepts application/pdf', () => {
  assert.equal(isValidPdfResponse(200, 'text/html; charset=utf-8'), false);
  assert.equal(isValidPdfResponse(404, 'application/pdf'), false);
  assert.equal(isValidPdfResponse(200, 'application/pdf'), true);
});

test('isKnownRoute identifies root and section paths vs unknown paths for 404 handling', () => {
  assert.equal(isKnownRoute('/'), true);
  assert.equal(isKnownRoute('/index.html'), true);
  assert.equal(isKnownRoute('/projects'), true);
  assert.equal(isKnownRoute('/contact/'), true);
  assert.equal(isKnownRoute('/projects/unknown'), false);
});

test('getSectionFromPathname extracts section ID for section paths', () => {
  assert.equal(getSectionFromPathname('/projects'), 'projects');
  assert.equal(getSectionFromPathname('/about/'), 'about');
  assert.equal(getSectionFromPathname('/'), null);
});

test('buildMailtoHref formats subject and body cleanly', () => {
  const href = buildMailtoHref('ayan@example.com', {
    name: 'Alex',
    email: 'alex@example.com',
    subject: 'Project Collab',
    message: 'Would love to collaborate on PharmaReturn.',
  });
  assert.ok(href.startsWith('mailto:ayan@example.com?subject=Project%20Collab'));
});
