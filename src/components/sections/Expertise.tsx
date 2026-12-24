'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { skills } from '@/data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function Expertise() {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current?.querySelectorAll('.expertise-heading-line');
      if (headingLines) {
        gsap.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        );
      }

      const dividers = sectionRef.current?.querySelectorAll('.skill-divider');
      dividers?.forEach((d) => {
        gsap.fromTo(
          d,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: d, start: 'top 92%', once: true },
          }
        );
      });

      const items = sectionRef.current?.querySelectorAll('.skill-row');
      if (items) {
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: items[0], start: 'top 88%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="section-padding relative bg-[var(--color-bg-primary)]"
    >
      <div className="cinema-container">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="accent-dot" />
            <p className="text-label">{t('expertise.label')}</p>
          </div>
          <div className="section-divider mb-10 md:mb-14" />
          <h2 className="heading-display heading-lg max-w-4xl">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="expertise-heading-line block text-[var(--color-text-primary)]">
                {t('expertise.heading.line1')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="expertise-heading-line block text-silver">
                {t('expertise.heading.line2')}
              </span>
            </span>
          </h2>
        </div>

        {/* Monumental Typographic Skill Index */}
        <div>
          {skills.map((skill, index) => {
            const isHovered = hoveredSkill === skill.name;
            const isDimmed = hoveredSkill !== null && !isHovered;
            return (
              <div key={skill.name}>
                <div
                  className="skill-divider h-px bg-[var(--color-border)]"
                  style={{ transformOrigin: 'left center' }}
                />
                <div
                  className="skill-row relative py-7 md:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-default transition-colors duration-500"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex items-baseline gap-6 md:gap-12">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--color-text-muted)] tabular-nums w-6">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`text-[clamp(1.9rem,4.8vw,4.4rem)] font-medium leading-none tracking-[-0.03em] transition-all duration-500 ${
                        isHovered
                          ? 'text-[var(--color-text-primary)] translate-x-3'
                          : isDimmed
                          ? 'text-[var(--color-text-muted)] opacity-45'
                          : 'text-[var(--color-text-primary)]'
                      }`}
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {skill.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 pl-12 sm:pl-0">
                    <span
                      className={`hidden md:block h-px bg-[var(--color-accent)] transition-all duration-500 ${
                        isHovered ? 'w-12 opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                    <span
                      className={`font-mono text-[10.5px] tracking-[0.2em] uppercase transition-colors duration-400 ${
                        isHovered
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {skill.category[language]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          <div
            className="skill-divider h-px bg-[var(--color-border)]"
            style={{ transformOrigin: 'left center' }}
          />
        </div>
      </div>
    </section>
  );
}
