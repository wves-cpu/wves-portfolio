'use client';

import { useEffect, useRef, useState, ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Project } from '@/types/project';
import { projects } from '@/data/projects';
import MagneticButton from '@/components/ui/MagneticButton';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProjectLivePreview from '@/components/projects/ProjectLivePreview';
import ProjectMockup from '@/components/visuals/ProjectMockup';

gsap.registerPlugin(ScrollTrigger);

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const [showPreview, setShowPreview] = useState(false);

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const displayIndex = String(currentIndex + 1).padStart(2, '0');
  const totalCount = String(projects.length).padStart(2, '0');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (reducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      const titleLines = pageRef.current?.querySelectorAll('.detail-title-line');
      if (titleLines) {
        gsap.fromTo(
          titleLines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.08,
            ease: 'power4.out',
            delay: 0.15,
          }
        );
      }

      const reveals = pageRef.current?.querySelectorAll('.detail-reveal');
      reveals?.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, {
          yPercent: 14,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: heroMediaRef.current.parentElement,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, [reducedMotion, project.id]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[var(--color-bg-primary)]">
      <Navbar />

      {/* Soft studio overhead illumination */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[70vh] z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 52% at 50% 0%, rgba(207,213,222,0.09) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Full-bleed Exhibition Hero Plate */}
      <section className="relative z-10 pt-20 md:pt-24">
        <div className="cinema-container">
          {/* Top breadcrumb / index row */}
          <div className="flex items-center justify-between gap-4 py-6 border-b border-[var(--color-border)]">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              data-cursor="interactive"
            >
              <ArrowLeft
                size={13}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>{t('project.back')}</span>
            </Link>

            <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] tabular-nums">
              {t('project.index')} {displayIndex} / {totalCount}
            </span>
          </div>

          {/* Monumental Title Header */}
          <div className="py-12 md:py-16 lg:py-20">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-secondary)]">
                {project.category[language]}
              </span>
              {project.status === 'live' && (
                <>
                  <span className="text-white/15">/</span>
                  <span className="status-live">{t('work.liveBadge')}</span>
                </>
              )}
            </div>

            <h1 className="heading-display text-[clamp(2.8rem,8.5vw,7.8rem)] leading-[0.9] tracking-[-0.04em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="detail-title-line block text-[var(--color-text-primary)]">
                  {project.name}
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* Shared-Element Morph Target Hero Frame */}
        <div className="cinema-container">
          <ViewTransition
            name={`project-plate-${project.slug}`}
            share="morph"
            default="none"
          >
            <div className="relative w-full aspect-[16/9] md:aspect-[21/10] bg-[#0a0b0e] border border-white/[0.1] overflow-hidden">
              <div
                ref={heroMediaRef}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={project.coverImage}
                  alt={`${project.name} — ${project.category[language]}`}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 55%, rgba(5,5,6,0.52) 100%)',
                }}
              />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.2em] uppercase text-white/60">
                <span>{t('project.visualPlate')}</span>
                <span>{displayIndex}</span>
              </div>
            </div>
          </ViewTransition>
        </div>
      </section>

      {/* Main Content — Editorial Sticky Split */}
      <section className="relative z-10 py-20 md:py-28">
        <div className="cinema-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 md:mb-28">
            {/* Left Metadata Rail */}
            <aside className="detail-reveal lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6 border-t border-[var(--color-border)] pt-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] block mb-1.5">
                  {t('project.category')}
                </span>
                <span className="text-sm text-[var(--color-text-primary)]">
                  {project.category[language]}
                </span>
              </div>

              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] block mb-1.5">
                  {t('project.status')}
                </span>
                <span className="status-live">{project.status}</span>
              </div>

              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] block mb-2.5">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase border border-white/10 text-[var(--color-text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="pt-4 border-t border-[var(--color-border)] flex flex-col gap-2.5">
                {project.previewUrl && project.allowEmbed && (
                  <button
                    type="button"
                    onClick={() => setShowPreview(true)}
                    className="preview-btn preview-btn-primary justify-between w-full"
                    data-cursor="interactive"
                  >
                    <span>{t('project.livePreview')}</span>
                    <Play size={12} className="fill-current" />
                  </button>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preview-btn justify-between w-full"
                    data-cursor="interactive"
                  >
                    <span>{t('project.visitSite')}</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preview-btn justify-between w-full"
                    data-cursor="interactive"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </aside>

            {/* Right Narrative + Interactive System Frame */}
            <div className="lg:col-span-8 space-y-14">
              <div className="detail-reveal border-t border-[var(--color-border)] pt-6">
                <h2 className="text-label mb-5">{t('project.overview')}</h2>
                <p className="text-[1.1rem] md:text-[1.35rem] leading-[1.65] text-[var(--color-text-primary)] max-w-[54ch]">
                  {project.description[language]}
                </p>
              </div>

              {/* Interactive System Showcase Frame */}
              <div className="detail-reveal border border-white/[0.1] bg-[#101215] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.08] font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                  <span>{project.slug}.wves.app</span>
                  <span className="text-[var(--color-accent)]">
                    {t('project.systemView')}
                  </span>
                </div>
                <div className="p-2 md:p-6">
                  <ProjectMockup
                    slug={project.slug}
                    accentColor="#CFD5DE"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next Exhibition Navigation */}
          <div className="detail-reveal border-t border-[var(--color-border)] pt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col gap-3 py-4 border-b border-transparent hover:border-white/20 transition-colors"
                data-cursor="project"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                  <ArrowLeft
                    size={12}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  {t('project.prev')}
                </span>
                <span className="heading-display text-2xl md:text-4xl text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                  {prevProject.name}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col md:items-end gap-3 py-4 md:text-right border-b border-transparent hover:border-white/20 transition-colors"
                data-cursor="project"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                  {t('project.next')}
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
                <span className="heading-display text-2xl md:text-4xl text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                  {nextProject.name}
                </span>
              </Link>
            </div>

            <div className="mt-14 flex justify-center">
              <MagneticButton href="/" ariaLabel={t('project.back')}>
                <ArrowLeft size={13} className="shrink-0" />
                {t('project.back')}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ProjectLivePreview
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        projectName={project.name}
        previewUrl={project.previewUrl}
        liveUrl={project.liveUrl}
        allowEmbed={project.allowEmbed}
        accentColor="#CFD5DE"
      />
    </div>
  );
}
