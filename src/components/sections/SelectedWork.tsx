'use client';

import { useEffect, useRef, useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { projects } from '@/data/projects';
import ProjectLivePreview from '@/components/projects/ProjectLivePreview';
import ProjectMockup from '@/components/visuals/ProjectMockup';
import TilTopPlate from '@/components/visuals/TilTopPlate';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [previewProject, setPreviewProject] = useState<string | null>(null);
  const [activeAccent, setActiveAccent] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section header mask reveal
      const headerLines = sectionRef.current?.querySelectorAll('.work-heading-line');
      if (headerLines && headerLines.length > 0) {
        gsap.fromTo(
          headerLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // Divider rule
      const topRule = sectionRef.current?.querySelector('.work-top-rule');
      if (topRule) {
        gsap.fromTo(
          topRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      // Each exhibition row
      const items = sectionRef.current?.querySelectorAll('.exhibition-item');
      items?.forEach((item, index) => {
        const rule = item.querySelector('.exhibition-rule');
        const plate = item.querySelector('.exhibition-plate');
        const img = item.querySelector('.exhibition-parallax');
        const meta = item.querySelectorAll('.exhibition-meta');

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power4.inOut',
              scrollTrigger: { trigger: item, start: 'top 86%', once: true },
            }
          );
        }

        if (plate) {
          const fromClip =
            index % 2 === 0
              ? 'inset(12% 0% 0% 0%)'
              : 'inset(0% 0% 12% 0%)';
          gsap.fromTo(
            plate,
            { clipPath: fromClip, opacity: 0.35 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.15,
              ease: 'power4.out',
              scrollTrigger: { trigger: plate, start: 'top 84%', once: true },
            }
          );
        }

        if (meta && meta.length > 0) {
          gsap.fromTo(
            meta,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 78%', once: true },
            }
          );
        }

        // Scroll-scrubbed parallax depth on image inside exhibition plate
        if (img && plate) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section-padding relative bg-[var(--color-bg-primary)]"
    >
      {/* Subtle studio ambient depth on hovered project */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: activeAccent ? 1 : 0,
          background: activeAccent
            ? 'radial-gradient(ellipse 65% 45% at 50% 42%, rgba(207,213,222,0.06) 0%, transparent 72%)'
            : undefined,
        }}
        aria-hidden="true"
      />

      <div className="cinema-container relative z-10">
        {/* Exhibition Section Header */}
        <div className="mb-16 md:mb-24 lg:mb-28">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="accent-dot" />
              <p className="text-label">{t('work.label')}</p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
              {t('work.exhibitionMeta')}
            </span>
          </div>

          <div
            className="work-top-rule section-divider mb-10 md:mb-14"
            style={{ transformOrigin: 'left center' }}
          />

          <h2 className="heading-display heading-lg max-w-4xl">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="work-heading-line block text-[var(--color-text-primary)]">
                {t('work.heading.line1')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="work-heading-line block text-silver">
                {t('work.heading.line2')}
              </span>
            </span>
          </h2>
        </div>

        {/* Exhibition Gallery Rows — Asymmetric Editorial Framing */}
        <div className="flex flex-col">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const num = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className="exhibition-item group relative pb-20 md:pb-28 lg:pb-36 last:pb-6"
                onMouseEnter={() => setActiveAccent(project.accentColor)}
                onMouseLeave={() => setActiveAccent(null)}
              >
                {/* Hairline divider */}
                <div
                  className="exhibition-rule h-px bg-[var(--color-border)] mb-10 md:mb-14"
                  style={{ transformOrigin: isEven ? 'left center' : 'right center' }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Info Column — Sticky on desktop for editorial rhythm */}
                  <div
                    className={`lg:col-span-4 xl:col-span-4 flex flex-col gap-5 lg:sticky lg:top-28 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Index + Category */}
                    <div className="exhibition-meta flex items-center gap-4">
                      <span
                        className="font-mono text-2xl md:text-3xl font-normal tracking-[-0.04em] tabular-nums text-white/25 group-hover:text-white/60 transition-colors duration-500"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {num}
                      </span>
                      <span className="h-px flex-1 max-w-10 bg-white/15" />
                      <span
                        className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-secondary)]"
                      >
                        {project.category[language]}
                      </span>
                    </div>

                    {/* Project Title */}
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="project"
                      className="exhibition-meta inline-block group/title"
                    >
                      <h3 className="heading-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[0.95] text-[var(--color-text-primary)] transition-transform duration-500 group-hover/title:translate-x-1.5">
                        {project.name}
                      </h3>
                    </Link>

                    {/* Description */}
                    <p className="exhibition-meta text-body text-[0.95rem] md:text-[1rem] leading-[1.7] max-w-[42ch]">
                      {project.description[language]}
                    </p>

                    {/* Status */}
                    {project.status === 'live' && (
                      <div className="exhibition-meta flex items-center gap-5 pt-1">
                        <span className="status-live">{t('work.liveBadge')}</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="exhibition-meta flex flex-wrap items-center gap-2.5 pt-5 border-t border-white/[0.08]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="preview-btn preview-btn-primary group/link"
                        data-cursor="interactive"
                      >
                        <span>{t('work.view')}</span>
                        <ArrowUpRight
                          size={13}
                          className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </Link>

                      {project.previewUrl && project.allowEmbed && (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project.slug)}
                          className="preview-btn"
                          data-cursor="interactive"
                        >
                          <Play size={11} className="fill-current" />
                          <span>{t('work.preview')}</span>
                        </button>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="preview-btn"
                          data-cursor="interactive"
                          aria-label={`${project.name} — ${t('work.visit')}`}
                        >
                          <ExternalLink size={12} />
                          <span>{t('work.visit')}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Exhibition Plate — Dual-frame hover reveal + shared ViewTransition */}
                  <div
                    className={`lg:col-span-8 xl:col-span-8 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="project"
                      className="block group/plate relative"
                      aria-label={`${project.name} — ${t('work.view')}`}
                    >
                      <ViewTransition
                        name={`archive-plate-${project.slug}`}
                        share="morph"
                        default="none"
                      >
                        <div className="exhibition-plate relative w-full aspect-[16/10] bg-[#101215] border border-white/[0.1] overflow-hidden transition-colors duration-500 group-hover/plate:border-white/28">
                          {/* Primary Frame: Real Project Website Capture / Visual */}
                          <div className="exhibition-parallax absolute inset-0 will-change-transform">
                            {project.slug === 'tiltop' && !project.coverImage.endsWith('.png') ? (
                              <TilTopPlate className="transition-transform duration-700 ease-out group-hover/plate:scale-[1.03]" />
                            ) : (
                              <Image
                                src={project.coverImage}
                                alt={`${project.name} — ${project.category[language]}`}
                                fill
                                loading="lazy"
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover object-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.035]"
                              />
                            )}
                          </div>

                          {/* Subtle cinematic edge darkening */}
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(11,12,14,0.1) 0%, transparent 45%, rgba(11,12,14,0.48) 100%)',
                            }}
                          />

                          {/* Alternative Frame on Hover (desktop hover-capable devices): Interactive UI Architecture */}
                          <div className="hidden lg:flex absolute inset-0 opacity-0 group-hover/plate:opacity-100 transition-opacity duration-500 bg-[#0B0C0E]/82 backdrop-blur-md items-center justify-center p-6">
                            <div className="w-full max-w-2xl border border-white/12 bg-[#101215]/95 shadow-2xl translate-y-3 group-hover/plate:translate-y-0 transition-transform duration-500 ease-out">
                              <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.08] font-mono text-[9.5px] tracking-[0.18em] uppercase text-[var(--color-text-muted)]">
                                <span>{project.name}</span>
                                <span className="text-[var(--color-accent)]">
                                  {t('project.systemView')}
                                </span>
                              </div>
                              <ProjectMockup
                                slug={project.slug}
                                accentColor="#CFD5DE"
                              />
                            </div>
                          </div>

                          {/* Subtle corner telemetry overlay */}
                          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[9.5px] tracking-[0.2em] uppercase text-white/70">
                            <span className="flex items-center gap-2 bg-[#0B0C0E]/72 px-2.5 py-1 border border-white/12">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                              {num} / {String(projects.length).padStart(2, '0')}
                            </span>
                            <span className="hidden lg:inline bg-[#0B0C0E]/72 px-2.5 py-1 border border-white/12 text-white/60 transition-opacity duration-300 group-hover/plate:opacity-0">
                              {t('work.hoverHint')}
                            </span>
                          </div>

                          {/* Bottom silver hairline reveal */}
                          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover/plate:scale-x-100 transition-transform duration-700 bg-[var(--color-text-primary)]" />
                        </div>
                      </ViewTransition>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewProject && (() => {
        const activeProj = projects.find((p) => p.slug === previewProject);
        if (!activeProj) return null;
        return (
          <ProjectLivePreview
            isOpen={true}
            onClose={() => setPreviewProject(null)}
            projectName={activeProj.name}
            previewUrl={activeProj.previewUrl}
            liveUrl={activeProj.liveUrl}
            allowEmbed={activeProj.allowEmbed}
            accentColor={activeProj.accentColor}
          />
        );
      })()}
    </section>
  );
}
