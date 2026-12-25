import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function useRevealOnScroll(deps: unknown[] = []) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = el.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((t) => t.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return root;
}

export function useEnterAnimation(deps: unknown[] = []) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = el.querySelectorAll('[data-enter]');
    gsap.fromTo(
      items,
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.09,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return root;
}

export function scrollToTopInstant() {
  window.scrollTo({ top: 0, behavior: 'auto' });
}
