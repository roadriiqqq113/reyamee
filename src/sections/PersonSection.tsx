import { QUALITIES, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { useRevealOnScroll } from '../lib/anim';

export function PersonSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();
  const leads = QUALITIES.filter((q) => q.lead);
  const rest = QUALITIES.filter((q) => !q.lead);

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٢"
        en="The Person You Are"
        title="ريام مثل ما أعرفها"
        intro="أكو شغلات بشخصيتج يمكن إنتي ما تنتبهين إلها مثل ما ينتبه إلها غيرج وأكو تفاصيل صغيرة يمكن بالنسبة إلج عادية بس أني أشوف بيها شي مميز فحبيت أكتب لج عن بعض الأشياء اللي أحبها وأعتز بيها بشخصيتج"
        onNavigate={onNavigate}
        variant="emerald"
      />

      {/* Leading qualities: full editorial spreads, asymmetric */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 pb-8 space-y-0">
        {leads.map((q, i) => (
          <article
            key={q.id}
            className={`reveal relative py-12 sm:py-16 ${i > 0 ? 'border-t border-gold/25' : ''}`}
          >
            <div className={`grid gap-8 sm:gap-12 ${i % 2 === 1 ? 'sm:grid-cols-[2fr,3fr]' : 'sm:grid-cols-[3fr,2fr]'}`}>
              <div className={i % 2 === 1 ? 'sm:order-2' : ''}>
                <span className="font-latin text-gold-deep/70 text-sm tracking-widest block mb-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-emerald-deep text-4xl sm:text-5xl leading-tight">{q.title}</h2>
              </div>
              <div className={i % 2 === 1 ? 'sm:order-1' : ''}>
                <p className="ar-body text-lg text-ink">{q.text}</p>
                {q.note && (
                  <p className="ar-quote mt-5 text-crimson text-xl border-r-2 border-crimson/50 pr-4">{q.note}</p>
                )}
              </div>
            </div>
            {/* decorative side ornament */}
            <span className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-0 font-display text-7xl text-gold/15 select-none pointer-events-none">
              {i === 0 ? '✦' : i === 1 ? '✧' : '❄'}
            </span>
          </article>
        ))}
      </section>

      {/* Supporting qualities: varied editorial cards, not uniform */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 pb-24">
        <div className="rule-gold mb-12" />
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {rest.map((q, i) => (
            <article
              key={q.id}
              className="reveal break-inside-avoid mb-6 paper-card rounded-xl p-6 sm:p-7 hover:shadow-[var(--shadow-card)] transition-shadow"
              style={{ marginTop: i === 1 ? '1.5rem' : undefined }}
            >
              <h3 className="font-display text-2xl text-emerald-deep mb-3">{q.title}</h3>
              <p className="ar-body text-ink-soft">{q.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}