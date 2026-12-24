import { useEffect, useState } from 'react';
import { RotateCcw, Play, Pause, ShieldCheck, Sun, Moon } from 'lucide-react';
import { TAEAFI_PHRASES } from '../../data/projects';

const STORAGE_COUNT_KEY = 'taeafi_demo_tasbih_count';
const STORAGE_SECONDS_KEY = 'taeafi_demo_recovery_secs';

function formatElapsed(totalSeconds: number): string {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (days > 0) return `${days}d ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

export default function TaeafiDemo() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [target, setTarget] = useState<33 | 99 | 100>(33);
  const [count, setCount] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_COUNT_KEY));
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [rippleKey, setRippleKey] = useState(0);
  const [seconds, setSeconds] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_SECONDS_KEY));
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [running, setRunning] = useState(false);
  const [cardLight, setCardLight] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COUNT_KEY, String(count));
    } catch {
      // ignore
    }
  }, [count]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SECONDS_KEY, String(seconds));
    } catch {
      // ignore
    }
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const progress = Math.min((count % target === 0 && count > 0 ? target : count % target) / target, 1);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const handleTap = () => {
    setCount((prev) => prev + 1);
    setRippleKey((k) => k + 1);
    try {
      navigator.vibrate?.(10);
    } catch {
      // ignore
    }
  };

  const completedCycles = Math.floor(count / target);

  return (
    <div
      className={`flex h-full flex-col justify-between gap-5 rounded-2xl border p-5 transition-colors duration-300 sm:p-6 ${
        cardLight
          ? 'border-[#cfd6c9] bg-[#f4f6ef] text-[#171a16]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]'
      }`}
    >
      {/* Mini Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-3.5">
        <div className="flex items-center gap-2 text-xs font-medium">
          <ShieldCheck
            className={`h-4 w-4 shrink-0 ${cardLight ? 'text-[#3b5920]' : 'text-[var(--accent-primary)]'}`}
            strokeWidth={1.75}
          />
          <span className="opacity-80">بياناتك تبقى محلية على جهازك فقط</span>
        </div>

        <button
          type="button"
          onClick={() => setCardLight((prev) => !prev)}
          aria-label={cardLight ? 'تبديل المعاينة إلى الداكن' : 'تبديل المعاينة إلى الفاتح'}
          className={`moment-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-current/15 transition-colors ${
            cardLight ? 'bg-white text-[#171a16]' : 'bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
          }`}
        >
          {cardLight ? <Moon className="h-3.5 w-3.5" strokeWidth={1.75} /> : <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />}
        </button>
      </div>

      {/* Interactive Digital Tasbih */}
      <div className="flex flex-col items-center gap-4">
        {/* Phrase Selector */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {TAEAFI_PHRASES.map((phrase, idx) => {
            const active = idx === phraseIndex;
            return (
              <button
                key={phrase}
                type="button"
                onClick={() => setPhraseIndex(idx)}
                className={`moment-press rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  active
                    ? cardLight
                      ? 'border-[#3b5920] bg-[#3b5920] text-[#f5f5ef]'
                      : 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                    : 'border-current/15 bg-transparent opacity-75 hover:opacity-100'
                }`}
              >
                {phrase}
              </button>
            );
          })}
        </div>

        {/* Spring Ring Counter Button */}
        <div className="relative flex items-center justify-center">
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              aria-hidden="true"
              className={`animate-moment-ripple pointer-events-none absolute h-36 w-36 rounded-full border-2 ${
                cardLight ? 'border-[#3b5920]' : 'border-[var(--accent-primary)]'
              }`}
            />
          )}

          <button
            type="button"
            onClick={handleTap}
            aria-label={`تسبيح — العدد الحالي ${count}`}
            className="moment-press relative flex h-36 w-36 items-center justify-center rounded-full focus:outline-none"
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 136 136" aria-hidden="true">
              <circle
                cx="68"
                cy="68"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="6"
              />
              <circle
                cx="68"
                cy="68"
                r={radius}
                fill="none"
                stroke={cardLight ? '#3b5920' : 'var(--accent-primary)'}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>

            <span key={count} className="animate-moment-pop flex flex-col items-center">
              <span className="font-en text-3xl font-extrabold tabular-nums">{count}</span>
              <span className="mt-0.5 text-[11px] font-medium opacity-70">
                {TAEAFI_PHRASES[phraseIndex]}
              </span>
            </span>
          </button>
        </div>

        {/* Target Switch & Reset */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1">
            {([33, 99, 100] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTarget(t)}
                className={`moment-press font-en rounded-md border px-2 py-1 text-[11px] font-semibold tabular-nums ${
                  target === t
                    ? cardLight
                      ? 'border-[#3b5920] text-[#3b5920]'
                      : 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-current/15 opacity-65 hover:opacity-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <span className="text-[11px] opacity-70">
            الدورات: <span className="font-en tabular-nums font-semibold">{completedCycles}</span>
          </span>

          <button
            type="button"
            onClick={() => setCount(0)}
            className="moment-press inline-flex items-center gap-1 rounded-md border border-current/15 px-2.5 py-1 text-[11px] font-medium opacity-80 hover:opacity-100"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
            <span>تصفير</span>
          </button>
        </div>
      </div>

      {/* Live Local Recovery Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-current/12 bg-current/[0.03] px-4 py-3">
        <div>
          <p className="text-[11px] opacity-65">عداد التعافي المحلي (تجربة حية)</p>
          <p className="font-en mt-0.5 text-lg font-bold tabular-nums" dir="ltr">
            {formatElapsed(seconds)}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className={`moment-press inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              cardLight
                ? 'bg-[#3b5920] text-[#f5f5ef]'
                : 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
            }`}
          >
            {running ? <Pause className="h-3.5 w-3.5" strokeWidth={2} /> : <Play className="h-3.5 w-3.5" strokeWidth={2} />}
            <span>{running ? 'إيقاف' : 'تشغيل'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSeconds(0);
            }}
            aria-label="إعادة ضبط العداد"
            className="moment-press inline-flex h-9 w-9 items-center justify-center rounded-lg border border-current/15 opacity-80 hover:opacity-100"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}
