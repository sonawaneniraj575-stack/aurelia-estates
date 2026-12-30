import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (selector: string) => void;
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Residences', href: '#residences' },
  { label: 'Materiality', href: '#materiality' },
  { label: 'Inquire', href: '#inquire' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [onDarkSection, setOnDarkSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.72);

      const darkEl = document.getElementById('materiality');
      if (darkEl) {
        const rect = darkEl.getBoundingClientRect();
        setOnDarkSection(rect.top <= 72 && rect.bottom >= 72);
      } else {
        setOnDarkSection(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightText = !scrolled || onDarkSection || mobileOpen;

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen
            ? 'bg-transparent border-b border-transparent'
            : scrolled
              ? onDarkSection
                ? 'bg-[#1A1816]/90 backdrop-blur-md border-b border-[#342F2A]'
                : 'bg-[#F4F1EA]/92 backdrop-blur-md border-b border-[#D8D2C5]'
              : 'bg-transparent border-b border-[#F4F1EA]/15'
        }`}
      >
        <div className="w-full px-6 md:px-12 lg:px-16 h-[76px] flex items-center justify-between">
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className={`font-display text-xl md:text-2xl font-light tracking-[0.16em] uppercase transition-colors duration-300 ${
              isLightText ? 'text-[#F4F1EA]' : 'text-[#231F1E]'
            }`}
          >
            Aurelia<span className="text-[#B5945B] ml-1.5 italic font-normal">Estates</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-12" aria-label="Primary Navigation">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`micro-label text-[11px] transition-colors duration-300 relative group py-1 ${
                  isLightText
                    ? 'text-[#F4F1EA]/85 hover:text-[#B5945B]'
                    : 'text-[#231F1E]/80 hover:text-[#B5945B]'
                }`}
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[1px] w-full bg-[#B5945B] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-6">
            <a
              href="#inquire"
              onClick={(e) => handleLinkClick(e, '#inquire')}
              className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 border micro-label text-[10px] tracking-[0.18em] transition-colors duration-300 ${
                isLightText
                  ? 'border-[#F4F1EA]/35 text-[#F4F1EA] hover:border-[#B5945B] hover:bg-[#B5945B] hover:text-[#1A1816]'
                  : 'border-[#231F1E]/30 text-[#231F1E] hover:border-[#B5945B] hover:bg-[#1A1816] hover:text-[#F4F1EA]'
              }`}
            >
              Private Viewing
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden p-2 transition-colors ${
                isLightText ? 'text-[#F4F1EA]' : 'text-[#231F1E]'
              }`}
            >
              {mobileOpen ? <X size={20} strokeWidth={1.3} /> : <Menu size={20} strokeWidth={1.3} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#1A1816] text-[#F4F1EA] flex flex-col justify-between px-8 pt-32 pb-12 lg:hidden"
          >
            <nav className="flex flex-col border-t border-[#342F2A]" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 border-b border-[#342F2A] flex items-baseline justify-between group"
                >
                  <span className="font-display text-4xl font-light italic tracking-tight group-hover:text-[#B5945B] transition-colors">
                    {link.label}
                  </span>
                  <span className="micro-label text-[#B5945B]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-2 micro-label text-[#B9B1A5] text-[10px]">
              <p className="text-[#B5945B]">Private Desk · Geneva &amp; Cyclades</p>
              <p>advisory@aurelia-estates.com</p>
              <p>36.4182° N · 25.4326° E</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
