import { useEffect, useState } from 'react';
import { X, Home, ChevronLeft } from 'lucide-react';
import { SECTIONS, type SectionId } from '../content';

export function BackToIndex({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  return (
    <button
      onClick={() => onNavigate('dedication')}
      className="fixed top-4 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full btn-solid-emerald text-sm font-medium shadow-lg"
      aria-label="رجوع للفهرس الرئيسي"
    >
      <Home size={16} strokeWidth={2.2} />
      <span className="hidden sm:inline">الفهرس</span>
    </button>
  );
}

export function SectionIndexMenu({ current, onNavigate }: {
  current: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('scroll', close, { passive: true });
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('scroll', close);
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [open]);

  const items: { id: SectionId; ar: string; num: string; en: string }[] = [
    { id: 'dedication', ar: 'البداية', num: '٠١', en: 'The Dedication' },
    ...SECTIONS.map((s) => ({ id: s.id as SectionId, ar: s.ar, num: s.num, en: s.en })),
  ];

  return (
    <>
      {/* Collapsed tab */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-5 z-40 w-12 h-12 rounded-full btn-outline-gold shadow-lg flex items-center justify-center bg-ivory/90 backdrop-blur"
        aria-label="فتح الفهرس"
      >
        <ChevronLeft size={20} strokeWidth={2.4} />
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-sm h-full paper-card p-6 overflow-y-auto thin-scroll">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl text-emerald-deep">فهرس الهدية</h2>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full btn-outline-gold flex items-center justify-center"
                aria-label="إغلاق"
              >
                <X size={18} />
              </button>
            </div>
            <div className="rule-gold mb-6" />
            <nav className="space-y-1.5">
              {items.map((item) => {
                const active = current === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setOpen(false); onNavigate(item.id); }}
                    className={`w-full text-right px-4 py-3.5 rounded-xl transition-colors flex items-center gap-3 group ${
                      active ? 'bg-emerald-deep text-ivory' : 'hover:bg-gold/15'
                    }`}
                  >
                    <span className={`font-latin text-sm tabular-nums ${active ? 'text-gold-soft' : 'text-gold-deep'}`}>
                      {item.num}
                    </span>
                    <span className={`font-display text-lg leading-tight ${active ? 'text-ivory' : 'text-ink'} group-hover:text-emerald-deep`}>
                      {item.ar}
                    </span>
                    {active && <span className="mr-auto w-2 h-2 rounded-full bg-gold-soft" />}
                  </button>
                );
              })}
            </nav>
            <p className="mt-8 text-xs ink-soft text-center font-body">لأنج ريام — هدية عيد الميلاد ٢٠٢٧</p>
          </div>
        </div>
      )}
    </>
  );
}
