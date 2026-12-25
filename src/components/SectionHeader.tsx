import { MoveLeft, type LucideIcon } from 'lucide-react';
import type { SectionId } from '../content';

const accents = {
  emerald: { bg: 'bg-emerald-deep text-ivory', sub: 'text-ivory/75', accent: 'text-gold-soft', rule: 'bg-gold/40', label: 'text-gold-soft' },
  crimson: { bg: 'bg-crimson text-ivory', sub: 'text-ivory/80', accent: 'text-gold-soft', rule: 'bg-ivory/30', label: 'text-ivory/70' },
  ivory: { bg: 'bg-ivory text-ink', sub: 'text-ink-soft', accent: 'text-crimson', rule: 'bg-gold/50', label: 'text-gold-deep' },
} as const;

export function SectionHeader({ num, en, title, intro, onNavigate, variant = 'emerald' }: {
  num: string;
  en: string;
  title: string;
  intro: string;
  onNavigate: (id: SectionId) => void;
  variant?: keyof typeof accents;
}) {
  const a = accents[variant];
  return (
    <header className={`${a.bg} px-5 sm:px-10 pt-24 pb-16 sm:pt-32 sm:pb-24 relative overflow-hidden`}>
      {/* postal mark watermark */}
      <div className="absolute -left-8 -bottom-16 opacity-[0.08] pointer-events-none select-none rotate-12">
        <div className="w-64 h-64 rounded-full border-[10px] border-current" />
        <div className="absolute inset-0 flex items-center justify-center font-display text-8xl">ر</div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className={`label-track text-[11px] ${a.label}`}>{en}</span>
          <span className={`flex-1 h-px max-w-20 ${a.rule}`} />
          <span className={`font-latin text-sm ${a.accent}`}>{num}</span>
        </div>
        <h1 className="font-display text-[clamp(2.6rem,7vw,4.8rem)] leading-[1.15]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl ar-body text-lg sm:text-xl text-current opacity-80">{intro}</p>}

        {/* seasonal corner detail — varies by section number */}
        <span
          className="absolute top-6 left-6 sm:top-10 sm:left-10 font-display text-2xl sm:text-3xl opacity-60 select-none pointer-events-none"
          aria-hidden
        >
          {Number(num.replace(/[^\d٠-٩]/g, '')) % 2 === 0 ? '❄' : '✦'}
        </span>
        <span className="absolute bottom-4 left-8 sm:bottom-8 sm:left-16 text-crimson/70 font-display text-lg select-none pointer-events-none" aria-hidden>
          ❧
        </span>

        <button
          onClick={() => onNavigate('dedication')}
          className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ivory/15 hover:bg-ivory/25 border border-ivory/30 text-ivory text-sm transition-colors"
        >
          <MoveLeft size={16} />
          رجوع للفهرس
        </button>
      </div>
    </header>
  );
}

export function NextSectionButton({ next, onNavigate, label }: {
  next: Extract<SectionId, string>;
  onNavigate: (id: SectionId) => void;
  label?: string;
}) {
  return (
    <div className="pb-20 px-5 max-w-3xl mx-auto text-center reveal">
      <div className="rule-gold mb-10" />
      <button
        onClick={() => onNavigate(next as SectionId)}
        className="group inline-flex items-center gap-3 px-8 py-4 rounded-full btn-solid-emerald font-display text-xl"
      >
        {label ?? 'القسم الجاي'}
        <MoveLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

export type { LucideIcon };
