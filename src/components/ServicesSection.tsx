import type { MouseEvent } from 'react';
import { Globe, Smartphone, TerminalSquare, PenTool, ArrowUpLeft } from 'lucide-react';
import { SERVICES, type ProjectTypeOption, type ServiceItem } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectService: (projectType: ProjectTypeOption) => void;
}

const SERVICE_ICONS: Record<ServiceItem['visualKey'], typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  desktop: TerminalSquare,
  design: PenTool,
};

function ServiceGeometricVisual({ kind }: { kind: ServiceItem['visualKey'] }) {
  if (kind === 'web') {
    return (
      <svg viewBox="0 0 240 88" className="h-[72px] w-full" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="228" height="72" rx="8" stroke="#30352E" strokeWidth="1.2" fill="#111311" />
        <line x1="6" y1="26" x2="234" y2="26" stroke="#30352E" strokeWidth="1" />
        <circle cx="20" cy="17" r="2.5" fill="#B8D96B" />
        <circle cx="31" cy="17" r="2.5" fill="#30352E" />
        <circle cx="42" cy="17" r="2.5" fill="#30352E" />
        <rect x="20" y="38" width="124" height="28" rx="4" stroke="#30352E" fill="#191D19" />
        <rect x="156" y="38" width="64" height="11" rx="3" fill="#B8D96B" fillOpacity="0.32" />
        <rect x="156" y="55" width="48" height="11" rx="3" fill="#30352E" />
      </svg>
    );
  }
  if (kind === 'mobile') {
    return (
      <svg viewBox="0 0 240 88" className="h-[72px] w-full" fill="none" aria-hidden="true">
        <rect x="86" y="6" width="68" height="76" rx="10" stroke="#30352E" strokeWidth="1.2" fill="#111311" />
        <rect x="108" y="13" width="24" height="3.5" rx="1.75" fill="#30352E" />
        <rect x="96" y="25" width="48" height="20" rx="4" stroke="#B8D96B" strokeOpacity="0.65" fill="#191D19" />
        <rect x="96" y="51" width="21" height="18" rx="3" fill="#30352E" />
        <rect x="123" y="51" width="21" height="18" rx="3" fill="#B8D96B" fillOpacity="0.28" />
        <line x1="20" y1="44" x2="72" y2="44" stroke="#30352E" strokeDasharray="3 4" />
        <line x1="168" y1="44" x2="220" y2="44" stroke="#30352E" strokeDasharray="3 4" />
      </svg>
    );
  }
  if (kind === 'desktop') {
    return (
      <svg viewBox="0 0 240 88" className="h-[72px] w-full" fill="none" aria-hidden="true">
        <rect x="12" y="8" width="216" height="60" rx="7" stroke="#30352E" strokeWidth="1.2" fill="#111311" />
        <path d="M28 28 L38 35 L28 42" stroke="#B8D96B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="48" y1="41" x2="112" y2="41" stroke="#C7C8BE" strokeWidth="2" strokeOpacity="0.55" />
        <line x1="28" y1="53" x2="156" y2="53" stroke="#30352E" strokeWidth="2" />
        <rect x="88" y="74" width="64" height="5" rx="2.5" fill="#30352E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 88" className="h-[72px] w-full" fill="none" aria-hidden="true">
      <rect x="18" y="14" width="90" height="60" rx="7" stroke="#30352E" strokeWidth="1.2" fill="#111311" />
      <rect x="132" y="14" width="90" height="60" rx="7" stroke="#B8D96B" strokeOpacity="0.55" strokeWidth="1.2" fill="#191D19" />
      <circle cx="63" cy="44" r="16" stroke="#C7C8BE" strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="148" y="28" width="58" height="10" rx="3" fill="#B8D96B" fillOpacity="0.35" />
      <rect x="148" y="46" width="38" height="10" rx="3" fill="#30352E" />
      <path d="M108 44 H132" stroke="#B8D96B" strokeWidth="1.2" strokeDasharray="3 3" />
    </svg>
  );
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleCardMove = (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spot-x', `${x}px`);
    card.style.setProperty('--spot-y', `${y}px`);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;

    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = (0.5 - (y / rect.height)) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
  };

  const handleCardLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="services"
      className="relative border-b border-[#30352E] bg-[#191D19]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#30352E] pb-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]" dir="ltr">
              03 · Services
            </p>
            <h2 className="reveal-mask text-3xl font-bold text-[#F2F1EB] sm:text-4xl lg:text-[2.75rem]">
              ماذا أقدم؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92958C] sm:text-base">
            أربع خدمات برمجية متكاملة تغطي فكرتك من التصميم والتخطيط حتى التطبيق والتسليم. اختر أي خدمة لبدء طلب مشروعك مباشرة.
          </p>
        </div>

        {/* 4 Service Cards with 3D tilt hover & animated border */}
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.visualKey];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.projectTypeValue)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="reveal-card spotlight-card animated-border group flex w-full flex-col justify-between rounded-2xl border border-[#30352E] bg-[#191D19] p-7 text-right transition-[transform,border-color] duration-200 will-change-transform sm:p-8"
              >
                <div className="w-full">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#30352E] bg-[#111311] text-[#B8D96B] transition-colors group-hover:border-[#B8D96B]/60">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className="font-en text-sm font-semibold tabular-nums text-[#92958C] transition-colors group-hover:text-[#B8D96B]">
                      {service.index}
                    </span>
                  </div>

                  {/* Title & English Subtitle */}
                  <h3 className="text-xl font-bold text-[#F2F1EB] sm:text-2xl">
                    {service.titleAr}
                  </h3>
                  <p className="font-en mt-1 text-xs font-medium text-[#92958C]" dir="ltr">
                    {service.titleEn}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-[1.9] text-[#C7C8BE] sm:text-[0.95rem]">
                    {service.description}
                  </p>

                  {/* Minimalist geometric visual */}
                  <div className="mt-6 rounded-xl border border-[#30352E]/80 bg-[#111311]/70 p-4">
                    <ServiceGeometricVisual kind={service.visualKey} />
                  </div>
                </div>

                {/* Unboxed metadata footer & action affordance */}
                <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-3 border-t border-[#30352E] pt-5">
                  <p className="flex flex-wrap items-center gap-2 text-xs text-[#92958C]">
                    {service.capabilities.map((cap, idx) => (
                      <span key={cap} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true" className="text-[#30352E]">·</span>}
                        <span>{cap}</span>
                      </span>
                    ))}
                  </p>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#B8D96B]">
                    <span>اطلب هذه الخدمة</span>
                    <ArrowUpLeft
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
