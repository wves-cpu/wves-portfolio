'use client';

import { useSyncExternalStore } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

const emptySubscribe = () => () => {};

export default function Footer() {
  const { t } = useLanguage();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => String(new Date().getFullYear()),
    () => ''
  );

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
      <div className="cinema-container py-8 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="accent-dot" />
          <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-text-secondary)]">
            {t('footer.credit')}
          </p>
        </div>
        <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
          <span>TASHKENT // UTC+5</span>
          {year && <span>{year}</span>}
        </div>
      </div>
    </footer>
  );
}
