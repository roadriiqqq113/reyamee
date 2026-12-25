import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';

type SeasonState = 'off' | 'entering' | 'on' | 'exiting';

interface ChristmasContextValue {
  christmas: boolean;
  seasonProgress: number;
  seasonState: SeasonState;
  toggle: () => void;
}

const ChristmasContext = createContext<ChristmasContextValue>({
  christmas: false,
  seasonProgress: 0,
  seasonState: 'off',
  toggle: () => {},
});

export function ChristmasProvider({ children }: { children: React.ReactNode }) {
  const progressRef = useRef({ value: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [seasonProgress, setSeasonProgress] = useState(0);
  const [seasonState, setSeasonState] = useState<SeasonState>('off');

  const setTheme = useCallback((christmas: boolean) => {
    document.documentElement.setAttribute('data-theme', christmas ? 'christmas' : 'default');
  }, []);

  const toggle = useCallback(() => {
    const current = progressRef.current.value;
    const target = current < 0.5 ? 1 : 0;
    const entering = target > current;
    tweenRef.current?.kill();
    setSeasonState(entering ? 'entering' : 'exiting');
    setTheme(entering);

    tweenRef.current = gsap.to(progressRef.current, {
      value: target,
      duration: 1.7,
      ease: 'power2.inOut',
      onUpdate: () => {
        const progress = progressRef.current.value;
        setSeasonProgress(progress);
        document.documentElement.style.setProperty('--season-progress', String(progress));
      },
      onComplete: () => {
        setSeasonProgress(target);
        setSeasonState(target === 1 ? 'on' : 'off');
        setTheme(target === 1);
        tweenRef.current = null;
      },
    });
  }, [setTheme]);

  useEffect(() => {
    setTheme(false);
    document.documentElement.style.setProperty('--season-progress', '0');
    return () => { tweenRef.current?.kill(); };
  }, [setTheme]);

  const value = useMemo(() => ({
    christmas: seasonState !== 'off',
    seasonProgress,
    seasonState,
    toggle,
  }), [seasonProgress, seasonState, toggle]);

  return <ChristmasContext.Provider value={value}>{children}</ChristmasContext.Provider>;
}

export function useChristmas() {
  return useContext(ChristmasContext);
}
