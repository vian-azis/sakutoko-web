import { useEffect, useRef } from 'react';
import { IconClose } from './Icons';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  caption: string;
  isPortrait?: boolean;
}

interface LightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function Lightbox({ image, onClose }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau gambar: ${image.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl rounded-2xl bg-[var(--surface)] border border-[var(--border)] modal-shadow overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[var(--border)]">
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-bold text-[var(--ink)] truncate">{image.title}</p>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] truncate">{image.caption}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau gambar"
            className="inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] text-sm font-semibold hover:bg-[var(--surface-hover)] cursor-pointer transition-colors shrink-0"
          >
            <IconClose className="w-4 h-4" />
            <span className="hidden sm:inline">Tutup</span>
          </button>
        </div>
        <div className="p-3 sm:p-5 bg-[var(--canvas)] flex items-center justify-center max-h-[78vh] overflow-auto">
          <img
            src={image.src}
            alt={image.alt}
            className={
              image.isPortrait
                ? 'max-h-[70vh] w-auto rounded-2xl border border-[var(--border)]'
                : 'w-full h-auto max-h-[72vh] object-contain rounded-lg border border-[var(--border)]'
            }
          />
        </div>
      </div>
    </div>
  );
}
