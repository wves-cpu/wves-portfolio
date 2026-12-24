'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import MobileMenu from '@/components/layout/MobileMenu';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { index: '01', key: 'nav.work', href: '#work' },
  { index: '02', key: 'nav.about', href: '#about' },
  { index: '03', key: 'nav.expertise', href: '#expertise' },
  { index: '04', key: 'nav.contact', href: '#contact' },
];

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolledActive, setScrolledActive] = useState('');
  const activeSection = pathname !== '/' ? 'work' : scrolledActive;
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = ['hero', 'about', 'expertise', 'contact'];
    const triggers: ScrollTrigger[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setScrolledActive(id === 'hero' ? 'work' : id),
          onEnterBack: () => setScrolledActive(id === 'hero' ? 'work' : id),
        })
      );
    });

    return () => triggers.forEach((tr) => tr.kill());
  }, [pathname]);

  useEffect(() => {
    if (!navRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', delay: 0.25 }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const targetHref = href === '#work' ? '#hero' : href;
    if (pathname !== '/') {
      router.push(href === '#work' ? '/' : `/${href}`);
      return;
    }

    const el = document.querySelector(targetHref);
    if (el) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element | number, opts?: object) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetHref === '#hero' ? 0 : el, { offset: targetHref === '#hero' ? 0 : -64, duration: 1.35 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, opts?: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(0, { duration: 1.3 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[998] transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0C0E]/86 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          className="cinema-container h-16 md:h-[76px] flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Left: Minimal Brand Mark */}
          <Link
            href="/"
            onClick={handleBrandClick}
            className="text-lg md:text-xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] hover:text-white transition-colors flex items-center gap-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
            aria-label="wves. home"
            data-cursor="interactive"
          >
            <span>wves</span>
            <span className="text-[var(--color-accent)]">.</span>
          </Link>

          {/* Center / Right: Desktop Navigation */}
          <div className="hidden md:flex items-center gap-9 lg:gap-12">
            <div className="flex items-center gap-7 lg:gap-9">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    data-active={isActive}
                    data-cursor="interactive"
                    className={`nav-underline font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer inline-flex items-center gap-2 ${
                      isActive
                        ? 'text-[var(--color-text-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    <span className="text-[9px] text-[var(--color-text-muted)] hidden lg:inline">
                      {item.index}
                    </span>
                    <span>{t(item.key)}</span>
                  </button>
                );
              })}
            </div>

            <div className="h-3.5 w-px bg-white/12" aria-hidden="true" />
            <LanguageSwitcher />
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-4">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`relative w-9 h-9 flex flex-col justify-center gap-[6px] cursor-pointer ${
                isMobileMenuOpen ? 'items-center' : 'items-end'
              }`}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`block h-px bg-[var(--color-text-primary)] transition-all duration-300 ${
                  isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[3.5px]' : 'w-6'
                }`}
              />
              <span
                className={`block h-px bg-[var(--color-text-primary)] transition-all duration-300 ${
                  isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[3.5px]' : 'w-4'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
