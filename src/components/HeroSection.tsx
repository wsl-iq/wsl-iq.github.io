import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpLeft, MessageCircle } from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import { HERO_ROLES, MARQUEE_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../config/site';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setRoleVisible(false);
      window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
        setRoleVisible(true);
      }, 260);
    }, 3400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#30352E] pt-20 lg:pt-24"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="arch-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#111311] to-transparent"
        aria-hidden="true"
      />

      {/* Main Split Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
        {/* Right Column in RTL: Typography & Actions */}
        <div className="flex flex-col items-start text-right lg:col-span-6 xl:col-span-7">
          {/* Quiet unboxed kicker */}
          <p className="hero-stagger mb-5 flex items-center gap-2 text-xs font-medium text-[#C7C8BE] sm:text-sm">
            <span className="font-en tracking-wide text-[#B8D96B]">Portfolio 2027</span>
            <span aria-hidden="true" className="text-[#30352E]">·</span>
            <span>تطوير برمجيات مستقل</span>
          </p>

          {/* Main Arabic Heading with Mask Reveal */}
          <h1 className="w-full text-[clamp(2.35rem,5.2vw,4.35rem)] font-extrabold leading-[1.18] tracking-tight text-[#F2F1EB]">
            <span className="mask-line">
              <span className="hero-mask block">مرحباً، أنا</span>
            </span>
            <span className="mask-line">
              <span className="hero-mask block text-[#B8D96B]">محمد الباقر</span>
            </span>
          </h1>

          {/* Animated Professional Title */}
          <div className="hero-stagger mt-5 flex min-h-[2.25rem] items-center gap-3">
            <span className="h-[1.5px] w-7 shrink-0 bg-[#B8D96B]" aria-hidden="true" />
            <p
              className={`text-lg font-semibold text-[#F2F1EB] transition-all duration-300 sm:text-xl ${
                roleVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
              aria-live="polite"
            >
              {HERO_ROLES[roleIndex]}
            </p>
          </div>

          {/* Primary Arabic Introduction */}
          <p className="hero-stagger mt-6 max-w-2xl text-base leading-[1.9] text-[#C7C8BE] sm:text-[1.0625rem]">
            أعمل على تصميم وتطوير الحلول البرمجية، من تطبيقات الويب وبرامج سطح المكتب إلى تطبيقات الهواتف المحمولة، مع الاهتمام بالتفاصيل وتجربة المستخدم.
          </p>

          {/* Secondary English Identity Statement */}
          <p
            dir="ltr"
            lang="en"
            className="hero-stagger font-en mt-5 max-w-xl border-t border-[#30352E] pt-4 text-left text-xs leading-relaxed text-[#92958C] sm:text-[0.8125rem]"
          >
            {SITE_CONFIG.owner.englishStatement}
          </p>

          {/* Primary Actions */}
          <div className="hero-stagger mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#B8D96B] px-6 py-3 text-sm font-bold text-[#111311] transition-colors hover:bg-[#c8e484]"
            >
              <span>اكتشف أعمالي</span>
              <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#30352E] bg-[#191D19] px-6 py-3 text-sm font-semibold text-[#F2F1EB] transition-colors hover:border-[#B8D96B] hover:text-[#B8D96B]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>احجز مشروعك</span>
            </button>
          </div>
        </div>

        {/* Left Column in RTL: Interactive 3D Centerpiece */}
        <div className="hero-visual relative flex items-center justify-center lg:col-span-6 xl:col-span-5">
          <HeroScene3D />
        </div>
      </div>

      {/* Bottom Scroll Cue + Editorial Marquee Strip */}
      <div className="relative z-10 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-4 sm:px-8">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#92958C] transition-colors hover:text-[#B8D96B]"
          >
            <ArrowDown
              className="animate-scroll-nudge h-4 w-4 text-[#B8D96B]"
              strokeWidth={1.75}
            />
            <span>تصفح المزيد</span>
          </a>

          <span className="font-en hidden text-xs text-[#92958C] sm:inline" dir="ltr">
            Desktop · Web · Mobile · UX/UI
          </span>
        </div>

        {/* Subtle Editorial Discipline Ribbon */}
        <div
          className="overflow-hidden border-t border-[#30352E] bg-[#191D19]/70 py-3"
          aria-hidden="true"
        >
          <div className="animate-marquee-rtl flex items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-en flex shrink-0 items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-[#92958C]"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-[#B8D96B]/60" />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
