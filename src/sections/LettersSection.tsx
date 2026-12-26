import { useEffect, useRef, useState } from 'react';
import { LETTERS, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { LetterModal } from '../components/LetterUI';
import { useRevealOnScroll } from '../lib/anim';
import { useChristmas } from '../lib/useChristmas';

export function LettersSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();
  const { seasonProgress } = useChristmas();
  const christmas = seasonProgress > 0.01;
  const [openId, setOpenId] = useState<string | null>(null);
  const [peekId, setPeekId] = useState<string | null>(null);
  const openTimeoutRef = useRef<number | null>(null);
  const letter = LETTERS.find((l) => l.id === openId) ?? null;

  const openLetter = (id: string) => {
    if (openTimeoutRef.current !== null) window.clearTimeout(openTimeoutRef.current);
    setPeekId(id);
    openTimeoutRef.current = window.setTimeout(() => {
      setOpenId(id);
      openTimeoutRef.current = null;
    }, 620);
  };

  useEffect(() => () => {
    if (openTimeoutRef.current !== null) window.clearTimeout(openTimeoutRef.current);
  }, []);

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٤"
        en="Letters for You"
        title="رسايل إلج"
        intro="هنا خمس رسايل كتبتلج بيهن شوية حچي جان ببالي من زمان وكل وحدة بيها شي مختلف عن الثانية اختاري الظرف اللي يعجبج وافتحيه واقري براحتج"
        onNavigate={onNavigate}
        variant="emerald"
      />

      <section className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2">
          {LETTERS.map((l, i) => (
            <div
              key={l.id}
              className={`reveal ${i === 0 ? 'sm:col-span-2' : ''}`}
            >
              <EnvelopeTile
                index={i + 1}
                title={l.title}
                stamp={l.stamp}
                wide={i === 0}
                animating={peekId === l.id}
                christmas={christmas}
                onOpen={() => openLetter(l.id)}
              />
            </div>
          ))}
        </div>
      </section>

      <LetterModal open={!!letter} onClose={() => setOpenId(null)} accent="#0b3d2e">
        {letter && (
          <article>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded bg-crimson/90 rotate-3 flex items-center justify-center shadow-md shrink-0">
                <span className="font-display text-ivory text-sm leading-none">{letter.stamp}</span>
              </div>
              <div className="rule-gold flex-1" />
              <span className="font-latin text-xs text-gold-deep tracking-widest">R-2027</span>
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

function EnvelopeTile({ index, title, stamp, onOpen, wide, animating, christmas = false }: {
  index: number;
  title: string;
  stamp: string;
  onOpen: () => void;
  wide?: boolean;
  animating?: boolean;
  christmas?: boolean;
}) {
  const open = !!animating;

  return (
    <div
      onClick={() => onOpen()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      className={`group cursor-pointer ${open ? 'env-open' : ''}`}
      aria-label={`افتحي الرسالة: ${title}`}
    >
      <div className={`relative ${wide ? 'aspect-[21/9]' : 'aspect-[16/9]'} [perspective:1100px]`}>
        <div className={`absolute inset-0 transition-all duration-500 [transform-style:preserve-3d] ${
          open ? 'scale-[0.985]' : 'group-hover:-translate-y-1.5 group-hover:scale-[1.015]'
        }`}>
          {/* envelope body */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-ivory to-ivory-deep shadow-[var(--shadow-letter)] border border-gold/40" />
          {/* folded bottom triangle */}
          <div className="absolute inset-x-0 bottom-0 h-[52%] rounded-b-xl bg-ivory-warm/95 border-t border-gold/25"
            style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 0)' }}
          />
          {/* flap — rotates open */}
          <div
            className="env-flap absolute inset-x-0 top-0 h-[50%] origin-top rounded-t-xl bg-ivory-deep border-b border-gold/30"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transform: open ? 'rotateX(-180deg)' : 'rotateX(0deg)',
              zIndex: open ? 0 : 2,
            }}
          />
          {/* letter inside */}
          <div
            className="absolute inset-x-[7%] top-[10%] bottom-[18%] rounded-md bg-ivory border border-gold/30 px-3 py-2.5 overflow-hidden"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 500ms ease 200ms, transform 600ms cubic-bezier(0.16,1,0.3,1) 200ms',
              zIndex: 1,
            }}
          >
            <p className="font-display text-emerald-deep text-sm sm:text-base truncate">{title}</p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-forest/15 rounded" />
              <div className="h-1.5 w-4/5 bg-forest/15 rounded" />
            </div>
          </div>
          {/* seal/stamp — holly-marked wax seal in christmas mode */}
          <div
            className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-[3] transition-all duration-300"
            style={{ opacity: open ? 0 : 1, transform: open ? 'scale(0.6)' : 'scale(1)' }}
          >
            <div className={`px-2.5 py-1.5 rounded shadow-md -rotate-2 border border-gold/40 ${christmas ? 'bg-crimson' : 'bg-crimson'}`}>
              <span className="font-display text-ivory text-xs sm:text-sm leading-none">{christmas ? `❄ ${stamp}` : stamp}</span>
            </div>
          </div>
          {/* title strip */}
          <div className="absolute bottom-0 inset-x-0 px-4 sm:px-5 py-3 bg-gradient-to-t from-forest/90 via-forest/60 to-transparent rounded-b-xl z-[4] flex items-center justify-between gap-3">
            <span className="font-display text-ivory text-lg sm:text-2xl truncate">{title}</span>
            <span className="font-latin text-[10px] text-gold-soft tracking-widest shrink-0">{christmas && '❄ '}№ {String(index).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}