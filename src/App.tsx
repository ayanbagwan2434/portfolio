/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutAndEducation } from './components/AboutAndEducation';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioConfig } from './config/portfolio';
import { getSectionFromPathname, isKnownRoute, isValidPdfResponse } from './utils/portfolio';

type ThemeMode = 'dark' | 'light';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [resumeAvailable, setResumeAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const sectionId = getSectionFromPathname(pathname);
    if (!sectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    const checkResumePdf = async () => {
      try {
        const response = await fetch(portfolioConfig.resume.pdfPath, { method: 'HEAD' });
        if (!active) return;
        setResumeAvailable(isValidPdfResponse(response.status, response.headers.get('content-type')));
      } catch {
        if (!active) return;
        setResumeAvailable(false);
      }
    };
    checkResumePdf();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isFound = isKnownRoute(pathname);

  return (
    <MotionConfig reducedMotion="user">
      {!isFound ? (
        <NotFoundPage onReturnHome={handleReturnHome} />
      ) : (
        <div className="relative min-h-screen flex flex-col bg-[#FBF7F0] text-[#1F1A15] dark:bg-[#14110E] dark:text-[#F5EFE6]">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 paper-grain opacity-[0.03] dark:opacity-[0.04]"
          />
          <Navbar
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onNavigateSection={handleNavigateSection}
          />

          <main className="relative z-10 flex-1">
            <HeroSection
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onNavigateSection={handleNavigateSection}
              resumeAvailable={resumeAvailable}
            />
            <AboutAndEducation />
            <SkillsSection />
            <ProjectsSection />
            <ResumeSection resumeAvailable={resumeAvailable} />
            <ContactSection />
          </main>

          <Footer theme={theme} onToggleTheme={handleToggleTheme} />
          <BackToTop />
        </div>
      )}
    </MotionConfig>
  );
}
