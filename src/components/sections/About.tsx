'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Sparkles, Code2, Zap, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<'stack' | 'education' | 'methods'>('stack');

  const stats = [
    { value: projects.length, label: t('about.stat.projects') },
    { value: skills.length, label: t('about.stat.skills') },
    { value: 2, label: t('about.stat.programs') },
    { value: 3, label: t('about.stat.languages') },
  ];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const topRule = sectionRef.current?.querySelector('.about-top-rule');
      if (topRule) {
        gsap.fromTo(
          topRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 84%', once: true },
          }
        );
      }

      const headingLines = sectionRef.current?.querySelectorAll('.about-heading-line');
      if (headingLines) {
        gsap.fromTo(
          headingLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power4.out',
            scrollTrigger: { trigger: headingLines[0], start: 'top 85%', once: true },
          }
        );
      }

      const items = sectionRef.current?.querySelectorAll('.about-reveal');
      if (items) {
        items.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }
          );
        });
      }

      // Animated real factual counters
      const statEls = sectionRef.current?.querySelectorAll<HTMLElement>('.about-stat-num');
      statEls?.forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val)).padStart(2, '0');
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const pillars = [
    {
      index: '01',
      icon: <Layers size={16} className="text-[var(--color-accent)]" />,
      title: t('about.pillar1.title'),
      desc: t('about.pillar1.desc'),
    },
    {
      index: '02',
      icon: <Sparkles size={16} className="text-[var(--color-accent)]" />,
      title: t('about.pillar2.title'),
      desc: t('about.pillar2.desc'),
    },
    {
      index: '03',
      icon: <Code2 size={16} className="text-[var(--color-accent)]" />,
      title: t('about.pillar3.title'),
      desc: t('about.pillar3.desc'),
    },
    {
      index: '04',
      icon: <Zap size={16} className="text-[var(--color-accent)]" />,
      title: t('about.pillar4.title'),
      desc: t('about.pillar4.desc'),
    },
  ];

  const workflowSteps = [
    { step: t('about.workflow.step1'), desc: t('about.workflow.desc1') },
    { step: t('about.workflow.step2'), desc: t('about.workflow.desc2') },
    { step: t('about.workflow.step3'), desc: t('about.workflow.desc3') },
    { step: t('about.workflow.step4'), desc: t('about.workflow.desc4') },
  ];

  const tabs: { id: 'stack' | 'education' | 'methods'; label: string }[] = [
    { id: 'stack', label: t('about.tab.stack') },
    { id: 'education', label: t('about.tab.education') },
    { id: 'methods', label: t('about.tab.methods') },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding relative bg-[var(--color-bg-secondary)]"
    >
      <div className="cinema-container relative z-10">
        {/* Section Header */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="accent-dot" />
            <p className="text-label">{t('about.label')}</p>
          </div>
          <div
            className="about-top-rule section-divider"
            style={{ transformOrigin: 'left center' }}
          />
        </div>

        {/* Asymmetric Manifesto Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 md:mb-24">
          <div className="lg:col-span-6">
            <h2 className="heading-display heading-lg">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="about-heading-line block text-[var(--color-text-primary)]">
                  {t('about.heading.line1')}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="about-heading-line block text-silver">
                  {t('about.heading.line2')}
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 lg:pt-2 max-w-[58ch]">
            <p className="about-reveal text-[1.05rem] md:text-[1.2rem] leading-[1.65] text-[var(--color-text-primary)]">
              {t('about.description')}
            </p>
            <p className="about-reveal text-body text-[0.95rem] md:text-[1rem]">
              {t('about.p1')}
            </p>
            <p className="about-reveal text-body text-[0.95rem] md:text-[1rem]">
              {t('about.p2')}
            </p>
          </div>
        </div>

        {/* Factual Exhibition Metrics Strip */}
        <div className="about-reveal grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--color-border)] mb-20 md:mb-28">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-8 md:py-10 px-4 md:px-6 ${
                i < stats.length - 1 ? 'border-r border-[var(--color-border)]' : ''
              } ${i < 2 ? 'border-b lg:border-b-0 border-[var(--color-border)]' : ''} ${
                i === 1 ? 'border-r-0 lg:border-r' : ''
              }`}
            >
              <div
                className="about-stat-num font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-[-0.04em] tabular-nums text-[var(--color-text-primary)] mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
                data-target={stat.value}
              >
                {String(stat.value).padStart(2, '0')}
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Dossier Panel */}
        <div className="about-reveal border border-[var(--color-border)] bg-[var(--color-bg-primary)]/70 mb-20 md:mb-28">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-[var(--color-border)]">
            <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-secondary)]">
              {t('about.dossier.title')} {'//'} wves.sys
            </span>

            <div className="flex items-center gap-6" role="tablist">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`font-mono text-[10px] tracking-[0.18em] uppercase pb-1 transition-colors cursor-pointer border-b ${
                      active
                        ? 'text-[var(--color-text-primary)] border-[var(--color-accent)]'
                        : 'text-[var(--color-text-muted)] border-transparent hover:text-[var(--color-text-secondary)]'
                    }`}
                    data-cursor="interactive"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 md:p-10">
            {activeTab === 'stack' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.2em] block">
                    01 / Frontend Core
                  </span>
                  <div className="text-[var(--color-text-primary)] font-medium text-base">
                    React, Next.js, TypeScript
                  </div>
                  <p className="text-body text-sm">
                    Modern component hierarchies, SSR/SSG rendering, Tailwind CSS, Lenis, GSAP motion.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.2em] block">
                    02 / Backend & APIs
                  </span>
                  <div className="text-[var(--color-text-primary)] font-medium text-base">
                    Node.js, Express, MongoDB
                  </div>
                  <p className="text-body text-sm">
                    Structured collections, REST endpoints, secure data modeling, token authentication.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.2em] block">
                    03 / Tooling & Testing
                  </span>
                  <div className="text-[var(--color-text-primary)] font-medium text-base">
                    Postman, Git, Vercel
                  </div>
                  <p className="text-body text-sm">
                    Rigorous API contract testing in Postman, continuous automated deployments.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="border-l border-[var(--color-accent)] pl-5 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[var(--color-text-primary)] font-medium text-base">
                      Mars IT School
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-text-secondary)] inline-flex items-center gap-1.5">
                      <CheckCircle2 size={11} /> {t('about.status.graduated')}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                    Frontend Development Course
                  </div>
                  <p className="text-body text-sm">
                    Comprehensive study of HTML5, CSS3, modern JavaScript ES6+, responsive layout engineering, and DOM mechanics.
                  </p>
                </div>
                <div className="border-l border-white/25 pl-5 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[var(--color-text-primary)] font-medium text-base">
                      Mars IT School
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--color-text-secondary)] inline-flex items-center gap-1.5">
                      <CheckCircle2 size={11} /> {t('about.status.graduated')}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                    Frontend Pro Course
                  </div>
                  <p className="text-body text-sm">
                    Advanced React patterns, state managers, complex application architecture, REST API integrations, and production optimizations.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'methods' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] block">
                    01 // Zero Lag
                  </span>
                  <p className="text-body text-sm">
                    All animations run via hardware-accelerated transforms with requestAnimationFrame sync.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] block">
                    02 // Type Safety
                  </span>
                  <p className="text-body text-sm">
                    Strict TypeScript across components and data layers to eradicate runtime crashes.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)] block">
                    03 // Mobile Native
                  </span>
                  <p className="text-body text-sm">
                    Touch-first gestures, responsive clamped typography, and graceful degradation.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4 Engineering Pillars — Swiss 1px Hairline Grid */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-center gap-3 mb-8">
            <span className="accent-dot" />
            <h3 className="text-label">{t('about.philosophy.title')}</h3>
          </div>

          <div className="about-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--color-border)]">
            {pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="group p-7 md:p-8 border-r border-b border-[var(--color-border)] bg-transparent hover:bg-white/[0.025] transition-colors duration-500 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--color-text-muted)]">
                    {pillar.index}
                  </span>
                  <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                    {pillar.icon}
                  </span>
                </div>
                <div>
                  <h4
                    className="text-[var(--color-text-primary)] font-medium text-base tracking-[-0.01em] mb-2.5"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {pillar.title}
                  </h4>
                  <p className="text-body text-[0.86rem] leading-[1.65]">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Workflow Stages — Clean Editorial Index */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="accent-dot" />
            <h3 className="text-label">{t('about.workflow.title')}</h3>
          </div>

          <div className="about-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[var(--color-border)] pt-8">
            {workflowSteps.map((item) => (
              <div key={item.step} className="space-y-3">
                <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-text-primary)] block">
                  {item.step}
                </span>
                <p className="text-body text-[0.88rem] leading-[1.65]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
