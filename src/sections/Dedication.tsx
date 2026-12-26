import { Suspense, lazy, useMemo } from 'react';
import { MoveLeft } from 'lucide-react';
import { SECTIONS, type SectionId } from '../content';
import { useEnterAnimation } from '../lib/anim';

const HeroScene = lazy(() => import('../three/HeroScene'));

function mixHex(from: string, to: string, progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const parse = (value: string) => value.match(/[\da-f]{2}/gi)?.map((part) => parseInt(part, 16)) ?? [0, 0, 0];
  const a = parse(from);
  const b = parse(to);
  return `rgb(${a.map((value, index) => Math.round(value + ((b[index] ?? value) - value) * p)).join(',')})`;
}

/* ---------- 2D backdrop pieces ---------- */

function HangingString({ left, delay, drop, progress, children }: {
  left: string;
  delay: string;
  drop: string;
  progress: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute top-0 flex flex-col items-center pointer-events-none"
      style={{ left, opacity: progress, animation: `hero-sway 4.2s ease-in-out ${delay} infinite` }}
      aria-hidden
    >
      <span className="block w-px bg-gold-deep/60" style={{ height: drop }} />
      <span className="block w-px h-1 bg-gold-deep/80" />
      {children}
    </div>
  );
}

/* Snow Hill silhouettes: layered paper-like ridges */
function SnowHills({ progress }: { progress: number }) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[38vh] min-h-56 pointer-events-none" aria-hidden>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
        <path
          d="M0,190 C180,130 340,150 520,180 C760,215 940,150 1140,160 C1290,168 1380,150 1440,170 L1440,320 L0,320 Z"
          fill={mixHex('#efe6d4', '#e9f0ec', progress)}
          opacity="0.5"
        />
        <path
          d="M0,240 C220,200 420,225 640,235 C900,245 1100,205 1440,225 L1440,320 L0,320 Z"
          fill={mixHex('#f4ede0', '#f3f7f4', progress)}
        />
        <path
          d="M0,285 C260,260 560,278 840,282 C1090,285 1300,272 1440,280 L1440,320 L0,320 Z"
          fill={mixHex('#faf5ea', '#fbfdfb', progress)}
        />
      </svg>
    </div>
  );
}

