'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import MagneticButton from '@/components/ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = sectionRef.current?.querySelectorAll('.contact-line');
      if (words) {
        gsap.fromTo(
          words,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true },
          }
        );
      }

      const rows = sectionRef.current?.querySelectorAll('.contact-row');
      if (rows) {
        gsap.fromTo(
          rows,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: rows[0], start: 'top 88%', once: true },
          }
        );
      }

      const glow = sectionRef.current?.querySelector('.contact-glow');
      if (glow) {
        gsap.fromTo(
          glow,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, opts?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.5 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPhone = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('+998 99 838-80-08');
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      window.location.href = 'tel:+998998388008';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden min-h-[92svh] flex flex-col justify-between py-28 md:py-36 bg-[var(--color-bg-primary)]"
    >
      {/* Subtle studio floor spotlight */}
      <div
        className="contact-glow pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 50% 100%, rgba(207,213,222,0.08) 0%, transparent 68%)',
        }}
        aria-hidden="true"
      />

      <div className="cinema-container relative z-10 flex-1 flex flex-col justify-between gap-20">
        {/* Heading Block */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="accent-dot" />
            <p className="text-label">{t('contact.label')}</p>
          </div>
          <div className="section-divider mb-12 md:mb-16" />

          <h2 className="heading-display text-[clamp(2.5rem,7.2vw,6.8rem)] leading-[0.92] tracking-[-0.04em] mb-8 md:mb-10 max-w-5xl">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="contact-line block text-[var(--color-text-primary)]">
                {t('contact.heading.line1')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="contact-line block gradient-text-accent">
                {t('contact.heading.line2')}
              </span>
            </span>
          </h2>

          <p className="text-body text-[1rem] md:text-[1.15rem] max-w-[46ch] text-[#a7aab2]">
            {t('contact.description')}
          </p>
        </div>

        {/* Architectural Full-Width Contact Rows */}
        <div>
          <div className="border-t border-[var(--color-border)]">
            {/* GitHub */}
            <a
              href="https://github.com/wves-cpu"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row group flex items-center justify-between gap-6 py-7 md:py-9 border-b border-[var(--color-border)] hover:border-white/30 transition-colors duration-400"
              data-cursor="interactive"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10 min-w-0">
                <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] w-24 shrink-0">
                  {t('contact.github')}
                </span>
                <span
                  className="text-xl sm:text-2xl md:text-4xl font-medium tracking-[-0.025em] text-[var(--color-text-primary)] group-hover:translate-x-2 transition-transform duration-500 truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  github.com/wves-cpu
                </span>
              </div>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
              />
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/wvees"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row group flex items-center justify-between gap-6 py-7 md:py-9 border-b border-[var(--color-border)] hover:border-white/30 transition-colors duration-400"
              data-cursor="interactive"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10 min-w-0">
                <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] w-24 shrink-0">
                  {t('contact.telegram')}
                </span>
                <span
                  className="text-xl sm:text-2xl md:text-4xl font-medium tracking-[-0.025em] text-[var(--color-text-primary)] group-hover:translate-x-2 transition-transform duration-500 truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  @wvees
                </span>
              </div>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
              />
            </a>

            {/* Phone (tel link + quick copy button) */}
            <div className="contact-row group flex items-center justify-between gap-6 py-7 md:py-9 border-b border-[var(--color-border)] hover:border-white/30 transition-colors duration-400">
              <a
                href="tel:+998998388008"
                className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10 min-w-0 flex-1"
                data-cursor="interactive"
              >
                <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] w-24 shrink-0">
                  {t('contact.phone')}
                </span>
                <span
                  className="text-xl sm:text-2xl md:text-4xl font-medium tracking-[-0.025em] text-[var(--color-text-primary)] group-hover:translate-x-2 transition-transform duration-500 tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  (99) 838-80-08
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="shrink-0 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer py-2 px-3 border border-white/10 hover:border-white/30"
                aria-label="Copy phone number"
                data-cursor="interactive"
              >
                {copiedPhone ? (
                  <>
                    <Check size={13} className="text-[var(--color-text-primary)]" />
                    <span className="text-[var(--color-text-primary)]">{t('contact.copied')}</span>
                  </>
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          </div>

          {/* Back to Top */}
          <div className="mt-14 md:mt-20 flex justify-center sm:justify-end">
            <MagneticButton onClick={scrollToTop} ariaLabel={t('contact.backToTop')}>
              <ArrowUp size={14} className="shrink-0" />
              {t('contact.backToTop')}
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
