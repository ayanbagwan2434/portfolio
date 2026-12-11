import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Navbar({ theme, onToggleTheme, onNavigateSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.getElementById(NAV_LINKS[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#B4532A] dark:bg-[#D97B48] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FBF7F0]/90 dark:bg-[#14110E]/90 backdrop-blur-md border-[#E7DDD0] dark:border-[#2E2720] shadow-[0_4px_20px_-8px_rgba(31,26,21,0.08)]'
            : 'bg-[#FBF7F0]/75 dark:bg-[#14110E]/75 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Brand Seal & Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="group inline-flex items-center gap-3 text-[#1F1A15] dark:text-[#F5EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4532A] rounded-full"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1F1A15] dark:bg-[#F5EFE6] text-[#FBF7F0] dark:text-[#14110E] font-display text-xs font-semibold tracking-tight transition-transform duration-200 group-hover:scale-105">
              {portfolioConfig.personal.initials}
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              {portfolioConfig.personal.name}
            </span>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4532A] rounded-sm ${
                    isActive
                      ? 'text-[#1F1A15] dark:text-[#F5EFE6]'
                      : 'text-[#6A5E52] dark:text-[#A89B8C] hover:text-[#1F1A15] dark:hover:text-[#F5EFE6]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-1 h-1 rounded-full bg-[#B4532A] dark:bg-[#D97B48]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Action & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
            >
              Let&apos;s Connect
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E7DDD0] dark:border-[#2E2720] text-[#4B4137] dark:text-[#E5DCD0] hover:bg-[#F4EDE2] dark:hover:bg-[#1E1914] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="md:hidden border-t border-[#E7DDD0] dark:border-[#2E2720] bg-[#FBF7F0] dark:bg-[#14110E] px-4 py-4 space-y-2"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#EFE6D8] dark:bg-[#241E18] text-[#1F1A15] dark:text-[#F5EFE6]'
                      : 'text-[#6A5E52] dark:text-[#A89B8C] hover:bg-[#F4EDE2] dark:hover:bg-[#1E1914]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E7DDD0] dark:border-[#2E2720] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full border border-[#E7DDD0] dark:border-[#2E2720] text-sm font-medium text-[#4B4137] dark:text-[#E5DCD0] hover:bg-[#F4EDE2] dark:hover:bg-[#1E1914] transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#D97B48]" />
                    <span>Cream Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#B4532A]" />
                    <span>Espresso Mode</span>
                  </>
                )}
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-colors whitespace-nowrap"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
