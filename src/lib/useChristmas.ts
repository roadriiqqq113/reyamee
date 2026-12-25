import { useContext } from 'react';
import { ChristmasContext } from './christmasContext';

export function useChristmas() {
  return useContext(ChristmasContext);
}
