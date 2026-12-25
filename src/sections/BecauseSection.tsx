import { BECAUSE_INTRO, BECAUSE_BLOCKS, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { useRevealOnScroll } from '../lib/anim';

export function BecauseSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٣"
        en="Because You're Reyam"
        title="لأنج ريام"
        intro="هذا الجزء يمكن أكثر جزء يشرح فكرة الهدية كلها وليش حبيت أسويها إلج بالضبط"
        onNavigate={onNavigate}
        variant="crimson"
      />

      {/* Manifesto centerpiece */}
      <section className="relative bg-emerald-deep text-ivory py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #d9bc63 0, transparent 40%), radial-gradient(circle at 80% 70%, #d9bc63 0, transparent 40%)' }}
        />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-10 text-center reveal">
          <span className="font-display text-gold-soft text-6xl leading-none block mb-6">”</span>
          <p className="font-display text-3xl sm:text-5xl leading-[1.6]">
            مو لازم تسوين شي حتى يكون إلج مكان،<br />
            <span className="text-gold-soft">أني أعتز بيج لأنج ريام وبس.</span>
          </p>
          <div className="rule-gold max-w-xs mx-auto mt-10" />
          <div className="mt-10 space-y-5">
            {BECAUSE_INTRO.lines.map((l, i) => (
              <p key={i} className="ar-body text-ivory/85 text-lg">{l}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Four ideas: alternating editorial rows with numerals */}
      <section className="max-w-5xl mx-auto px-5 sm:px-10 py-16 sm:py-24">
        {BECAUSE_BLOCKS.map((b, i) => (
          <article
            key={i}
            className={`reveal grid sm:grid-cols-[auto,1fr] gap-6 sm:gap-10 items-start py-10 sm:py-14 ${i > 0 ? 'border-t border-gold/25' : ''}`}
          >
            <div className="flex sm:flex-col items-center sm:items-start gap-4">
              <span className="font-display text-5xl sm:text-6xl text-gold/50 leading-none select-none">
                {['١', '٢', '٣', '٤'][i]}
              </span>
              <span className="hidden sm:block w-px h-16 bg-gold/40 mt-4" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-emerald-deep mb-4 leading-snug">{b.title}</h2>
              <p className="ar-body text-lg text-ink">{b.text}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Closing whisper */}
      <section className="pb-24 px-5">
        <div className="reveal max-w-2xl mx-auto text-center paper-card rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <span className="absolute -top-3 right-6 font-display text-8xl text-gold/20 select-none">✦</span>
          <p className="ar-quote text-2xl sm:text-3xl text-emerald-deep leading-relaxed">
            مو كل شي حلو لازم تكون إله مناسبة حتى نحچي عنه،<br />
            وأني حبيت أخلي هالشي موجود إلج حتى ترجعين تقرينه متى ما ودج.
          </p>
          <p className="mt-6 font-body text-ink-soft">— من صديقج اللي يعتز بوجودج</p>
        </div>
      </section>
    </div>
  );
}