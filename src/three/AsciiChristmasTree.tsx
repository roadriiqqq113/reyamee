import { useEffect, useRef } from 'react';
import { AsciiTreeRenderer } from './asciiTreeRenderer';

export function AsciiChristmasTree({ seasonProgress }: { seasonProgress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<AsciiTreeRenderer | null>(null);
  const progressRef = useRef(seasonProgress);
  const reducedMotionRef = useRef(false);

  progressRef.current = seasonProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new AsciiTreeRenderer(canvas);
    rendererRef.current = renderer;
    renderer.resize();

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let intersectsViewport = true;
    let disposed = false;
    let animationFrame = 0;
    reducedMotionRef.current = reducedMotion;

    const cancelFrame = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const draw = (timestamp: number) => {
      animationFrame = 0;
      if (disposed || document.hidden || !intersectsViewport) return;
      renderer.render(timestamp, progressRef.current, reducedMotion);
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (disposed || document.hidden || !intersectsViewport) return;
      if (reducedMotion) {
        renderer.render(performance.now(), progressRef.current, true);
      } else if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      reducedMotionRef.current = reducedMotion;
      cancelFrame();
      schedule();
    };
    const handleVisibilityChange = () => {
      if (document.hidden) cancelFrame();
      else schedule();
    };

    const resizeObserver = new ResizeObserver(() => {
      renderer.resize();
      schedule();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        intersectsViewport = entry.isIntersecting;
        if (intersectsViewport) schedule();
        else cancelFrame();
      });
    intersectionObserver?.observe(canvas);
    motionQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    schedule();

    return () => {
      disposed = true;
      cancelFrame();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      rendererRef.current = null;
      canvas.width = 0;
      canvas.height = 0;
    };
  }, []);

  useEffect(() => {
    if (reducedMotionRef.current) {
      rendererRef.current?.render(performance.now(), seasonProgress, true);
    }
  }, [seasonProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-[1] h-full w-full pointer-events-none select-none"
      style={{ background: 'transparent', opacity: 0.7 }}
      aria-hidden="true"
      data-tree-renderer="ascii-point-cloud"
    />
  );
}
