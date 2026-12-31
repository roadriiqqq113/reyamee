import { useRef, useState } from 'react';
import { MAIN_LETTER, type SectionId } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { useRevealOnScroll } from '../lib/anim';
import { supabase } from '../lib/supabase';

type SubmissionStatus = 'idle' | 'sending' | 'sent' | 'error';

export function MainLetterSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const root = useRevealOnScroll();
  const [reply, setReply] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const letterRef = useRef<HTMLDivElement>(null);
  const isSubmitting = useRef(false);

  const submitReply = async () => {
    const message = reply.trim();

    if (!message || isSubmitting.current) return;

    if (!supabase) {
      setSubmissionStatus('error');
      setErrorMessage('قاعدة البيانات مو مهيأة بهالنسخة بعد. ما انحفظت رسالتج.');
      return;
    }

    isSubmitting.current = true;
    setSubmissionStatus('sending');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('main_letter_replies')
        .insert({ message });

      if (error) throw error;

      setSubmissionStatus('sent');
    } catch (error) {
      console.error('Could not save the main letter reply:', error);
      setSubmissionStatus('error');
      setErrorMessage('ما گدرت أحفظ رسالتج هالمرة. تأكدي من الاتصال وجربي مرة ثانية.');
    } finally {
      isSubmitting.current = false;
    }
  };

  return (
    <div ref={root} className="min-h-dvh bg-ivory-warm">
      <SectionHeader
        num="٠٨"
        en="The Main Letter"
        title="الرسالة الرئيسية"
        intro="وهنا الرسالة اللي خليت بيها أغلب الحچي اللي جان ببالي من سويت هالهدية وأشياء يمكن ما گلتلج ياها بالأقسام الثانية فاقريها براحتج يا ريومة"
        onNavigate={onNavigate}
        variant="emerald"
      />

      {/* The letter itself — one continuous manuscript */}
      <section className="max-w-3xl mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <div ref={letterRef} className="reveal paper-card paper-grain rounded-2xl p-7 sm:p-14 relative overflow-hidden">
          {/* top postal marks */}
          <div className="flex items-start justify-between mb-10">
            <div className="text-right">
              <p className="label-track text-[10px] text-gold-deep mb-1">Christmas 2027</p>
              <p className="font-display text-crimson text-lg">الرسالة الرئيسية</p>
            </div>
            <div className="w-16 h-20 -rotate-6 rounded-sm border-2 border-dashed border-gold/60 bg-ivory-deep/60 flex items-center justify-center">
              <span className="font-display text-crimson text-2xl leading-none">ر</span>
            </div>
          </div>
          <div className="rule-gold mb-10" />

          <p className="ar-quote text-3xl sm:text-4xl text-emerald-deep mb-10">{MAIN_LETTER.salutation}</p>

          <div className="space-y-8">
            {MAIN_LETTER.paragraphs.map((p, i) => (
              <p
                key={i}
                className={[
                  'text-ink',
                  i === 0
                    ? 'ar-quote text-2xl sm:text-[1.7rem] text-emerald-ink'
                    : i === MAIN_LETTER.paragraphs.length - 1
                    ? 'ar-quote text-2xl text-crimson'
                    : 'ar-body text-lg sm:text-xl',
                ].join(' ')}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 flex items-center gap-4">
            <span className="rule-gold flex-1" />
            <p className="font-display text-2xl text-crimson whitespace-nowrap">{MAIN_LETTER.sign}</p>
            <span className="rule-gold flex-1" />
          </div>

          {/* wax seal */}
          <div className="mt-10 flex justify-center">
            <div className="w-16 h-16 rounded-full bg-crimson shadow-lg rotate-6 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-crimson/85 border border-gold/50 flex items-center justify-center">
                <span className="font-display text-gold-soft text-xl leading-none">ر</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voluntary reply — stored in Bolt Database */}
      <section className="max-w-2xl mx-auto px-5 sm:px-10 pb-24">
        <div className="reveal paper-card rounded-2xl p-7 sm:p-10 border-r-4 border-r-crimson">
          <h2 className="font-display text-2xl text-emerald-deep mb-4">
            وإذا ودج تكتبين شي
          </h2>
          <p className="ar-body text-ink-soft mb-6">
            خليت إلج هالمكان إذا بعد ما تقرين الرسالة صار ببالج شي تحبين تكتبينه
            أي شي يخطر ببالج اكتبيه حتى لو مجرد كلمة
            ومو لازم تكتبين شي أصلاً خلي المكان مثل ما هو إذا ما ودج
          </p>

          {submissionStatus !== 'sent' ? (
            <div aria-busy={submissionStatus === 'sending'}>
              <textarea
                value={reply}
                onChange={(event) => {
                  setReply(event.target.value);
                  if (submissionStatus === 'error') {
                    setSubmissionStatus('idle');
                    setErrorMessage('');
                  }
                }}
                placeholder="شنو ببالج يا ريومة؟"
                rows={4}
                maxLength={5000}
                dir="rtl"
                aria-label="رد ريام على الرسالة الرئيسية"
                className="w-full rounded-xl bg-ivory-deep/60 border border-gold/40 px-4 py-3 font-body text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-gold resize-y"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={submitReply}
                  disabled={!reply.trim() || submissionStatus === 'sending'}
                  className="px-6 py-2.5 rounded-full btn-solid-emerald font-medium disabled:opacity-40"
                >
                  {submissionStatus === 'sending'
                    ? 'دا نحفظ كلامج...'
                    : submissionStatus === 'error'
                    ? 'حاولي مرة ثانية'
                    : 'خليها هنا'}
                </button>
                <p
                  aria-live="polite"
                  className={submissionStatus === 'error'
                    ? 'font-body text-xs text-crimson'
                    : 'font-body text-xs text-ink-soft'}
                >
                  {submissionStatus === 'error'
                    ? errorMessage
                    : submissionStatus === 'sending'
                    ? 'لحظة، دا تنحفظ رسالتج...'
                    : 'كلامج ينحفظ بقاعدة البيانات حتى أرجع أقراه، وما يظهر للزوار.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-deep/8 border border-gold/40 p-6 text-center">
              <p className="ar-quote text-xl text-emerald-deep">
                وصلت رسالتج وانحفظت يا ريومة
              </p>
              <p className="mt-3 font-body text-sm text-ink-soft">
                «{reply.trim()}»
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
