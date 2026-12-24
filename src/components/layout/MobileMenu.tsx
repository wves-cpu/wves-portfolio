'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '@/hooks/useLanguage';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const NAV_ITEMS = [
  { index: '01', key: 'nav.work', href: '#work' },
  { index: '02', key: 'nav.about', href: '#about' },
  { index: '03', key: 'nav.expertise', href: '#expertise' },
  { index: '04', key: 'nav.contact', href: '#contact' },
];

export default function MobileMenu({ isOpen, onClose, onNavigate }: MobileMenuProps) {
  const { t } = useLanguage();
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.set(menu, { display: 'flex' });
      gsap.fromTo(
        menu,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'expo.inOut' }
      );

      const links = linksRef.current?.querySelectorAll('.mobile-nav-link');
      if (links) {
        gsap.fromTo(
          links,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      }
    } else {
      document.body.style.overflow = '';
      gsap.to(menu, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.45,
        ease: 'expo.inOut',
        onComplete: () => {
          gsap.set(menu, { display: 'none' });
        },
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={menuRef}
      className="mobile-menu md:hidden px-6"
      style={{ display: 'none', clipPath: 'inset(0% 0% 100% 0%)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div ref={linksRef} className="w-full max-w-sm flex flex-col">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onNavigate(item.href)}
            className="mobile-nav-link group flex items-baseline justify-between py-5 border-b border-white/10 text-left opacity-0 cursor-pointer"
          >
            <span
              className="heading-display text-3xl sm:text-4xl text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors"
            >
              {t(item.key)}
            </span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-text-muted)]">
              {item.index}
            </span>
          </button>
        ))}
      </div>

      <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
        <span>wves.</span>
        <span>TASHKENT // UTC+5</span>
      </div>
    </div>
  );
}
