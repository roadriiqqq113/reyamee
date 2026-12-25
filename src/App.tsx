import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { SectionId } from './content';
import { ChristmasProvider, useChristmas } from './lib/christmas';
import { ChristmasToggle } from './components/ChristmasToggle';
import { MusicPlayer } from './components/MusicPlayer';
import { BackToIndex, SectionIndexMenu } from './components/Nav';
import { Dedication } from './sections/Dedication';
import { PersonSection } from './sections/PersonSection';
import { BecauseSection } from './sections/BecauseSection';
import { LettersSection } from './sections/LettersSection';
import { OpenWhenSection } from './sections/OpenWhenSection';
import { AheadSection } from './sections/AheadSection';
import { KeepsakesSection } from './sections/KeepsakesSection';
import { MainLetterSection } from './sections/MainLetterSection';

const SECTIONS_MAP: Record<Exclude<SectionId, 'dedication'>, React.ComponentType<{ onNavigate: (id: SectionId) => void }>> = {
  person: PersonSection,
  because: BecauseSection,
  letters: LettersSection,
  openwhen: OpenWhenSection,
  ahead: AheadSection,
  keepsakes: KeepsakesSection,
  mainletter: MainLetterSection,
};

function readHash(): SectionId {
  const h = window.location.hash.replace('#', '');
  const valid: SectionId[] = ['dedication', 'person', 'because', 'letters', 'openwhen', 'ahead', 'keepsakes', 'mainletter'];
  return (valid as string[]).includes(h) ? (h as SectionId) : 'dedication';
}

export default function App() {
  return (
    <ChristmasProvider>
      <Shell />
    </ChristmasProvider>
  );
}

function Shell() {
  const { christmas, seasonProgress } = useChristmas();
  const [current, setCurrent] = useState<SectionId>(readHash);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [, setTransitioning] = useState(false);

  const navigate = useCallback((id: SectionId) => {
    if (id === current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTransitioning(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0.01 : 0.45;

    gsap.to(overlayRef.current, {
      opacity: 1,
      duration,
      ease: 'power2.in',
      onComplete: () => {
        setCurrent(id);
        window.location.hash = id === 'dedication' ? '' : id;
        window.scrollTo({ top: 0, behavior: 'auto' });
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration,
          delay: 0.15,
          ease: 'power2.out',
          onComplete: () => setTransitioning(false),
        });
      },
    });
  }, [current]);

  useEffect(() => {
    const onHash = () => setCurrent(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const SectionComp = current !== 'dedication' ? SECTIONS_MAP[current as Exclude<SectionId, 'dedication'>] : null;

  return (
    <div className="relative">
      {/* transition curtain */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] pointer-events-none bg-emerald-deep"
        style={{ opacity: 0 }}
        aria-hidden
      />

      {current === 'dedication' ? (
        <Dedication onNavigate={navigate} christmas={christmas} seasonProgress={seasonProgress} />
      ) : (
        <>
          <BackToIndex onNavigate={navigate} />
          <SectionIndexMenu current={current} onNavigate={navigate} />
          <main key={current} className="section-screen" aria-live="polite">
            {SectionComp && <SectionComp onNavigate={navigate} />}
          </main>
        </>
      )}

      {/* index menu also available on dedication via floating button */}
      {current === 'dedication' && <SectionIndexMenu current={current} onNavigate={navigate} />}

      {/* Christmas mode controls */}
      <ChristmasToggle />
      <MusicPlayer />
    </div>
  );
}
