import { useState } from 'react';
import { OPEN_WHEN, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { LetterModal } from '../components/LetterUI';
import { useRevealOnScroll } from '../lib/anim';

const TRIGGER_META = [
  { icon: '🌙', bg: 'bg-emerald-deep', sub: 'لمن يكثر التفكير' },
  { icon: '✦', bg: 'bg-gold', sub: 'للأخبار الحلوة' },
  { icon: '❤', bg: 'bg-crimson', sub: 'لمن تحتاجين كلمة حلوة' },
  { icon: '☁', bg: 'bg-forest', sub: 'للأيام الثقيلة' },
  { icon: '❄', bg: 'bg-emerald-ink', sub: 'لمن تنسين شكد إنتي مميزة' },
  { icon: '✧', bg: 'bg-gold-deep', sub: 'من غير مناسبة' },
];

export function OpenWhenSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();
  const [openId, setOpenId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const letter = OPEN_WHEN.find((l) => l.id === openId) ?? null;

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٥"
        en="Open When..."
        title="افتحيها من تحتاجينها"
        intro="خليت إلج هنا مجموعة رسايل وكل وحدة إلها وقتها مو شرط تقرينهن كلهن هسه ولا أكو ترتيب معين اختاري الرسالة اللي تحسينها أقرب إلج بهاللحظة"
        onNavigate={onNavigate}
        variant="crimson"
      />

      <section className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <div className="grid gap-5 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_WHEN.map((l, i) => {
            const meta = TRIGGER_META[i] ?? TRIGGER_META[0];
            const isRevealed = !!revealed[l.id];
            return (
              <button
                key={l.id}
                onClick={() => { setRevealed((r) => ({ ...r, [l.id]: true })); setOpenId(l.id); }}
                className={`reveal group relative text-right rounded-2xl overflow-hidden shadow-[var(--shadow-card)] transition-all duration-400 hover:-translate-y-1.5 ${i === 2 ? 'sm:row-span-2' : ''}`}
              >
                {/* envelope front */}
                <div className={`${meta.bg} aspect-[4/5] ${i === 2 ? 'sm:aspect-auto sm:h-full sm:min-h-[420px]' : ''} p-6 sm:p-7 flex flex-col`}>
                  {/* top: trigger label */}
                  <div className="flex items-start justify-between gap-2 mb-5">
                    <span className="font-display text-3xl text-ivory/50 leading-none">{meta.icon}</span>
                    <span className="font-latin text-[10px] text-ivory/40 tracking-widest">OW-{String(i + 1).padStart(2, '0')}</span>
                  </div>

                  <p className="font-display text-xl sm:text-2xl text-ivory leading-snug mb-3">{l.trigger}</p>
                  <p className="font-body text-xs text-ivory/60 mt-auto">{meta.sub}</p>

                  {/* wax seal hint */}
                  <div className="mt-5 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-ivory/20 border border-ivory/30 flex items-center justify-center">
                      <span className="font-display text-ivory/80 text-xs">ر</span>
                    </span>
                    <span className="font-body text-[11px] text-ivory/50 group-hover:text-gold-soft transition-colors">
                      {isRevealed ? 'سبق وفتحتيها' : 'افتحي الظرف'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="reveal text-center font-body text-sm text-ink-soft mt-14 max-w-lg mx-auto">
          مو لازم يكون عندج سبب حتى تفتحين أي رسالة منهن وخلي الباقيات لوقت ثاني يمكن ترجعين إلها بيوم وتبتسمين لأنج تذكرتيها
        </p>
      </section>

      <LetterModal open={!!letter} onClose={() => setOpenId(null)} accent="#a63b2e">
        {letter && (
          <article>
            <div className="mb-6">
              <p className="label-track text-[10px] text-gold-deep mb-2">{letter.trigger}</p>
              <div className="rule-gold" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-emerald-deep mb-8">{letter.title}</h2>
            <div className="space-y-6">
              {letter.body.split('\n\n').map((p, i) => (
                <p key={i} className={`whitespace-pre-line ${i === 0 ? 'ar-quote text-2xl text-ink' : 'ar-body text-lg text-ink'}`}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-3">
              <span className="rule-gold flex-1" />
              <p className="font-display text-xl text-crimson whitespace-nowrap">{letter.sign}</p>
              <span className="rule-gold flex-1" />
            </div>
          </article>
        )}
      </LetterModal>
    </div>
  );
}