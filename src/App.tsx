import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { SectionId } from './content';
import { ChristmasProvider } from './lib/christmas';
import { useChristmas } from './lib/useChristmas';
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
  const [transitioning, setTransitioning] = useState(false);
  const transitioningRef = useRef(false);
  const routeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const routeTargetRef = useRef<SectionId | null>(null);

  const navigate = useCallback((id: SectionId) => {
    if (transitioningRef.current) return;
    if (id === current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    transitioningRef.current = true;
    setTransitioning(true);
    routeTargetRef.current = id;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0.01 : 0.45;

    routeTimelineRef.current?.kill();
    const timeline = gsap.timeline({
      onComplete: () => {
        transitioningRef.current = false;
        routeTargetRef.current = null;
        setTransitioning(false);
        routeTimelineRef.current = null;
      },
    });
    routeTimelineRef.current = timeline;
    timeline
      .set(overlayRef.current, { pointerEvents: 'auto' })
      .to(overlayRef.current, { opacity: 1, duration, ease: 'power2.in' })
      .call(() => {
        setCurrent(id);
        window.location.hash = id === 'dedication' ? '' : id;
        window.scrollTo({ top: 0, behavior: 'auto' });
      })
      .to(overlayRef.current, { opacity: 0, duration, delay: 0.15, ease: 'power2.out' })
      .set(overlayRef.current, { pointerEvents: 'none' });
  }, [current]);

  useEffect(() => {
    const onHash = () => {
      const next = readHash();
      if (transitioningRef.current) {
        if (next === routeTargetRef.current) return;
        routeTimelineRef.current?.kill();
        routeTimelineRef.current = null;
        routeTargetRef.current = null;
        transitioningRef.current = false;
        routeTargetRef.current = null;
        setTransitioning(false);
        if (overlayRef.current) {
          overlayRef.current.style.opacity = '0';
          overlayRef.current.style.pointerEvents = 'none';
        }
      }
      setCurrent(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;
    };
  }, []);

  const SectionComp = current !== 'dedication' ? SECTIONS_MAP[current as Exclude<SectionId, 'dedication'>] : null;

  return (
    <div className="relative">
      {/* transition curtain */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] pointer-events-none bg-emerald-deep"
        style={{ opacity: 0 }}
        data-transitioning={transitioning}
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
