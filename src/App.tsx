import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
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

/* -------------------------------------------------------
   ROUTES
------------------------------------------------------- */

const VALID_SECTION_IDS: SectionId[] = [
  'dedication',
  'person',
  'because',
  'letters',
  'openwhen',
  'ahead',
  'keepsakes',
  'mainletter',
];

const SECTIONS_MAP: Record<
  Exclude<SectionId, 'dedication'>,
  ComponentType<{ onNavigate: (id: SectionId) => void }>
> = {
  person: PersonSection,
  because: BecauseSection,
  letters: LettersSection,
  openwhen: OpenWhenSection,
  ahead: AheadSection,
  keepsakes: KeepsakesSection,
  mainletter: MainLetterSection,
};

/* -------------------------------------------------------
   URL HELPERS
------------------------------------------------------- */

function readHash(): SectionId {
  const hash = window.location.hash
    .slice(1)
    .trim()
    .toLowerCase();

  if (VALID_SECTION_IDS.includes(hash as SectionId)) {
    return hash as SectionId;
  }

  return 'dedication';
}

function writeHash(id: SectionId): void {
  const nextHash = id === 'dedication' ? '' : `#${id}`;

  const currentUrl =
    window.location.pathname +
    window.location.search +
    window.location.hash;

  const nextUrl =
    window.location.pathname +
    window.location.search +
    nextHash;

  if (currentUrl === nextUrl) return;

  /*
   * pushState changes the URL without firing hashchange.
   * This prevents the app's own navigation from triggering
   * a second route update while GSAP is transitioning.
   */

  window.history.pushState(
    { section: id },
    '',
    nextUrl
  );
}

/* -------------------------------------------------------
   APP
------------------------------------------------------- */

export default function App() {
  return (
    <ChristmasProvider>
      <Shell />
    </ChristmasProvider>
  );
}

/* -------------------------------------------------------
   MAIN SHELL
------------------------------------------------------- */

