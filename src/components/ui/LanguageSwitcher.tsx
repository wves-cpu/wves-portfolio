'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/i18n/translations';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase"
      role="radiogroup"
      aria-label="Language selection"
    >
      {LANGUAGES.map((lang, idx) => {
        const isActive = language === lang.code;
        return (
          <div key={lang.code} className="inline-flex items-center gap-2">
            <button
              onClick={() => setLanguage(lang.code)}
              className={`cursor-pointer transition-colors duration-300 py-1 ${
                isActive
                  ? 'text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
              }`}
              role="radio"
              aria-checked={isActive}
              aria-label={lang.label}
              data-cursor="interactive"
            >
              <span className={isActive ? 'border-b border-[var(--color-accent)] pb-0.5' : ''}>
                {lang.label}
              </span>
            </button>
            {idx < LANGUAGES.length - 1 && (
              <span className="text-white/15 select-none" aria-hidden="true">/</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
