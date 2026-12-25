import { createContext } from 'react';

export type SeasonState = 'off' | 'entering' | 'on' | 'exiting';

export interface ChristmasContextValue {
  christmas: boolean;
  seasonProgress: number;
  seasonState: SeasonState;
  toggle: () => void;
}

export const ChristmasContext = createContext<ChristmasContextValue>({
  christmas: false,
  seasonProgress: 0,
  seasonState: 'off',
  toggle: () => {},
});
