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
      className="relative border-b border-[#30352E] bg-[#191D19]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#30352E] pb-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]" dir="ltr">
              05 · Development Philosophy
            </p>
            <h2 className="reveal-mask text-3xl font-bold text-[#F2F1EB] sm:text-4xl lg:text-[2.75rem]">
              كيف أعمل؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92958C] sm:text-base">
            منهجية واضحة من أربع مراحل مترابطة، تحول الفكرة الأولية إلى منتج برمجي منظم وجاهز للاستخدام.
          </p>
        </div>

        {/* Interactive Timeline Container */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            className="pointer-events-none absolute inset-x-12 top-8 hidden h-[1px] bg-[#30352E] lg:block"
            aria-hidden="true"
          >
            <div
              className="h-full origin-right bg-[#B8D96B] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%`, marginRight: 0, marginLeft: 'auto' }}
            />
          </div>

          {/* Stages Grid */}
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
                  {/* Node Circle */}
                  <div className="relative z-10 mb-5 flex w-full items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'border-[#B8D96B] bg-[#B8D96B] text-[#111311]'
                          : isCompleted
                            ? 'border-[#B8D96B]/60 bg-[#191D19] text-[#B8D96B]'
                            : 'border-[#30352E] bg-[#191D19] text-[#C7C8BE] group-hover:border-[#464E43] group-hover:text-[#F2F1EB]'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>

                    {/* Mobile Heading beside node */}
                    <div className="flex flex-col lg:hidden">
                      <span className="font-en text-xs font-semibold tabular-nums text-[#B8D96B]">
                        {stage.number}
                      </span>
                      <h3 className="text-lg font-bold text-[#F2F1EB]">{stage.titleAr}</h3>
                    </div>
                  </div>

                  {/* Stage Card Body */}
                  <div
                    className={`w-full rounded-2xl border p-6 transition-colors duration-200 ${
                      isActive
                        ? 'border-[#B8D96B]/70 bg-[#191D19]'
                        : 'border-[#30352E] bg-[#191D19]/50 group-hover:border-[#464E43] group-hover:bg-[#191D19]'
                    }`}
                  >
                    <div className="mb-3 hidden items-center justify-between lg:flex">
                      <span className="font-en text-xs font-semibold tabular-nums text-[#B8D96B]">
                        {stage.number}
                      </span>
                      <span className="font-en text-xs text-[#92958C]" dir="ltr">
                        {stage.titleEn}
                      </span>
                    </div>

                    <h3 className="hidden text-xl font-bold text-[#F2F1EB] lg:block">
                      {stage.titleAr}
                    </h3>
                    <p className="font-en mb-2 text-xs text-[#92958C] lg:hidden" dir="ltr">
                      {stage.titleEn}
                    </p>
                    <p className="mt-2 text-sm leading-[1.85] text-[#C7C8BE]">
                      {stage.descriptionAr}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Focused Detail Panel */}
          <div className="reveal-card mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#30352E] bg-[#111311] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-en text-xs font-medium text-[#B8D96B]" dir="ltr">
                Stage {activeStage.number} — {activeStage.titleEn}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#F2F1EB] sm:text-xl">
                {activeStage.titleAr}: نظرة أعمق
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#C7C8BE] sm:text-base">
                {activeStage.detailAr}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
                }
                className="min-h-[42px] whitespace-nowrap rounded-lg border border-[#30352E] bg-[#191D19] px-4 py-2 text-xs font-medium text-[#C7C8BE] transition-colors hover:border-[#B8D96B] hover:text-[#F2F1EB]"
              >
                السابق
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)}
                className="min-h-[42px] whitespace-nowrap rounded-lg bg-[#B8D96B] px-4 py-2 text-xs font-bold text-[#111311] transition-colors hover:bg-[#c8e484]"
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
