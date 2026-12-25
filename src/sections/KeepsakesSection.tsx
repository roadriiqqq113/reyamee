import { KEEPSAKES, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { KeepsakeCard } from '../components/KeepsakeCard';
import { useRevealOnScroll } from '../lib/anim';

export function KeepsakesSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٧"
        en="Little Keepsakes"
        title="تذكارات صغيرونة"
        intro="جمعتلج هنا شوية أشياء صغيرة من هالهدية وكل وحدة بيها معنى مختلف يمكن تعجبج وحدة منهن وتحبين تحتفظين بيها فتكدرين تحمّلين أي وحدة بصيغة PNG أو PDF وتبقى عندج"
        onNavigate={onNavigate}
        variant="ivory"
      />

      <section className="max-w-6xl mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <div className="columns-1 sm:columns-2 gap-7">
          {KEEPSAKES.map((k) => (
            <KeepsakeCard key={k.id} item={k} />
          ))}
        </div>

        <p className="reveal text-center font-body text-sm text-ink-soft mt-10">
          وكل تذكار تحمّلينه ينحفظ بجهازج إنتي وما ينرسل لأي مكان
        </p>
      </section>
    </div>
  );
}