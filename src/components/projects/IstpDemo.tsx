import { useState } from 'react';
import { Activity, ArrowLeftRight } from 'lucide-react';
import { ISTP_METRICS } from '../../data/projects';

export default function IstpDemo() {
  const [activeMetricIdx, setActiveMetricIdx] = useState(0);
  const [mbps, setMbps] = useState(100);

  const activeMetric = ISTP_METRICS[activeMetricIdx];
  const mbPerSec = (mbps / 8).toFixed(2);

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
          <span>مؤشرات الفحص الـ 12 في ISTP</span>
        </span>
        <span className="font-en tabular-nums text-[var(--accent-primary)]" dir="ltr">
          {activeMetric.number} / 12
        </span>
      </div>

      {/* Interactive 12-Metric Selector Grid */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4" dir="ltr">
        {ISTP_METRICS.map((metric, idx) => {
          const isActive = idx === activeMetricIdx;
          return (
            <button
              key={metric.number}
              type="button"
              onClick={() => setActiveMetricIdx(idx)}
              aria-pressed={isActive}
              className={`moment-press flex flex-col items-start rounded-lg border px-2.5 py-2 text-left ${
                isActive
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="font-en text-[10px] tabular-nums opacity-65">{metric.number}</span>
              <span className="font-en mt-0.5 w-full truncate text-[11px] font-semibold">
                {metric.key}
              </span>
            </button>
          );
        })}
      </div>

      {/* Focused Metric Detail Card */}
      <div
        key={activeMetric.number}
        className="animate-moment-enter rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">{activeMetric.labelAr}</p>
            <p className="font-en text-xs text-[var(--text-secondary)]" dir="ltr">
              {activeMetric.key}
            </p>
          </div>
          <span className="font-code text-xs font-semibold text-[var(--accent-primary)]" dir="ltr">
            {activeMetric.unit}
          </span>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[var(--accent-secondary)]">
          {activeMetric.descriptionAr}
        </p>
      </div>

      {/* Real Mbps ↔ MB/s Converter */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-4">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={1.75} />
            <span>محوّل السرعة الفعلي</span>
          </span>
          <span className="font-en text-[11px] text-[var(--text-secondary)]" dir="ltr">
            MB/s = Mbps ÷ 8
          </span>
        </div>

        <input
          type="range"
          min={1}
          max={1000}
          step={1}
          value={mbps}
          onChange={(e) => setMbps(Number(e.target.value))}
          aria-label="السرعة بوحدة Mbps"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--border-subtle)] accent-[var(--accent-primary)]"
          dir="ltr"
        />

        <div className="mt-3 grid grid-cols-2 gap-3 text-center" dir="ltr">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2">
            <p className="font-en text-lg font-extrabold tabular-nums text-[var(--text-primary)]">
              {mbps}
            </p>
            <p className="font-en text-[11px] text-[var(--text-secondary)]">Mbps</p>
          </div>
          <div className="rounded-lg border border-[var(--accent-primary)]/50 bg-[var(--bg-primary)] px-3 py-2">
            <p className="font-en text-lg font-extrabold tabular-nums text-[var(--accent-primary)]">
              {mbPerSec}
            </p>
            <p className="font-en text-[11px] text-[var(--text-secondary)]">MB/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
