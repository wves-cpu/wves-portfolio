'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { useLanguage } from '@/hooks/useLanguage';

const emptySubscribe = () => () => {};

function getIsDesktopPointer() {
  const isFine = window.matchMedia('(pointer: fine)').matches;
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return isFine && !hasTouch && !reduced;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const isDesktop = useSyncExternalStore(emptySubscribe, getIsDesktopPointer, () => false);
  const { t } = useLanguage();
  const posRef = useRef({ x: -100, y: -100 });
  const smoothRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!isDesktop || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const label = labelRef.current;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Preserve standard cursor inside form controls
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        cursor.classList.add('hidden-cursor');
        label?.classList.remove('visible');
        return;
      }
      cursor.classList.remove('hidden-cursor');

      const projectEl = target.closest('[data-cursor="project"]');
      if (projectEl) {
        cursor.classList.remove('interactive');
        cursor.classList.add('expanded');
        label?.classList.add('visible');
        return;
      }

      const interactiveEl = target.closest('a, button, [data-cursor="interactive"]');
      if (interactiveEl) {
        cursor.classList.add('interactive');
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      const target = e.target as HTMLElement | null;

      if (target?.closest('[data-cursor="project"]') && !related?.closest('[data-cursor="project"]')) {
        cursor.classList.remove('expanded');
        label?.classList.remove('visible');
      }

      if (target?.closest('a, button, [data-cursor="interactive"]') && !related?.closest('a, button, [data-cursor="interactive"]')) {
        cursor.classList.remove('interactive');
      }
    };

    const onMouseLeaveWindow = () => {
      cursor.classList.add('hidden-cursor');
      label?.classList.remove('visible');
    };

    const onMouseEnterWindow = () => {
      cursor.classList.remove('hidden-cursor');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onMouseEnterWindow);

    const ticker = () => {
      smoothRef.current.x += (posRef.current.x - smoothRef.current.x) * 0.2;
      smoothRef.current.y += (posRef.current.y - smoothRef.current.y) * 0.2;

      const cw = cursor.offsetWidth;
      const ch = cursor.offsetHeight;
      gsap.set(cursor, {
        x: smoothRef.current.x - cw / 2,
        y: smoothRef.current.y - ch / 2,
      });

      if (label) {
        gsap.set(label, {
          x: smoothRef.current.x,
          y: smoothRef.current.y,
        });
      }
    };

    gsap.ticker.add(ticker);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.documentElement.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onMouseEnterWindow);
      gsap.ticker.remove(ticker);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden-cursor" aria-hidden="true" />
      <div ref={labelRef} className="custom-cursor-label" aria-hidden="true">
        {t('cursor.view')}
      </div>
    </>
  );
}
