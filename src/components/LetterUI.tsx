import { useEffect } from 'react';
import { X } from 'lucide-react';

export function LetterModal({ open, onClose, children, accent = '#0b3d2e' }: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  accent?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', esc);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-forest/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[86dvh] overflow-y-auto thin-scroll paper-card paper-grain rounded-2xl p-7 sm:p-10 shadow-2xl" style={{ borderTop: `4px solid ${accent}` }}>
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-9 h-9 rounded-full btn-outline-gold flex items-center justify-center bg-ivory/80"
          aria-label="إغلاق"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}

export function Envelope({ open, onClick, title, stamp, sealed = false, compact = false }: {
  open: boolean;
  onClick: () => void;
  title: string;
  stamp?: string;
  sealed?: boolean;
  compact?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`env-card group relative block w-full text-right ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'} [perspective:1200px] focus:outline-none`}
      aria-expanded={open}
    >
      <div
        className={`absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] ${
          open ? 'scale-[0.98]' : 'group-hover:scale-[1.02] group-hover:-translate-y-1'
        }`}
      >
        {/* Envelope back */}
        <div className="absolute inset-0 rounded-lg bg-ivory-deep shadow-[var(--shadow-letter)] border border-gold/40" />
        {/* side folds */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 rounded-b-lg bg-ivory-warm/90 border-t border-gold/25" style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 0)' }} />
        {/* Top flap: animates open */}
        <div
          className="env-flap absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-lg bg-ivory-deep border-b border-gold/30"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            transform: open ? 'rotateX(-180deg)' : 'rotateX(0deg)',
            zIndex: open ? 0 : 2,
            backfaceVisibility: 'visible',
          }}
        />
        {/* Letter peeking when open */}
        <div
          className="env-letter absolute inset-x-[6%] top-[8%] bottom-[14%] rounded bg-ivory border border-gold/30 px-3 py-2 overflow-hidden"
          style={{ opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(24px)', transitionDelay: open ? '180ms' : '0ms' }}
        >
          <div className="h-1.5 w-3/4 bg-forest/25 rounded mb-1.5" />
          <div className="h-1.5 w-full bg-forest/15 rounded mb-1.5" />
          <div className="h-1.5 w-5/6 bg-forest/15 rounded" />
        </div>
        {/* Wax seal or stamp */}
        <div
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 z-[3] transition-opacity duration-300"
          style={{ opacity: open ? 0 : 1 }}
        >
          {sealed ? (
            <div className="w-10 h-10 rounded-full bg-crimson shadow-md flex items-center justify-center rotate-6">
              <div className="w-7 h-7 rounded-full bg-crimson/80 border border-gold/50 flex items-center justify-center">
                <span className="font-display text-[10px] text-gold-soft leading-none">ر</span>
              </div>
            </div>
          ) : (
            <div className="px-2 py-1 bg-gold/90 rounded-sm shadow-sm rotate-3">
              <span className="font-display text-[11px] text-emerald-deep leading-none">{stamp ?? 'ريام'}</span>
            </div>
          )}
        </div>
        {/* Title strip */}
        <div className="absolute bottom-0 inset-x-0 px-4 py-2.5 bg-gradient-to-t from-forest/85 to-transparent rounded-b-lg z-[4]">
          <span className="font-display text-ivory text-base sm:text-lg block truncate">{title}</span>
        </div>
      </div>
    </button>
  );
}
