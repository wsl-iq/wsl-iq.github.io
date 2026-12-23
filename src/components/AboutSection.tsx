import { Monitor, Globe, Smartphone, Layers } from 'lucide-react';
import { ABOUT_DOMAINS, type AboutDomain } from '../data/portfolio';

const DOMAIN_ICONS: Record<AboutDomain['id'], typeof Monitor> = {
  desktop: Monitor,
  web: Globe,
  mobile: Smartphone,
  uxui: Layers,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#30352E] bg-[#111311] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#30352E] pb-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]" dir="ltr">
              02 · About
            </p>
            <h2 className="reveal-mask text-3xl font-bold text-[#F2F1EB] sm:text-4xl lg:text-[2.75rem]">
              من أنا؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92958C] sm:text-base">
            تركيز مستمر على بناء برمجيات واضحة، منظمة، وعملية تجمع بين دقة الهندسة وسلاسة الاستخدام.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Layout */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Identity Narrative */}
          <div className="reveal-card flex flex-col justify-between rounded-2xl border border-[#30352E] bg-[#191D19] p-7 sm:p-10 lg:col-span-7">
            <div>
              <h3 className="mb-6 text-xl font-bold leading-snug text-[#F2F1EB] sm:text-2xl">
                محمد الباقر — هندسة البرمجيات بوضوح وتفاصيل مدروسة
              </h3>
              <p className="text-base leading-[2] text-[#C7C8BE] sm:text-[1.0625rem]">
                أنا محمد الباقر، مطور برمجيات مستقل، مهتم ببناء وتطوير الحلول البرمجية الحديثة. أعمل على تطوير تطبيقات الويب، وبرامج سطح المكتب، وتطبيقات الهواتف المحمولة، بالإضافة إلى أدوات المطورين والواجهات الرسومية وسطر الأوامر.
              </p>
              <p className="mt-5 text-base leading-[2] text-[#C7C8BE] sm:text-[1.0625rem]">
                أهتم ببناء برمجيات عملية، ذات بنية منظمة، وأداء جيد، وتجربة استخدام مدروسة.
              </p>
            </div>

            {/* Clean Architectural Strip (no pills, no fake stats) */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#30352E] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#92958C]">التخصص الرئيسي</p>
                <p className="font-en mt-1 text-sm font-semibold text-[#F2F1EB]" dir="ltr">
                  Full Software Scope
                </p>
              </div>
              <div>
                <p className="text-xs text-[#92958C]">نوع الواجهات</p>
                <p className="font-en mt-1 text-sm font-semibold text-[#F2F1EB]" dir="ltr">
                  GUI · CLI · Web · Mobile
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-[#92958C]">أسلوب العمل</p>
                <p className="mt-1 text-sm font-semibold text-[#B8D96B]">
                  بنية منظمة وأداء متوازن
                </p>
              </div>
            </div>
          </div>

          {/* Technical Visual Schematic Panel */}
          <div className="reveal-card arch-grid-fine relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#30352E] bg-[#191D19] p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center justify-between text-xs text-[#92958C]">
              <span>المجالات التقنية</span>
              <span className="font-en text-[#C7C8BE]" dir="ltr">
                Architecture Overview
              </span>
            </div>

            {/* Minimal Vector Architecture Diagram */}
            <div className="my-6 flex items-center justify-center">
              <svg
                viewBox="0 0 320 210"
                className="w-full max-w-[320px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Connecting structural lines */}
                <path
                  d="M160 105 L68 48 M160 105 L252 48 M160 105 L68 162 M160 105 L252 162"
                  stroke="#30352E"
                  strokeWidth="1.25"
                />
                <circle cx="160" cy="105" r="56" stroke="#30352E" strokeWidth="1" strokeDasharray="4 4" />

                {/* Corner Nodes */}
                <rect x="26" y="24" width="84" height="44" rx="8" fill="#111311" stroke="#30352E" />
                <text x="68" y="51" textAnchor="middle" fill="#C7C8BE" fontSize="11" fontFamily="Inter, sans-serif">
                  Web Apps
                </text>

                <rect x="210" y="24" width="84" height="44" rx="8" fill="#111311" stroke="#30352E" />
                <text x="252" y="51" textAnchor="middle" fill="#C7C8BE" fontSize="11" fontFamily="Inter, sans-serif">
                  Desktop
                </text>

                <rect x="26" y="142" width="84" height="44" rx="8" fill="#111311" stroke="#30352E" />
                <text x="68" y="169" textAnchor="middle" fill="#C7C8BE" fontSize="11" fontFamily="Inter, sans-serif">
                  Mobile
                </text>

                <rect x="210" y="142" width="84" height="44" rx="8" fill="#111311" stroke="#30352E" />
                <text x="252" y="169" textAnchor="middle" fill="#C7C8BE" fontSize="11" fontFamily="Inter, sans-serif">
                  GUI / CLI
                </text>

                {/* Central Core */}
                <polygon
                  points="160,72 188,88 188,122 160,138 132,122 132,88"
                  fill="#111311"
                  stroke="#B8D96B"
                  strokeWidth="1.5"
                />
                <text
                  x="160"
                  y="109"
                  textAnchor="middle"
                  fill="#B8D96B"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  UX / UI
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-[#92958C]">
              من منطق النظام الداخلي حتى أصغر تفاصيل الواجهة، تتكامل كل طبقة لتقديم منتج برمجي متماسك وسهل الاستخدام.
            </p>
          </div>
        </div>

        {/* 4 Domain Focus Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            return (
              <article
                key={domain.id}
                className="reveal-card spotlight-card rounded-2xl border border-[#30352E] bg-[#191D19] p-6 transition-colors hover:border-[#464E43]"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#30352E] bg-[#111311] text-[#B8D96B]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-en text-xs font-medium tabular-nums text-[#92958C]">
                    {domain.index}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#F2F1EB]">{domain.titleAr}</h3>
                <p className="font-en mt-1 text-xs text-[#92958C]" dir="ltr">
                  {domain.titleEn}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#C7C8BE]">{domain.summary}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
