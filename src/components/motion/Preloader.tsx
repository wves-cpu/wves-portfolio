'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/hooks/useLanguage';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const brandRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const doneRef = useRef(false);

  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    sessionStorage.setItem('wves-intro-seen', '1');
    timelineRef.current?.kill();

    if (!containerRef.current || reducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    gsap.to(containerRef.current, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.62,
      ease: 'expo.inOut',
      onComplete: () => {
        setVisible(false);
        onComplete();
      },
    });
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    const alreadySeen =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('wves-intro-seen') === '1';

    if (reducedMotion || alreadySeen) {
      sessionStorage.setItem('wves-intro-seen', '1');
      doneRef.current = true;
      onComplete();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      const phrases = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
      const brand = brandRef.current;

      gsap.set(phrases, { yPercent: 112, opacity: 0 });
      gsap.set(brand, { yPercent: 112, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: finish,
      });
      timelineRef.current = tl;

      // Progress rail runs smoothly across ~2.0s
      tl.to(
        progressRef.current,
        {
          scaleX: 1,
          duration: 2.05,
          ease: 'power2.inOut',
        },
        0
      );

      // Sequential masked typographic beats
      phrases.forEach((el, i) => {
        const enterAt = i * 0.48;
        tl.to(
          el,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'power4.out',
          },
          enterAt
        ).to(
          el,
          {
            yPercent: -112,
            opacity: 0,
            duration: 0.34,
            ease: 'power3.in',
          },
          enterAt + 0.38
        );
      });

      // Brand wordmark finale
      tl.to(
        brand,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power4.out',
        },
        1.52
      ).to(
        brand,
        {
          yPercent: -18,
          opacity: 0,
          duration: 0.28,
          ease: 'power3.in',
        },
        2.12
      );
    }, containerRef);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [finish, onComplete, reducedMotion]);

  if (!visible) return null;

  const lines = [t('intro.line1'), t('intro.line2'), t('intro.line3')];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-[#0B0C0E] flex flex-col justify-between p-6 md:p-10 lg:p-14 select-none"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      onClick={finish}
      role="dialog"
      aria-label={t('preloader.init')}
    >
      {/* Top rail */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--color-text-muted)]">
        <span className="text-[var(--color-text-secondary)]">wves.</span>
        <button
          ref={skipRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
          className="hover:text-[var(--color-text-primary)] transition-colors cursor-pointer py-1"
        >
          {t('intro.skip')}
        </button>
      </div>

      {/* Center Masked Typographic Stage */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden px-2">
        {lines.map((phrase, idx) => (
          <div
            key={idx}
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span
              ref={(el) => {
                lineRefs.current[idx] = el;
              }}
              className="heading-display text-[clamp(2rem,7.8vw,7.4rem)] leading-[0.94] tracking-[-0.04em] text-[var(--color-text-primary)] text-center will-change-transform"
            >
              {phrase}
            </span>
          </div>
        ))}

        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            ref={brandRef}
            className="heading-display text-[clamp(3.2rem,11vw,9.5rem)] leading-none tracking-[-0.045em] text-[var(--color-text-primary)] will-change-transform lowercase"
          >
            wves<span className="text-[#8D94A0]">.</span>
          </span>
        </div>
      </div>

      {/* Bottom hairline progress */}
      <div className="w-full max-w-[1480px] mx-auto">
        <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.22em] uppercase text-[var(--color-text-muted)] mb-3">
          <span>{t('preloader.init')}</span>
          <span>01 — 05</span>
        </div>
        <div className="w-full h-px bg-white/[0.1] overflow-hidden">
          <div
            ref={progressRef}
            className="w-full h-full bg-[var(--color-text-primary)] origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