function Shell() {
  const { christmas, seasonProgress } = useChristmas();

  const [current, setCurrent] = useState<SectionId>(readHash);

  /*
   * currentRef is always the latest route.
   * It prevents callbacks from using stale React state.
   */

  const currentRef = useRef<SectionId>(current);

  const overlayRef = useRef<HTMLDivElement>(null);

  const [transitioning, setTransitioning] = useState(false);

  const transitioningRef = useRef(false);

  const routeTimelineRef =
    useRef<gsap.core.Timeline | null>(null);

  const routeTargetRef = useRef<SectionId | null>(null);

  /*
   * Every navigation gets a unique token.
   * Old timelines cannot modify the current route.
   */

  const routeTokenRef = useRef(0);

  /* -----------------------------------------------------
     COMMIT ROUTE
  ----------------------------------------------------- */

  const commitRoute = useCallback((id: SectionId) => {
    currentRef.current = id;
    setCurrent(id);
  }, []);

  /* -----------------------------------------------------
     NAVIGATION
  ----------------------------------------------------- */

  const navigate = useCallback(
    (id: SectionId) => {
      if (!VALID_SECTION_IDS.includes(id)) {
        return;
      }

      /*
       * Ignore duplicate clicks on the same target.
       */

      if (
        transitioningRef.current &&
        routeTargetRef.current === id
      ) {
        return;
      }

      /*
       * If already on this section and no transition
       * is running, only return to the top.
       */

      if (
        id === currentRef.current &&
        !transitioningRef.current
      ) {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });

        return;
      }

      /*
       * Invalidate every previous transition.
       */

      const token = ++routeTokenRef.current;

      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;

      routeTargetRef.current = id;

      transitioningRef.current = true;
      setTransitioning(true);

      const overlay = overlayRef.current;

      /*
       * Fallback in case the overlay is unavailable.
       */

      if (!overlay) {
        commitRoute(id);
        writeHash(id);

        window.scrollTo({
          top: 0,
          behavior: 'auto',
        });

        routeTargetRef.current = null;
        transitioningRef.current = false;

        setTransitioning(false);

        return;
      }

      /*
       * Stop all previous animations on the overlay.
       */

      gsap.killTweensOf(overlay);

      gsap.set(overlay, {
        pointerEvents: 'auto',
      });

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const duration = reducedMotion ? 0.01 : 0.4;

      /*
       * Create a new transition.
       */

      const timeline = gsap.timeline({
        onComplete: () => {
          /*
           * An outdated animation must never
           * change the current route.
           */

          if (routeTokenRef.current !== token) {
            return;
          }

          routeTimelineRef.current = null;
          routeTargetRef.current = null;

          transitioningRef.current = false;

          setTransitioning(false);

          gsap.set(overlay, {
            opacity: 0,
            pointerEvents: 'none',
          });
        },
      });

      routeTimelineRef.current = timeline;

      timeline
        .to(overlay, {
          opacity: 1,
          duration,
          ease: 'power2.in',
        })

        .call(() => {
          /*
           * Only the latest transition can commit.
           */

          if (routeTokenRef.current !== token) {
            return;
          }

          commitRoute(id);

          writeHash(id);

          window.scrollTo({
            top: 0,
            behavior: 'auto',
          });
        })

        .to(overlay, {
          opacity: 0,
          duration,
          delay: 0.12,
          ease: 'power2.out',
        })

        .set(overlay, {
          pointerEvents: 'none',
        });
    },
    [commitRoute]
  );

  /* -----------------------------------------------------
     BROWSER BACK / FORWARD / EXTERNAL HASH CHANGES
  ----------------------------------------------------- */

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const next = readHash();

      /*
       * Ignore the URL event if it matches
       * the route already being transitioned to.
       */

      if (
        transitioningRef.current &&
        next === routeTargetRef.current
      ) {
        return;
      }

      /*
       * Ignore unnecessary updates.
       */

      if (
        next === currentRef.current &&
        !transitioningRef.current
      ) {
        return;
      }

      /*
       * External navigation invalidates
       * every pending animation.
       */

      ++routeTokenRef.current;

      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;

      routeTargetRef.current = null;

      transitioningRef.current = false;

      setTransitioning(false);

      /*
       * Reset the transition overlay.
       */

      const overlay = overlayRef.current;

      if (overlay) {
        gsap.killTweensOf(overlay);

        gsap.set(overlay, {
          opacity: 0,
          pointerEvents: 'none',
        });
      }

      /*
       * Apply the browser's actual URL.
       */

      commitRoute(next);

      window.scrollTo({
        top: 0,
        behavior: 'auto',
      });
    };

    window.addEventListener(
      'hashchange',
      syncRouteFromLocation
    );

    window.addEventListener(
      'popstate',
      syncRouteFromLocation
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        syncRouteFromLocation
      );

      window.removeEventListener(
        'popstate',
        syncRouteFromLocation
      );

      /*
       * Invalidate and destroy pending animations
       * when the component is removed.
       */

      ++routeTokenRef.current;

      routeTimelineRef.current?.kill();
      routeTimelineRef.current = null;

      routeTargetRef.current = null;

      transitioningRef.current = false;

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
      }
    };
  }, [commitRoute]);

  /* -----------------------------------------------------
     CURRENT SECTION
  ----------------------------------------------------- */

  const SectionComp =
    current !== 'dedication'
      ? SECTIONS_MAP[
          current as Exclude<SectionId, 'dedication'>
        ]
      : null;

  /* -----------------------------------------------------
     RENDER
  ----------------------------------------------------- */

  return (
    <div className="relative">

      {/* Transition overlay */}

      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] pointer-events-none bg-emerald-deep"
        style={{ opacity: 0 }}
        data-transitioning={transitioning}
        aria-hidden
      />

      {/* Main content */}

      {current === 'dedication' ? (
        <Dedication
          onNavigate={navigate}
          christmas={christmas}
          seasonProgress={seasonProgress}
        />
      ) : (
        <>
          <BackToIndex onNavigate={navigate} />

          <SectionIndexMenu
            current={current}
            onNavigate={navigate}
          />

          <main
            key={current}
            className="section-screen"
            aria-live="polite"
          >
            {SectionComp && (
              <SectionComp onNavigate={navigate} />
            )}
          </main>
        </>
      )}

      {/* Index menu on the dedication page */}

      {current === 'dedication' && (
        <SectionIndexMenu
          current={current}
          onNavigate={navigate}
        />
      )}

      {/* Christmas controls */}

      <ChristmasToggle />

      <MusicPlayer />

    </div>
  );
}
