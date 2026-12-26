import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChristmasContext, type SeasonState } from './christmasContext';

export function ChristmasProvider({ children }: { children: React.ReactNode }) {
  const progressRef = useRef({ value: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const destinationRef = useRef<0 | 1>(0);
  const [seasonProgress, setSeasonProgress] = useState(0);
  const [seasonState, setSeasonState] = useState<SeasonState>('off');

  const setTheme = useCallback((christmas: boolean) => {
    document.documentElement.setAttribute('data-theme', christmas ? 'christmas' : 'default');
  }, []);

  const toggle = useCallback(() => {
    const target: 0 | 1 = destinationRef.current === 1 ? 0 : 1;
    destinationRef.current = target;
    let timeline = timelineRef.current;

    if (!timeline) {
      timeline = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.inOut' },
        onUpdate: () => {
          const progress = progressRef.current.value;
          setSeasonProgress(progress);
          document.documentElement.style.setProperty('--season-progress', String(progress));
        },
        onComplete: () => {
          progressRef.current.value = 1;
          setSeasonProgress(1);
          setSeasonState('on');
          setTheme(true);
        },
        onReverseComplete: () => {
          progressRef.current.value = 0;
          setSeasonProgress(0);
          setSeasonState('off');
          setTheme(false);
        },
      });
      timeline.to(progressRef.current, { value: 1, duration: 1.7 });
      timelineRef.current = timeline;
    }

    setSeasonState(target === 1 ? 'entering' : 'exiting');
    setTheme(target === 1);
    if (target === 1) {
      timeline.play();
    } else {
      timeline.reverse();
    }
  }, [setTheme]);

  useEffect(() => {
    setTheme(false);
    document.documentElement.style.setProperty('--season-progress', '0');
    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      destinationRef.current = 0;
    };
  }, [setTheme]);

  const value = useMemo(() => ({
    christmas: seasonProgress > 0.01 || seasonState === 'on',
    seasonProgress,
    seasonState,
    toggle,
  }), [seasonProgress, seasonState, toggle]);

  return <ChristmasContext.Provider value={value}>{children}</ChristmasContext.Provider>;
}
