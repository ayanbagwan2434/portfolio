import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DFD2C0] dark:border-[#342B22] bg-[#FFFDF9]/92 dark:bg-[#1B1712]/92 backdrop-blur-md text-[#1F1A15] dark:text-[#F5EFE6] shadow-[0_8px_24px_-6px_rgba(31,26,21,0.22)] hover:border-[#B4532A] dark:hover:border-[#D97B48] hover:text-[#B4532A] dark:hover:text-[#D97B48] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
