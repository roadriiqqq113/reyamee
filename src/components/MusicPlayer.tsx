import { useCallback, useEffect, useRef, useState } from 'react';
import { useChristmas } from '../lib/useChristmas';

interface Track {
  name: string;
  src: string;
}

/* Locally bundled, permissively licensed instrumental carols
   (see public/audio/christmas/ATTRIBUTION.md) */
const PLAYLIST: Track[] = [
  { name: 'ليلة صامتة — بيانو', src: '/audio/christmas/silent-night.mp3' },
  { name: 'شجرة الكريسماس — أوركسترالية', src: '/audio/christmas/o-christmas-tree.mp3' },
  { name: 'أجراس الكريسماس', src: '/audio/christmas/carol-of-the-bells.mp3' },
];

export function MusicPlayer() {
  const { seasonProgress } = useChristmas();
  const christmas = seasonProgress > 0.01;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready'>('idle');
  const playRequestRef = useRef(0);

  const current = PLAYLIST[trackIndex];

  const tryPlay = useCallback(async (el: HTMLAudioElement) => {
    const request = ++playRequestRef.current;
    setError(false);
    setStatus('loading');
    try {
      el.load();
    } catch { /* load errors surface via play() */ }
    try {
      await el.play();
      if (request !== playRequestRef.current) return;
      setPlaying(true);
      setStatus('ready');
    } catch {
      // One retry after a short settle — handles slow first fetch of the mp3
      await new Promise((r) => setTimeout(r, 600));
      if (request !== playRequestRef.current) return;
      try {
        await el.play();
        if (request !== playRequestRef.current) return;
        setPlaying(true);
        setStatus('ready');
      } catch {
        if (request !== playRequestRef.current) return;
        setPlaying(false);
        setError(true);
        setStatus('idle');
      }
    }
  }, []);

  /* start on christmas activation (user gesture from the toggle click), stop on deactivation */
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (christmas) {
      if (expanded) tryPlay(el);
    } else {
      playRequestRef.current++;
      el.pause();
      el.currentTime = 0;
      setPlaying(false);
      setExpanded(false);
      setStatus('idle');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [christmas]);

  /* reload source when track changes while playing */
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (playing || status === 'loading') {
      el.src = current.src;
      tryPlay(el);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex]);

  useEffect(() => {
    const el = audioRef.current;
    if (el) el.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const next = useCallback(() => {
    setTrackIndex((i) => (i + 1) % PLAYLIST.length);
  }, []);

  const prev = useCallback(() => {
    setTrackIndex((i) => (i - 1 + PLAYLIST.length) % PLAYLIST.length);
  }, []);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      playRequestRef.current++;
      el.pause();
      setPlaying(false);
      setStatus('ready');
    } else {
      tryPlay(el);
    }
  }, [playing, tryPlay]);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  return (
    <div className="fixed bottom-20 right-5 z-40 pointer-events-none">
      {/* persistent audio element — always mounted so playback survives collapse */}
      <audio
        ref={audioRef}
        src={current.src}
        onEnded={next}
        onError={() => { setError(true); setPlaying(false); setStatus('idle'); }}
        preload="auto"
        className="hidden"
      />
      <div
        className={`pointer-events-auto transition-all duration-500 origin-bottom-right ${
          christmas ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
        aria-hidden={!christmas}
      >
        {/* Collapsed bar: track name + expand arrow. Always visible in christmas mode. */}
        <div className="rounded-2xl paper-card shadow-lg overflow-hidden min-w-[220px]">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 text-right"
            aria-expanded={expanded}
            aria-controls="music-player-body"
          >
            <span className="font-body text-xs text-emerald-ink truncate max-w-[150px]">
              {error ? 'الملف الصوتي غير متوفر' : status === 'loading' ? 'جارٍ التحميل...' : current.name}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`text-gold-deep shrink-0 transition-transform duration-300 ${expanded ? '-rotate-90' : 'rotate-90'}`}
              aria-hidden
            >
              <path d="M4 10L10 4M10 4H5M10 4v5" />
            </svg>
          </button>

          {/* Expandable controls */}
          <div
            id="music-player-body"
            className={`overflow-hidden transition-all duration-400 ${expanded ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}
          >
            <div className="flex items-center gap-2.5 px-4 pb-3.5">
              <button onClick={togglePlay} className="btn-outline-gold w-9 h-9 rounded-full flex items-center justify-center shrink-0" aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل'}>
                {playing ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="2" y="1" width="3.5" height="12" rx="1" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" /></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1.5v11l9-5.5z" /></svg>
                )}
              </button>
              <button onClick={prev} className="btn-outline-gold w-8 h-8 rounded-full flex items-center justify-center shrink-0" aria-label="السابق">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M9 1.5v9L4 6z" /><rect x="2" y="1.5" width="1.5" height="9" rx="0.5" /></svg>
              </button>
              <button onClick={next} className="btn-outline-gold w-8 h-8 rounded-full flex items-center justify-center shrink-0" aria-label="التالي">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.5v9l5-4.5z" /></svg>
              </button>
              <button onClick={toggleMute} className="btn-outline-gold w-8 h-8 rounded-full flex items-center justify-center shrink-0" aria-label={muted ? 'إلغاء الكتم' : 'كتم'}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor">
                  {muted ? (
                    <path d="M1 5h2l3-3v9L3 8H1zM8 4.5L11.5 8M11.5 4.5L8 8" stroke="currentColor" strokeWidth="1.2" fill="none" />
                  ) : (
                    <path d="M1 5h2l3-3v9L3 8H1zM8.5 4.2c1 1 1 3.6 0 4.6M10.3 2.6c2 2 2 5.8 0 7.8" stroke="currentColor" strokeWidth="1.2" fill="none" />
                  )}
                </svg>
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => { setVolume(parseFloat(e.target.value)); setMuted(false); }}
                className="flex-1 min-w-0 h-1 accent-[var(--crimson)]"
                aria-label="مستوى الصوت"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
