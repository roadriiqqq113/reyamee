import { ChristmasTree } from './ChristmasTree';

export function SpruceTree({
  position = [0, 0, 0] as [number, number, number],
  height = 2.69,
  scale = 1,
  seasonProgress = 1,
}: {
  position?: [number, number, number];
  height?: number;
  scale?: number;
  seasonProgress?: number;
}) {
  return (
    <ChristmasTree
      position={position}
      height={height}
      scale={scale}
      seasonProgress={seasonProgress}
    />
  );
}