/* Sparse distant stars / sparkles */
function Stars({ progress }: { progress: number }) {
  const stars = useMemo(() => {
    let s = 777;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: 26 }, (_, i) => ({
      left: `${rand() * 100}%`,
      top: `${rand() * 55}%`,
      size: 1.5 + rand() * 2,
      delay: `${(i * 0.37) % 4}s`,
      gold: rand() > 0.6,
    }));
  }, []);
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {stars.map((st, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: st.left,
            top: st.top,
            width: st.size,
            height: st.size,
            background: st.gold ? '#d9bc63' : mixHex('#f4ede0', '#eef3f2', progress),
            opacity: 0.55,
            animation: `hero-twinkle 3.8s ease-in-out ${st.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* Soft falling snow (2D, very light) */
function Snow2D({ count = 26, intensity = 1 }: { count?: number; intensity?: number }) {
  const flakes = useMemo(() => {
    let s = 313;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: count }, (_, i) => ({
      left: `${rand() * 100}%`,
      top: `${rand() * 60}%`,
      size: 2 + rand() * 3.2,
      dur: `${7 + rand() * 7}s`,
      delay: `${-(rand() * 10)}s`,
      op: 0.35 + rand() * 0.35,
      k: i,
    }));
  }, [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.k}
          className="absolute rounded-full bg-white"
          style={{
            left: f.left,
            top: f.top,
            width: f.size,
            height: f.size,
            opacity: f.op * (0.35 + intensity * 0.65),
            animation: `hero-fall ${f.dur} linear ${f.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Tile ornament (christmas mode) ---------- */

function TileOrnament({ kind, color, accent, progress = 1 }: { kind: string; color: string; accent: string; progress?: number }) {
  const swing = <style>{`@keyframes tile-sway { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }`}</style>;
  const body = (() => {
    switch (kind) {
      case 'bauble':
        return (
          <span className="relative block w-4 h-4 rounded-full border border-black/10" style={{ background: color }}>
            <span className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-1.5 h-[5px] rounded-t-sm" style={{ background: accent }} />
          </span>
        );
      case 'bell':
        return (
          <span className="relative block w-4 h-4">
            <span className="absolute inset-x-0 top-0 h-3 rounded-b-full rounded-t-sm" style={{ background: accent }} />
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          </span>
        );
      case 'snowflake':
        return <span className="font-display text-base leading-none" style={{ color: accent }}>❄</span>;
      case 'gift':
        return (
          <span className="relative block w-4 h-3.5 rounded-[2px]" style={{ background: color }}>
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px]" style={{ background: accent }} />
            <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px]" style={{ background: accent }} />
          </span>
        );
      case 'star':
        return <span className="font-display text-base leading-none" style={{ color: accent }}>★</span>;
      case 'envelope':
        return (
          <span className="relative block w-[18px] h-[12px] rounded-[2px] border" style={{ borderColor: accent, background: color }} />
        );
      default:
        return <span className="font-display text-base leading-none" style={{ color: accent }}>✦</span>;
    }
  })();

  return (
    <>
      {swing}
      <span
        className="absolute -top-1 right-5 flex flex-col items-center pointer-events-none"
        style={{ animation: 'tile-sway 3.4s ease-in-out infinite', opacity: progress, transition: 'opacity 120ms linear' }}
        aria-hidden
      >
        <span className="block w-px h-2.5 bg-gold-deep/70" />
        {body}
      </span>
    </>
  );
}

const ORNAMENT_CYCLE = [
  { kind: 'bauble', color: '#b52935', accent: '#c7a45b' },
  { kind: 'bell', color: '#f5f3ea', accent: '#c7a45b' },
  { kind: 'snowflake', color: '#eef3f2', accent: '#c7a45b' },
  { kind: 'gift', color: '#1d563a', accent: '#c7a45b' },
  { kind: 'star', color: '#e5cd91', accent: '#b52935' },
  { kind: 'envelope', color: '#f5f3ea', accent: '#b52935' },
  { kind: 'bauble', color: '#1d563a', accent: '#c7a45b' },
];

export function Dedication({ onNavigate, christmas = false, seasonProgress = 0 }: { onNavigate: (id: SectionId) => void; christmas?: boolean; seasonProgress?: number }) {
  const root = useEnterAnimation();

  return (
    <div ref={root} className="relative min-h-dvh flex flex-col overflow-x-clip">
      <style>{`
        @keyframes hero-sway { 0%,100% { transform: rotate(-2.4deg); } 50% { transform: rotate(2.4deg); } }
        @keyframes hero-twinkle { 0%,100% { opacity: 0.2; } 50% { opacity: 0.8; } }
        @keyframes hero-fall {
          0% { transform: translate(0, -6vh); }
          100% { transform: translate(2vw, 108vh); }
        }
      `}</style>

      {/* ---------- 2D backdrop ---------- */}
      <div
        className="fixed inset-0 z-0 transition-colors duration-700"
        style={{
          background: `linear-gradient(180deg, ${mixHex('#0e4434','#0d2620',seasonProgress)} 0%, ${mixHex('#17523f','#123a2c',seasonProgress)} 34%, ${mixHex('#26684d','#1d4a37',seasonProgress)} 62%, ${mixHex('#35785a','#2a5a43',seasonProgress)} 100%)`,
        }}
        aria-hidden
      >
        <Stars progress={seasonProgress} />
        {/* soft glow behind the tree */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full transition-all duration-700"
          style={{
            bottom: '16vh',
            width: 'min(72vw, 620px)',
            height: 'min(52vh, 460px)',
            background: `radial-gradient(closest-side, rgba(255,${Math.round(236 - seasonProgress * 22)},${Math.round(190 - seasonProgress * 50)},${0.2 + seasonProgress * 0.05}), rgba(255,214,140,0) 72%)`,
          }}
        />
        <SnowHills progress={seasonProgress} />
        <Snow2D count={30} intensity={0.35 + seasonProgress * 0.65} />

        {/* hanging strings along the top */}
        <div className="absolute inset-x-0 top-0 h-40">
            {[
              { left: '8%', delay: '0s', drop: 34 },
              { left: '22%', delay: '0.9s', drop: 58 },
              { left: '38%', delay: '0.4s', drop: 26 },
              { left: '63%', delay: '1.3s', drop: 50 },
              { left: '79%', delay: '0.6s', drop: 30 },
              { left: '92%', delay: '1.6s', drop: 44 },
            ].map((p, i) => {
              const o = ORNAMENT_CYCLE[i % ORNAMENT_CYCLE.length];
              return (
                <HangingString key={i} left={p.left} delay={p.delay} drop={`${p.drop}px`} progress={seasonProgress}>
                  {o.kind === 'snowflake' || o.kind === 'star' ? (
                    <span className="font-display text-lg leading-none" style={{ color: o.accent }}>
                      {o.kind === 'snowflake' ? '❄' : '★'}
                    </span>
                  ) : (
                    <TileOrnament kind={o.kind} color={o.color} accent={o.accent} />
                  )}
                </HangingString>
              );
            })}
        </div>
      </div>

      {/* ---------- The single 3D piece: the spruce, between hills and sky ---------- */}
      <div
        className="fixed inset-x-0 z-[1] pointer-events-none"
        style={{ top: '14vh', height: '64vh' }}
        aria-hidden
      >
        <Suspense fallback={null}>
          <HeroScene christmas={christmas} seasonProgress={seasonProgress} />
        </Suspense>
      </div>

      {/* ---------- Foreground composition ---------- */}
      <div className="relative z-10 flex-1 flex flex-col px-5 sm:px-10 pt-12 sm:pt-16 pb-6 max-w-6xl mx-auto w-full">
        <header className="text-center" data-enter>
          <p className="label-track text-[11px] sm:text-xs text-gold-soft/95 mb-5">Christmas &amp; New Year 2027</p>
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="rule-gold w-12 sm:w-20" />
            <span className="font-display text-gold-soft text-xl">✦</span>
            <span className="rule-gold w-12 sm:w-20" />
          </div>
          <h1 className="font-display text-ivory leading-[1.25] drop-shadow-[0_4px_24px_rgba(8,28,20,0.6)] text-[clamp(3.2rem,11vw,7.5rem)]">
            لأنج ريام
          </h1>
          <p className="mt-4 font-body text-ivory/95 text-base sm:text-xl font-light drop-shadow-[0_2px_12px_rgba(8,28,20,0.65)] max-w-2xl mx-auto">
            سويت هالمكان الصغير إلج يا ريومة وجمعت بيه شوية أشياء وكلام من قلبي — كريسماس ورأس سنة ٢٠٢٧
          </p>
        </header>

        {/* index grid */}
        <div className="mt-auto pt-64 sm:pt-72" data-enter>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="rule-gold flex-1 max-w-24" />
              <p className="label-track text-[10px] sm:text-[11px] text-gold-soft text-center">أقسام الهدية · Contents</p>
              <span className="rule-gold flex-1 max-w-24" />
            </div>

            <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
              {SECTIONS.map((s, i) => {
                const o = ORNAMENT_CYCLE[i % ORNAMENT_CYCLE.length];
                return (
                  <button
                    key={s.id}
                    onClick={() => onNavigate(s.id)}
                    className="group relative text-right px-4 py-3.5 sm:py-4 rounded-xl paper-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] focus-visible:-translate-y-1"
                  >
                    <TileOrnament kind={o.kind} color={o.color} accent={o.accent} progress={seasonProgress} />
                    <span className="font-latin text-[10px] text-gold-deep tracking-widest block">{s.num}</span>
                    <span className="font-display text-ink group-hover:text-emerald-deep text-base sm:text-lg leading-snug block mt-1">{s.ar}</span>
                    <span className="font-latin text-[9px] sm:text-[10px] text-ink-soft tracking-[0.18em] uppercase block mt-0.5 opacity-80">{s.en}</span>
                    <MoveLeft
                      size={15}
                      className="absolute bottom-3 left-3 text-gold opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    />
                  </button>
                );
              })}
            </nav>

            <p className="mt-6 text-center font-body text-xs sm:text-sm text-ivory/85 drop-shadow-[0_1px_8px_rgba(8,28,20,0.6)]">
              ابدي من أي قسم يعجبج وخذي راحتج بالتصفح يا ريومة — وعسا ٢٠٢٧ سنة حلوة عليج
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
