import { useCallback, useRef, useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import type { Keepsake } from '../content';
import { useChristmas } from '../lib/useChristmas';

const ACCENT_STYLES = {
  gold: { bg: 'linear-gradient(155deg,#f4ede0,#efe6d4,#e6dac4)', band: '#c9a227', ink: '#0b3d2e', chip: 'bg-gold text-emerald-deep' },
  emerald: { bg: 'linear-gradient(155deg,#0b3d2e,#0e4a38,#123b2d)', band: '#c9a227', ink: '#f4ede0', chip: 'bg-gold-soft text-emerald-deep' },
  crimson: { bg: 'linear-gradient(155deg,#f4ede0,#efe6d4)', band: '#a63b2e', ink: '#0b3d2e', chip: 'bg-crimson text-ivory' },
} as const;

const XMAS_ACCENT_STYLES = {
  gold: { bg: 'linear-gradient(155deg,#fff6e8,#f5f3ea,#e9e2cf)', band: '#c7a45b', ink: '#123d2b', chip: 'bg-[#c7a45b] text-[#123d2b]' },
  emerald: { bg: 'linear-gradient(155deg,#123d2b,#1d563a,#0f3021)', band: '#e5cd91', ink: '#fff6e8', chip: 'bg-[#e5cd91] text-[#123d2b]' },
  crimson: { bg: 'linear-gradient(155deg,#fff6e8,#f5f3ea)', band: '#b52935', ink: '#123d2b', chip: 'bg-[#b52935] text-[#fff6e8]' },
} as const;

export function KeepsakeCard({ item }: { item: Keepsake }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<'png' | 'pdf' | null>(null);
  const [exportError, setExportError] = useState(false);
  const { seasonProgress } = useChristmas();
  const christmas = seasonProgress > 0.01;
  const palette = christmas ? XMAS_ACCENT_STYLES : ACCENT_STYLES;
  const style = palette[item.accent];

  const renderCanvas = useCallback(async () => {
    const node = cardRef.current;
    if (!node) return null;
    if ('fonts' in document) await document.fonts.ready;
    return html2canvas(node, {
      scale: 3,
      backgroundColor: null,
      useCORS: false,
      onclone: (documentClone) => {
        documentClone.documentElement.setAttribute('dir', 'rtl');
      },
      logging: false,
    });
  }, []);

  const downloadPNG = useCallback(async () => {
    try {
      setBusy('png');
      setExportError(false);
      const canvas = await renderCanvas();
      if (!canvas) return;
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `reyam-keepsake-${item.id}.png`;
      a.click();
    } catch {
      setExportError(true);
    } finally {
      setBusy(null);
    }
  }, [item.id, renderCanvas]);

  const downloadPDF = useCallback(async () => {
    try {
      setBusy('pdf');
      setExportError(false);
      const canvas = await renderCanvas();
      if (!canvas) return;
      const orientation = canvas.width >= canvas.height ? 'landscape' : 'portrait';
      const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a5' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 12;
      const fitScale = Math.min(
        (pageWidth - margin * 2) / canvas.width,
        (pageHeight - margin * 2) / canvas.height,
      );
      const imageWidth = canvas.width * fitScale;
      const imageHeight = canvas.height * fitScale;
      const x = (pageWidth - imageWidth) / 2;
      const y = (pageHeight - imageHeight) / 2;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', x, y, imageWidth, imageHeight, undefined, 'FAST');
      pdf.save(`reyam-keepsake-${item.id}.pdf`);
    } catch {
      setExportError(true);
    } finally {
      setBusy(null);
    }
  }, [item.id, renderCanvas]);

  const isDark = item.accent === 'emerald';

  return (
    <article className="reveal break-inside-avoid mb-6">
      {/* the card itself, exported exactly as shown */}
      <div
        ref={cardRef}
        className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-card)] p-7 sm:p-9"
        style={{ background: style.bg }}
      >
        {/* gold frame line */}
        <div className="absolute inset-3 rounded-xl border pointer-events-none" style={{ borderColor: 'rgba(201,162,39,0.45)' }} />
        {/* corner ornaments — snowflake in christmas mode, star otherwise */}
        <span className="absolute top-5 left-6 font-display text-2xl select-none" style={{ color: 'rgba(201,162,39,0.5)' }}>
          {christmas ? '❄' : '✦'}
        </span>
        <span className="absolute bottom-5 right-6 font-display text-xl select-none" style={{ color: 'rgba(183,41,53,0.45)' }} aria-hidden>
          {christmas ? '✦' : '❧'}
        </span>

        <div className="relative">
          <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-medium mb-5 ${style.chip} font-body`}>
            تذكارة ليا ريومة
          </span>
          <h3 className="font-display text-2xl sm:text-3xl leading-snug mb-4" style={{ color: style.ink }}>
            {item.title}
          </h3>
          <p className="ar-body text-base sm:text-lg mb-6" style={{ color: style.ink, opacity: isDark ? 0.85 : 0.9 }}>
            {item.body}
          </p>
          <div className="flex items-center gap-3">
            <span className="h-px flex-1" style={{ background: 'rgba(201,162,39,0.5)' }} />
            <p className="font-display text-base whitespace-nowrap" style={{ color: '#a63b2e' }}>
              {item.sign}
            </p>
            <span className="h-px flex-1" style={{ background: 'rgba(201,162,39,0.5)' }} />
          </div>
          <p className="mt-6 text-center font-latin text-[9px] tracking-[0.3em]" style={{ color: 'rgba(154,122,28,0.75)' }}>
            BECAUSE YOU'RE REYAM · CHRISTMAS &amp; NEW YEAR 2027
          </p>
        </div>
      </div>

      {/* download controls (outside export area) */}
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={downloadPNG}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-outline-gold text-sm font-medium disabled:opacity-50"
        >
          {busy === 'png' ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          تحميل PNG
        </button>
        <button
          onClick={downloadPDF}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-outline-gold text-sm font-medium disabled:opacity-50"
        >
          {busy === 'pdf' ? <Loader2 size={15} className="animate-spin" /> : <FileText size={15} />}
          تحميل PDF
        </button>
      </div>
      {exportError && (
        <p className="mt-2 text-xs text-crimson" role="status">تعذر تجهيز الملف، جرّبي مرة ثانية.</p>
      )}
    </article>
  );
}
