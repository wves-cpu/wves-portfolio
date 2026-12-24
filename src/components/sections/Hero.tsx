'use client';

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  ViewTransition,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Play,
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { projects } from '@/data/projects';
import ProjectLivePreview from '@/components/projects/ProjectLivePreview';

const OrbitalSculpture = dynamic(
  () => import('@/components/visuals/OrbitalSculpture'),
  { ssr: false }
);

const TOTAL = projects.length;

function getCircularOffset(index: number, active: number, total: number) {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function Hero() {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const chromeTopRef = useRef<HTMLDivElement>(null);
  const bottomRailRef = useRef<HTMLDivElement>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const stageTiltRef = useRef({ rx: 0, ry: 0 });
  const lockUntilRef = useRef(0);
  const wheelAccRef = useRef(0);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragStartRef = useRef<number | null>(null);
  const draggedRef = useRef(false);

  const activeProject = projects[activeIndex];

  const step = useCallback(
    (direction: 1 | -1) => {
      const now = performance.now();
      if (now < lockUntilRef.current) return;
      lockUntilRef.current = now + (reducedMotion ? 120 : 620);
      setActiveIndex((prev) => (prev + direction + TOTAL) % TOTAL);
    },
    [reducedMotion]
  );

  // Entrance choreography when Hero mounts (after intro finishes or immediately)
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const alreadySeen =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('wves-intro-seen') === '1';
    const baseDelay = alreadySeen ? 0.12 : 2.15;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0, scale: 0.94, y: 24 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.15,
          ease: 'power4.out',
          delay: baseDelay,
        }
      );

      gsap.fromTo(
        captionRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
          delay: baseDelay + 0.18,
        }
      );

      gsap.fromTo(
        [chromeTopRef.current, bottomRailRef.current],
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: baseDelay + 0.28,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Animate caption mask reveal whenever active project changes
  useEffect(() => {
    if (reducedMotion || !captionRef.current) return;
    const lines = captionRef.current.querySelectorAll('.caption-mask-inner');
    gsap.fromTo(
      lines,
      { yPercent: 108, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power4.out',
        overwrite: 'auto',
      }
    );
  }, [activeIndex, reducedMotion]);

  // Subtle cursor parallax (decoupled between 3D sculpture and orbital plane)
  useEffect(() => {
    if (reducedMotion) return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const stage = stageRef.current;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    const tick = () => {
      stageTiltRef.current.rx += (-mouseRef.current.y * 3.5 - stageTiltRef.current.rx) * 0.06;
      stageTiltRef.current.ry += (mouseRef.current.x * 5 - stageTiltRef.current.ry) * 0.06;
      if (stage) {
        stage.style.transform = `perspective(1500px) rotateX(${stageTiltRef.current.rx}deg) rotateY(${stageTiltRef.current.ry}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Horizontal scroll (trackpad deltaX or Shift + Wheel) — never blocks normal vertical scroll!
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onWheel = (e: WheelEvent) => {
      const isHorizontalIntent =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 3;
      const isShiftWheel = e.shiftKey && Math.abs(e.deltaY) > 3;

      if (!isHorizontalIntent && !isShiftWheel) return;

      e.preventDefault();
      const delta = isShiftWheel ? e.deltaY : e.deltaX;
      wheelAccRef.current += delta;

      if (wheelResetTimerRef.current) {
        clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccRef.current = 0;
      }, 180);

      if (Math.abs(wheelAccRef.current) >= 34) {
        step(wheelAccRef.current > 0 ? 1 : -1);
        wheelAccRef.current = 0;
      }
    };

    section.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      section.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    };
  }, [step]);

  // Keyboard navigation when focused on Hero gallery
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  // Touch swipe handlers (strict horizontal threshold so vertical page scroll stays native)
  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      step(dx < 0 ? 1 : -1);
    }
  };

  // Optional mouse drag on stage
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragStartRef.current = e.clientX;
    draggedRef.current = false;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    if (Math.abs(e.clientX - dragStartRef.current) > 12) {
      draggedRef.current = true;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    setIsDragging(false);

    if (Math.abs(dx) > 55) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const num = String(activeIndex + 1).padStart(2, '0');
  const totalStr = String(TOTAL).padStart(2, '0');
  const progressPct = ((activeIndex + 1) / TOTAL) * 100;

  return (
    <section
      ref={sectionRef}
      id="hero"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Featured 3D Orbital Projects Exhibition"
      aria-roledescription="carousel"
      className="relative min-h-[100svh] lg:h-[100svh] w-full overflow-hidden bg-[#0B0C0E] flex flex-col justify-between outline-none"
    >
      {/* Soft Studio Key Lighting (Graphite radial falloff — NO cosmos, NO neon) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 58% 46%, rgba(215, 220, 228, 0.08) 0%, rgba(28, 31, 37, 0.22) 42%, #0B0C0E 78%)',
        }}
        aria-hidden="true"
      />
      {/* Subtle studio horizon hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/[0.03]"
        aria-hidden="true"
      />

      {/* Top safe spacer under Navbar + quiet exhibition header */}
      <div
        ref={chromeTopRef}
        className="cinema-container relative z-20 pt-20 md:pt-24 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-text-muted)]"
      >
        <div className="flex items-center gap-3">
          <span className="accent-dot" />
          <span className="text-[var(--color-text-secondary)]">
            {t('hero.metaLeft')}
          </span>
        </div>
        <span className="hidden sm:inline">{t('hero.metaRight')}</span>
      </div>

      {/* Main Compact 3D Spatial Exhibition Arena */}
      <div className="cinema-container relative z-10 flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-6 lg:gap-10 py-6 lg:py-4">
        {/* LEFT COLUMN: Editorial Active Project Title, Description & Links */}
        <div
          ref={captionRef}
          className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center gap-4 lg:gap-5 relative z-20 min-w-0 pr-2 lg:pr-6"
        >
          {/* Index + Category */}
          <div className="overflow-hidden">
            <div className="caption-mask-inner flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
              <span className="text-[var(--color-text-primary)] tabular-nums shrink-0">
                {num}
              </span>
              <span className="w-6 h-px bg-white/20 shrink-0" />
              <span className="text-[var(--color-text-secondary)] truncate">
                {activeProject.category[language]}
              </span>
            </div>
          </div>

          {/* Display Project Name — sized cleanly so long titles never clip */}
          <div className="overflow-hidden pb-1">
            <h1 className="caption-mask-inner heading-display text-[clamp(2rem,3.8vw,3.85rem)] leading-[0.94] tracking-[-0.035em] text-[var(--color-text-primary)] whitespace-nowrap">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="hover:text-[#cfd5de] transition-colors"
                data-cursor="project"
              >
                {activeProject.name}
              </Link>
            </h1>
          </div>

          {/* Concise Real Description */}
          <div className="overflow-hidden">
            <p className="caption-mask-inner text-body text-[0.9rem] md:text-[0.98rem] leading-[1.65] max-w-[42ch]">
              {activeProject.description[language]}
            </p>
          </div>

          {/* Single-row crisp actions */}
          <div className="overflow-hidden pt-2">
            <div className="caption-mask-inner flex flex-wrap sm:flex-nowrap items-center gap-2">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="preview-btn preview-btn-primary group !px-3.5 !py-2.5 whitespace-nowrap"
                data-cursor="interactive"
              >
                <span>{t('work.view')}</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {activeProject.previewUrl && activeProject.allowEmbed && (
                <button
                  type="button"
                  onClick={() => setPreviewSlug(activeProject.slug)}
                  className="preview-btn !px-3.5 !py-2.5 whitespace-nowrap"
                  data-cursor="interactive"
                >
                  <Play size={10} className="fill-current" />
                  <span>{t('work.preview')}</span>
                </button>
              )}

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preview-btn !px-3 !py-2.5 shrink-0"
                  aria-label={`${activeProject.name} — ${t('work.visit')}`}
                  data-cursor="interactive"
                >
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT / CENTER: Compact 3D Orbital Stage with Dark-Chrome Sculpture + 1 Active Project */}
        <div
          className="lg:col-span-7 order-1 lg:order-2 relative w-full h-[300px] sm:h-[380px] lg:h-[min(68vh,560px)] flex items-center justify-center"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{
            cursor: isDragging ? 'grabbing' : undefined,
            touchAction: 'pan-y',
          }}
        >
          {/* Central 3D Intertwined Dark Chrome Sculpture */}
          <div className="absolute -inset-6 sm:-inset-12 lg:-inset-16 z-0">
            <OrbitalSculpture
              activeIndex={activeIndex}
              mouseRef={mouseRef}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* 3D Elliptical Orbital Plane for the 5 Real Projects */}
          <div
            ref={stageRef}
            className="relative w-full h-full flex items-center justify-center z-10 will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1500px',
            }}
          >
            {projects.map((project, idx) => {
              const offset = getCircularOffset(idx, activeIndex, TOTAL);
              const isActive = offset === 0;
              const isNeighbor = Math.abs(offset) === 1;

              // Elliptical 3D orbit coordinates — ONE dominant project centered, subtle dark silhouette of next/prev behind
              const translateX =
                offset === 0
                  ? '0%'
                  : isNeighbor
                  ? `${offset * 66}%`
                  : `${Math.sign(offset) * 34}%`;
              const translateZ =
                offset === 0 ? 110 : isNeighbor ? -270 : -490;
              const rotateY =
                offset === 0 ? 0 : isNeighbor ? offset * -38 : Math.sign(offset) * -60;
              const scale = offset === 0 ? 1 : isNeighbor ? 0.64 : 0.42;
              const opacity = offset === 0 ? 1 : isNeighbor ? 0.14 : 0;
              const blur = offset === 0 ? 'blur(0px)' : 'blur(4px)';
              const zIndex = offset === 0 ? 30 : isNeighbor ? 12 : 4;

              const transitionStyle = reducedMotion
                ? 'none'
                : 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.72s cubic-bezier(0.22, 1, 0.36, 1), filter 0.72s ease';

              const panelInner = (
                <div className="orbital-panel-frame relative w-full aspect-[16/10] border border-white/[0.15] overflow-hidden bg-[#101215]">
                  {/* Pure Editorial Photographic Plate */}
                  <div className="relative w-full h-full overflow-hidden bg-[#0E1013]">
                    <Image
                      src={project.coverImage}
                      alt={`${project.name} — ${project.category[language]}`}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 90vw, 560px"
                      className={`object-cover object-center transition-transform duration-700 ease-out ${
                        isActive ? 'group-hover/card:scale-[1.045]' : ''
                      }`}
                    />

                    {/* Dark studio tint over inactive neighbors so active project stays dominant */}
                    {!isActive && (
                      <div className="pointer-events-none absolute inset-0 bg-[#0B0C0E]/60" />
                    )}

                    {/* Delicate studio glass reflection sheen & vignette */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 35%, rgba(11,12,14,0.45) 100%)',
                      }}
                    />

                    {/* Minimal photographic plate index */}
                    <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[9.5px] tracking-[0.2em] uppercase text-white/70">
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, '0')} / {totalStr}
                      </span>
                      <span className="text-white/55 truncate max-w-[60%]">
                        {project.name}
                      </span>
                    </div>
                  </div>
                </div>
              );

              return (
                <div
                  key={project.id}
                  style={{
                    position: 'absolute',
                    width: 'min(88%, 540px)',
                    transform: `translate3d(${translateX}, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    filter: blur,
                    zIndex,
                    transition: transitionStyle,
                    pointerEvents: isActive || isNeighbor ? 'auto' : 'none',
                  }}
                  aria-hidden={!isActive}
                >
                  {isActive ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        if (draggedRef.current) {
                          e.preventDefault();
                        }
                      }}
                      data-cursor="project"
                      className="block group/card focus-visible:outline-1 focus-visible:outline-offset-4"
                      aria-label={`${project.name} — ${t('work.view')}`}
                    >
                      <ViewTransition
                        name={`project-plate-${project.slug}`}
                        share="morph"
                        default="none"
                      >
                        {panelInner}
                      </ViewTransition>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => step(offset > 0 ? 1 : -1)}
                      className="block w-full text-left cursor-pointer"
                      aria-label={`Switch to ${project.name}`}
                    >
                      {panelInner}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Orbital Navigation Rail */}
      <div
        ref={bottomRailRef}
        className="cinema-container relative z-20 pb-6 md:pb-8 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-4"
      >
        {/* Active Counter + Progress Line */}
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-mono text-xs tracking-[0.18em] text-[var(--color-text-primary)] tabular-nums shrink-0">
            {num} <span className="text-[var(--color-text-muted)]">/ {totalStr}</span>
          </span>
          <div className="w-20 sm:w-32 md:w-44 h-px bg-white/[0.12] overflow-hidden shrink-0">
            <div
              className="h-full bg-[var(--color-text-primary)] origin-left transition-transform duration-700"
              style={{
                transform: `scaleX(${progressPct / 100})`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
        </div>

        {/* Scroll / Drag Hint */}
        <div className="hidden md:flex items-center gap-3 font-mono text-[9.5px] tracking-[0.22em] uppercase text-[var(--color-text-muted)]">
          <span>{t('hero.scrollExplore')}</span>
          <span className="relative block w-10 h-px bg-white/15 overflow-hidden">
            <span className="scroll-hint-rail absolute inset-0 bg-[var(--color-text-primary)]" />
          </span>
        </div>

        {/* Minimal Prev / Next Arrow Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t('hero.prev')}
            className="w-9 h-9 border border-white/[0.14] hover:border-white/50 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] flex items-center justify-center transition-colors cursor-pointer"
            data-cursor="interactive"
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t('hero.next')}
            className="w-9 h-9 border border-white/[0.14] hover:border-white/50 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] flex items-center justify-center transition-colors cursor-pointer"
            data-cursor="interactive"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewSlug && (() => {
        const proj = projects.find((p) => p.slug === previewSlug);
        if (!proj) return null;
        return (
          <ProjectLivePreview
            isOpen={true}
            onClose={() => setPreviewSlug(null)}
            projectName={proj.name}
            previewUrl={proj.previewUrl}
            liveUrl={proj.liveUrl}
            allowEmbed={proj.allowEmbed}
            accentColor="#CFD5DE"
          />
        );
      })()}
    </section>
  );
}
