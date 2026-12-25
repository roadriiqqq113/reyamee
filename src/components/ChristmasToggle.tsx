import { useChristmas } from '../lib/christmas';

export function ChristmasToggle() {
  const { christmas, seasonState, toggle } = useChristmas();

  return (
    <button
      onClick={toggle}
      className="xmas-toggle"
      aria-pressed={christmas}
      aria-busy={seasonState === 'entering' || seasonState === 'exiting'}
      data-transitioning={seasonState === 'entering' || seasonState === 'exiting'}
      aria-label={christmas ? 'إيقاف وضع الكريسماس' : 'تشغيل وضع الكريسماس'}
    >
      {/* tree icon */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path className={seasonState === 'entering' ? 'xmas-icon-enter' : seasonState === 'exiting' ? 'xmas-icon-exit' : ''} d="M8 1l2.6 3.6H9.4L12 8.2h-1.8L13 12H3l2.8-3.8H4L6.6 4.6H5.4z" />
        <rect x="7.2" y="12" width="1.6" height="2.6" rx="0.4" />
      </svg>
      <span>{christmas ? 'إيقاف الكريسماس' : 'وضع الكريسماس'}</span>
    </button>
  );
}
