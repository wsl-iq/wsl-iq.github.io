import { useState } from 'react';
import { Search, Compass, Code, CheckCircle2 } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolio';

const STAGE_ICONS = [Search, Compass, Code, CheckCircle2];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = (activeIndex / (PROCESS_STAGES.length - 1)) * 100;
  const activeStage = PROCESS_STAGES[activeIndex];

  return (
    <section
      id="process"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-2 text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
              05 · Development Philosophy
            </p>
            <h2 className="reveal-mask text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              كيف أعمل؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            منهجية واضحة من أربع مراحل مترابطة، تحول الفكرة الأولية إلى منتج برمجي منظم وجاهز للاستخدام.
          </p>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute inset-x-12 top-8 hidden h-[1px] bg-[var(--border-subtle)] lg:block"
            aria-hidden="true"
          >
            <div
              className="h-full origin-right bg-[var(--accent-primary)] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%`, marginRight: 0, marginLeft: 'auto' }}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isActive = idx === activeIndex;
              const isCompleted = idx <= activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="reveal-card group relative flex flex-col items-start text-right focus:outline-none"
                >
                  <div className="relative z-10 mb-5 flex w-full items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                          : isCompleted
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)] group-hover:border-[var(--border-hover)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>

                    <div className="flex flex-col lg:hidden">
                      <span className="font-en text-xs font-semibold tabular-nums text-[var(--accent-primary)]">
                        {stage.number}
                      </span>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{stage.titleAr}</h3>
                    </div>
                  </div>

                  <div
                    className={`w-full rounded-2xl border p-6 transition-colors duration-200 ${
                      isActive
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 group-hover:border-[var(--border-hover)] group-hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <div className="mb-3 hidden items-center justify-between lg:flex">
                      <span className="font-en text-xs font-semibold tabular-nums text-[var(--accent-primary)]">
                        {stage.number}
                      </span>
                      <span className="font-en text-xs text-[var(--text-secondary)]" dir="ltr">
                        {stage.titleEn}
                      </span>
                    </div>

                    <h3 className="hidden text-xl font-bold text-[var(--text-primary)] lg:block">
                      {stage.titleAr}
                    </h3>
                    <p className="font-en mb-2 text-xs text-[var(--text-secondary)] lg:hidden" dir="ltr">
                      {stage.titleEn}
                    </p>
                    <p className="mt-2 text-sm leading-[1.85] text-[var(--accent-secondary)]">
                      {stage.descriptionAr}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="reveal-card mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-en text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
                Stage {activeStage.number} — {activeStage.titleEn}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                {activeStage.titleAr}: نظرة أعمق
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--accent-secondary)] sm:text-base">
                {activeStage.detailAr}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
                }
                className="min-h-[42px] whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--accent-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
              >
                السابق
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)}
                className="min-h-[42px] whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                المرحلة التالية
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
