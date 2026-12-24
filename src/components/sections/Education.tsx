'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current?.querySelectorAll('.edu-heading-line');
      if (headingLines) {
        gsap.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        );
      }

      const line = sectionRef.current?.querySelector('.edu-scrub-line');
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.7,
            },
          }
        );
      }

      const items = sectionRef.current?.querySelectorAll('.edu-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: items[0], start: 'top 86%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="section-padding relative bg-[var(--color-bg-secondary)]"
    >
      <div className="cinema-container">
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="accent-dot" />
            <p className="text-label">{t('education.label')}</p>
          </div>
          <div className="section-divider mb-10 md:mb-14" />
          <h2 className="heading-display heading-lg">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="edu-heading-line block text-[var(--color-text-primary)]">
                {t('education.heading.line1')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="edu-heading-line block text-[var(--color-text-primary)]">
                {t('education.heading.line2')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="edu-heading-line block gradient-text-accent">
                {t('education.heading.line3')}
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Scroll-scrubbed editorial timeline */}
          <div className="lg:col-span-6 relative pl-8 md:pl-10">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
            <div
              className="edu-scrub-line absolute left-0 top-2 bottom-2 w-px bg-[var(--color-accent)] origin-top"
              aria-hidden="true"
            />

            <div className="edu-item mb-12">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] block mb-3">
                Institution
              </span>
              <h3
                className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t('education.school')}
              </h3>
            </div>

            <div className="space-y-8">
              <div className="edu-item relative border-b border-[var(--color-border)] pb-6">
                <span className="absolute -left-[calc(2rem+2.5px)] md:-left-[calc(2.5rem+2.5px)] top-2 w-[6px] h-[6px] rounded-full bg-[var(--color-accent)]" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-text-muted)] block mb-1.5">
                  01
                </span>
                <p className="text-lg md:text-xl text-[var(--color-text-primary)] font-medium">
                  {t('education.program1')}
                </p>
              </div>

              <div className="edu-item relative border-b border-[var(--color-border)] pb-6">
                <span className="absolute -left-[calc(2rem+2.5px)] md:-left-[calc(2.5rem+2.5px)] top-2 w-[6px] h-[6px] rounded-full bg-[var(--color-text-primary)]" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--color-text-muted)] block mb-1.5">
                  02
                </span>
                <p className="text-lg md:text-xl text-[var(--color-text-primary)] font-medium">
                  {t('education.program2')}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial context */}
          <div className="lg:col-span-6 lg:pt-8">
            <p className="edu-item text-body text-[1rem] md:text-[1.15rem] leading-[1.75] max-w-[50ch] text-[#b4b7be]">
              {t('education.description')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
