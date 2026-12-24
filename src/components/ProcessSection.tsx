import { useState } from 'react';
import { Search, Compass, Code, CheckCircle2, ChevronDown } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolio';

const STAGE_ICONS = [Search, Compass, Code, CheckCircle2];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = (activeIndex / (PROCESS_STAGES.length - 1)) * 100;
  const activeStage = PROCESS_STAGES[activeIndex];

  return (
    <section
      id="process"
      className="section-space relative border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 pb-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p
              className="font-en mb-3 text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]"
              dir="ltr"
            >
              Process
            </p>
            <h2 className="scroll-heading text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              كيف أعمل؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.85] text-[var(--text-secondary)] sm:text-base">
            منهجية واضحة من أربع مراحل مترابطة، تحول الفكرة الأولية إلى منتج برمجي منظم وجاهز للاستخدام.
          </p>
        </div>

        <div className="scroll-rule mb-12 h-px w-full bg-[var(--border-subtle)]" aria-hidden="true" />

        {/* Mobile Vertical Accordion (< lg) */}
        <div className="scroll-stagger-group flex flex-col gap-3 lg:hidden">
          {PROCESS_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const isOpen = idx === activeIndex;

            return (
              <div
                key={stage.id}
                className={`scroll-stagger-item overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-right"
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isOpen
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="flex flex-col text-right">
                      <span className="text-base font-bold text-[var(--text-primary)]">
                        {stage.titleAr}
                      </span>
                      <span className="font-en text-xs text-[var(--text-secondary)]" dir="ltr">
                        {stage.titleEn}
                      </span>
                    </span>
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--border-subtle)] px-5 pb-5 pt-4">
                      <p className="text-sm leading-[1.85] text-[var(--accent-secondary)]">
                        {stage.descriptionAr}
                      </p>
                      <p className="mt-3 text-xs leading-[1.85] text-[var(--text-secondary)]">
                        {stage.detailAr}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Interactive Timeline + Rail Indicator Dot (>= lg) */}
        <div className="relative hidden lg:block">
          <div
            className="pointer-events-none absolute inset-x-12 top-8 h-[2px] overflow-visible rounded-full bg-[var(--border-subtle)]"
            aria-hidden="true"
          >
            <div className="process-scrub-rail absolute inset-0 origin-right rounded-full bg-[var(--accent-primary)]/40" />
            <div
              className="relative h-full origin-right rounded-full bg-[var(--accent-primary)] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%`, marginRight: 0, marginLeft: 'auto' }}
            />
            {/* Moving Active Stage Dot */}
            <span
              className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-primary)] shadow-md transition-[right] duration-500 ease-out"
              style={{ right: `${progressPercent}%` }}
            />
          </div>

          <div className="scroll-stagger-group grid grid-cols-4 gap-6">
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
                  className="scroll-stagger-item moment-press group relative flex flex-col items-start text-right focus:outline-none"
                >
                  <div className="relative z-10 mb-5 flex w-full flex-col items-start">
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
                  </div>

                  <div
                    className={`w-full rounded-2xl border p-6 transition-colors duration-200 ${
                      isActive
                        ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 group-hover:border-[var(--border-hover)] group-hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <p className="font-en mb-2 text-xs text-[var(--text-secondary)]" dir="ltr">
                      {stage.titleEn}
                    </p>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {stage.titleAr}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[var(--accent-secondary)]">
                      {stage.descriptionAr}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="scroll-stagger-group mt-8">
            <div className="scroll-stagger-item flex items-center justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-8">
              <div>
                <p className="font-en text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
                  {activeStage.titleEn}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                  {activeStage.titleAr}: نظرة أعمق
                </h3>
                <p className="mt-2 max-w-3xl text-base leading-[1.85] text-[var(--accent-secondary)]">
                  {activeStage.detailAr}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
                  }
                  className="moment-press min-h-[44px] whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--accent-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                >
                  السابق
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)}
                  className="moment-press min-h-[44px] whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  المرحلة التالية
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
