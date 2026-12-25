import { AHEAD_WISHES, type SectionId } from '../content';
import { SectionHeader, NextSectionButton } from '../components/SectionHeader';
import { useRevealOnScroll } from '../lib/anim';

const MILESTONES = [
  { key: 'dream', en: 'Every goal' },
  { key: 'pharmacy', en: 'Pharmacist' },
  { key: 'comfort', en: 'Comfort' },
  { key: 'laugh', en: 'Laughter' },
  { key: 'life', en: 'A life you love' },
  { key: 'friend', en: 'Friends for life' },
];

export function AheadSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٦"
        en="All The Things Ahead"
        title="كل اللي جاي بـ مستقبلج"
        intro="هاي القسم مو عن الدراسة ولا الشغل، هاي القسم عن حياتج. عن كل شي أني أتمناه لج، ومن قلبي، وأدعيلج بية."
        onNavigate={onNavigate}
        variant="emerald"
      />

      {/* Timeline of wishes: alternating path */}
      <section className="max-w-4xl mx-auto px-5 sm:px-10 py-16 sm:py-20 relative">
        {/* vertical golden thread */}
        <div className="absolute right-[27px] sm:right-1/2 sm:translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/60 via-gold/35 to-transparent" />

        {AHEAD_WISHES.map((w, i) => {
          const side = i % 2 === 0;
          return (
            <article
              key={i}
              className={`reveal relative grid sm:grid-cols-2 gap-4 sm:gap-12 mb-12 ${side ? '' : ''}`}
            >
              {/* node */}
              <span className="absolute right-0 sm:right-1/2 sm:translate-x-1/2 top-2 w-3.5 h-3.5 rounded-full bg-gold border-2 border-ivory shadow z-10" />

              <div className={`pr-8 sm:pr-0 ${side ? 'sm:pl-12 sm:text-left sm:order-1' : 'sm:pr-12 sm:order-2'}`}>
                <span className="font-latin text-[10px] text-gold-deep tracking-widest block mb-2">
                  {String(i + 1).padStart(2, '0')} · {MILESTONES[i]?.en ?? ''}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-emerald-deep leading-snug mb-3">{w.title}</h2>
                <p className="ar-body text-ink-soft">{w.text}</p>
              </div>
              <div className={`hidden sm:block ${side ? 'sm:order-2' : 'sm:order-1'}`} />
            </article>
          );
        })}
      </section>

      {/* Warm closing */}
      <section className="max-w-3xl mx-auto px-5 sm:px-10 pb-16">
        <div className="reveal paper-card paper-grain rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
          <span className="absolute top-4 left-6 font-display text-6xl text-gold/20 select-none">✧</span>
          <p className="ar-quote text-2xl sm:text-3xl text-emerald-deep leading-relaxed">
            عساج توصلين، عساج تبجين،<br />
            عساج تبقين تضحگين من قلبج.
          </p>
          <div className="rule-gold max-w-[140px] mx-auto mt-8" />
          <p className="mt-6 font-body text-ink-soft">وأن أتمنى نبقى أصدقاء لـ طول العمر</p>
        </div>
      </section>

      <NextSectionButton next="keepsakes" onNavigate={onNavigate} label="القسم الجاي · تذكارات صغيرونة" />
    </div>
  );
}
