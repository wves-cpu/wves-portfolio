'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { useLanguage } from '@/hooks/useLanguage';
import { X, Monitor, Smartphone, Maximize2, Minimize2, ExternalLink, Loader2 } from 'lucide-react';

interface ProjectLivePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  previewUrl: string | null;
  liveUrl: string | null;
  allowEmbed: boolean;
  accentColor: string;
}

export default function ProjectLivePreview({
  isOpen,
  onClose,
  projectName,
  previewUrl,
  liveUrl,
  allowEmbed,
  accentColor,
}: ProjectLivePreviewProps) {
  const { t } = useLanguage();
  const overlayRef = useRef<HTMLDivElement>(null);
  const browserRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [embedFailed, setEmbedFailed] = useState(false);

  useEffect(() => {
    if (!isOpen || !overlayRef.current || !browserRef.current) return;

    document.body.style.overflow = 'hidden';
    setIsLoading(true);
    setEmbedFailed(false);

    const tl = gsap.timeline();
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: 'power2.out' }
    ).fromTo(
      browserRef.current,
      { y: 40, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' },
      '-=0.18'
    );

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    if (!overlayRef.current || !browserRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        onClose();
      },
    });

    tl.to(browserRef.current, {
      y: 28,
      opacity: 0,
      scale: 0.98,
      duration: 0.32,
      ease: 'power3.inOut',
    }).to(
      overlayRef.current,
      { opacity: 0, duration: 0.25, ease: 'power2.inOut' },
      '-=0.15'
    );
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

  const toggleFullscreen = useCallback(() => {
    if (!browserRef.current) return;
    if (!document.fullscreenElement) {
      browserRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  if (!isOpen) return null;

  const showIframe = allowEmbed && previewUrl && !embedFailed;
  const iframeWidth = viewMode === 'mobile' ? '375px' : '100%';

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/88 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} preview`}
    >
      <div
        ref={browserRef}
        className="w-full max-w-6xl h-[86vh] flex flex-col border border-white/15 bg-[#0B0C0E] overflow-hidden shadow-2xl"
      >
        {/* Minimalist Exhibition Chrome */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/[0.09] bg-[#101215]">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-text-primary)] truncate">
              {projectName}
            </span>
          </div>

          <div className="hidden md:flex items-center px-3 py-1 border border-white/[0.08] bg-[#0B0C0E] max-w-md flex-1">
            <span className="truncate font-mono text-[10px] text-[var(--color-text-muted)]">
              {previewUrl || liveUrl}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              className={`p-2 transition-colors cursor-pointer ${
                viewMode === 'desktop'
                  ? 'text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
              aria-label={t('project.desktop')}
              title={t('project.desktop')}
            >
              <Monitor size={14} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`p-2 transition-colors cursor-pointer ${
                viewMode === 'mobile'
                  ? 'text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
              aria-label={t('project.mobile')}
              title={t('project.mobile')}
            >
              <Smartphone size={14} />
            </button>

            <div className="w-px h-4 bg-white/10 mx-1" />

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
              aria-label={t('project.fullscreen')}
              title={t('project.fullscreen')}
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                aria-label={t('project.visitSite')}
                title={t('project.visitSite')}
              >
                <ExternalLink size={14} />
              </a>
            )}

            <button
              type="button"
              onClick={handleClose}
              className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer ml-1"
              aria-label={t('project.close')}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Viewport area */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-[#101215]">
          {showIframe ? (
            <>
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 bg-[#0B0C0E]">
                  <Loader2 size={20} className="animate-spin" style={{ color: accentColor }} />
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)]">
                    {t('project.loading')}
                  </span>
                </div>
              )}

              <div
                className="h-full transition-all duration-500 ease-out"
                style={{
                  width: iframeWidth,
                  maxWidth: viewMode === 'mobile' ? '375px' : '100%',
                  borderLeft: viewMode === 'mobile' ? '1px solid rgba(255,255,255,0.1)' : undefined,
                  borderRight: viewMode === 'mobile' ? '1px solid rgba(255,255,255,0.1)' : undefined,
                }}
              >
                <iframe
                  ref={iframeRef}
                  src={previewUrl!}
                  className="w-full h-full border-0 bg-white"
                  title={`${projectName} preview`}
                  onLoad={() => setIsLoading(false)}
                  onError={() => {
                    setIsLoading(false);
                    setEmbedFailed(true);
                  }}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  loading="lazy"
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-6 p-8 text-center">
              <div className="w-14 h-14 border border-white/15 flex items-center justify-center">
                <Monitor size={20} className="text-[var(--color-text-secondary)]" />
              </div>
              <p className="text-body max-w-sm text-sm">
                {t('project.previewUnavailable')}
              </p>
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preview-btn preview-btn-primary"
                >
                  <ExternalLink size={12} />
                  <span>{t('project.visitSite')}</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-2 border-t border-white/[0.08] bg-[#101215] font-mono text-[9.5px] tracking-[0.18em] uppercase text-[var(--color-text-muted)]">
          <span>{viewMode === 'desktop' ? '1920 × 1080' : '375 × 812'}</span>
          <span className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: isLoading ? '#8D94A0' : '#F2F1EC' }}
            />
            {isLoading ? t('project.loading') : 'Ready'}
          </span>
        </div>
      </div>
    </div>
  );
}
