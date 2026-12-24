import { useState } from 'react';
import { Monitor, Globe, Smartphone, Layers } from 'lucide-react';
import { ABOUT_DOMAINS, type AboutDomain } from '../data/portfolio';
import aboutEmblemImg from '../assets/images/about_emblem_1798125391264.jpg';

const DOMAIN_ICONS: Record<AboutDomain['id'], typeof Monitor> = {
  desktop: Monitor,
  web: Globe,
  mobile: Smartphone,
  uxui: Layers,
};

type NodeId = 'web' | 'desktop' | 'mobile' | 'cli' | 'uxui';

const ARCH_NODE_INFO: Record<NodeId, { label: string; desc: string }> = {
  web: {
    label: 'Web Apps',
    desc: 'تطبيقات ويب سريعة ومتجاوبة بهيكلية نظيفة وتجربة سلسة عبر جميع الشاشات.',
  },
  desktop: {
    label: 'Desktop',
    desc: 'برامج سطح مكتب عملية ومستقرة تخدم الإنتاجية وسير العمل اليومي.',
  },
  mobile: {
    label: 'Mobile',
    desc: 'تطبيقات هواتف ذكية بسيطة وسريعة الاستجابة تركز على احتياج المستخدم الفعلي.',
  },
  cli: {
    label: 'GUI / CLI',
    desc: 'أدوات سطر أوامر وواجهات رسومية للمطورين لأتمتة المهام وتحليل البيانات.',
  },
  uxui: {
    label: 'UX / UI',
    desc: 'المحور الذي يربط جميع الطبقات بتجربة استخدام واضحة ومتناسقة بصرياً.',
  },
};

export default function AboutSection() {
  const [activeNode, setActiveNode] = useState<NodeId>('uxui');
  return (
    <section
      id="about"
      className="section-space relative border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col gap-4 pb-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-3 text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]" dir="ltr">
              About
            </p>
            <h2 className="scroll-heading text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              من أنا؟
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.85] text-[var(--text-secondary)] sm:text-base">
            تركيز مستمر على بناء برمجيات واضحة، منظمة، وعملية تجمع بين دقة الهندسة وسلاسة الاستخدام.
          </p>
        </div>

        <div className="scroll-rule mb-12 h-px w-full bg-[var(--border-subtle)]" aria-hidden="true" />

        {/* Asymmetric Editorial Bento Layout */}
        <div className="scroll-stagger-group grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Identity Narrative — free of repeated name/title boilerplate */}
          <div className="scroll-stagger-item flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 sm:p-10 lg:col-span-7">
            <div>
              <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#181C18] sm:h-24 sm:w-24">
                  <img
                    src={aboutEmblemImg}
                    alt="شعار هندسي يمثل الهوية البرمجية لمحمد الباقر"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
                  هندسة البرمجيات بوضوح وتفاصيل مدروسة
                </h3>
              </div>
              <p className="text-base leading-[1.85] text-[var(--accent-secondary)] sm:text-[1.0625rem]">
                أعمل على بناء وتطوير الحلول البرمجية الحديثة؛ من تطبيقات الويب وبرامج سطح المكتب إلى تطبيقات الهواتف المحمولة، بالإضافة إلى أدوات المطورين والواجهات الرسومية وسطر الأوامر.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-[var(--accent-secondary)] sm:text-[1.0625rem]">
                أهتم ببناء برمجيات عملية، ذات بنية منظمة، وأداء متوازن، وتجربة استخدام مدروسة.
              </p>
            </div>

            {/* Clean Architectural Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">النطاق التقني</p>
                <p className="font-en mt-1 text-sm font-semibold text-[var(--text-primary)]" dir="ltr">
                  Full Software Scope
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--text-secondary)]">نوع الواجهات</p>
                <p className="font-en mt-1 text-sm font-semibold text-[var(--text-primary)]" dir="ltr">
                  GUI · CLI · Web · Mobile
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-[var(--text-secondary)]">أسلوب التنفيذ</p>
                <p className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                  بنية منظمة وأداء متوازن
                </p>
              </div>
            </div>
          </div>

          {/* Technical Visual Schematic Panel */}
          <div className="scroll-stagger-item arch-grid-fine relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span>المجالات التقنية</span>
              <span className="font-en text-[var(--accent-secondary)]" dir="ltr">
                Architecture Overview
              </span>
            </div>

            {/* Interactive Theme-Aware Vector Architecture Diagram */}
            <div className="my-6 flex items-center justify-center">
              <svg
                viewBox="0 0 320 210"
                className="w-full max-w-[320px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="مخطط تفاعلي للمجالات التقنية"
              >
                <path
                  d="M160 105 L68 48"
                  stroke={activeNode === 'web' ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={activeNode === 'web' ? '2' : '1.25'}
                />
                <path
                  d="M160 105 L252 48"
                  stroke={activeNode === 'desktop' ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={activeNode === 'desktop' ? '2' : '1.25'}
                />
                <path
                  d="M160 105 L68 162"
                  stroke={activeNode === 'mobile' ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={activeNode === 'mobile' ? '2' : '1.25'}
                />
                <path
                  d="M160 105 L252 162"
                  stroke={activeNode === 'cli' ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={activeNode === 'cli' ? '2' : '1.25'}
                />
                <circle
                  cx="160"
                  cy="105"
                  r="56"
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {(
                  [
                    { id: 'web' as NodeId, x: 26, y: 24, tx: 68, ty: 51 },
                    { id: 'desktop' as NodeId, x: 210, y: 24, tx: 252, ty: 51 },
                    { id: 'mobile' as NodeId, x: 26, y: 142, tx: 68, ty: 169 },
                    { id: 'cli' as NodeId, x: 210, y: 142, tx: 252, ty: 169 },
                  ]
                ).map((node) => {
                  const isActive = activeNode === node.id;
                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveNode(node.id)}
                      onFocus={() => setActiveNode(node.id)}
                      onClick={() => setActiveNode(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveNode(node.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                      style={{
                        transform: isActive ? 'scale(1.06)' : 'scale(1)',
                        transformOrigin: `${node.tx}px ${node.ty - 5}px`,
                        transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width="84"
                        height="44"
                        rx="8"
                        fill={isActive ? 'var(--accent-soft)' : 'var(--bg-primary)'}
                        stroke={isActive ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                        strokeWidth={isActive ? '1.6' : '1'}
                      />
                      <text
                        x={node.tx}
                        y={node.ty}
                        textAnchor="middle"
                        fill={isActive ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
                        fontSize="11"
                        fontWeight={isActive ? '600' : '500'}
                        fontFamily="Inter, sans-serif"
                      >
                        {ARCH_NODE_INFO[node.id].label}
                      </text>
                    </g>
                  );
                })}

                <g
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveNode('uxui')}
                  onFocus={() => setActiveNode('uxui')}
                  onClick={() => setActiveNode('uxui')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNode('uxui');
                    }
                  }}
                  className="cursor-pointer outline-none"
                  style={{
                    transform: activeNode === 'uxui' ? 'scale(1.08)' : 'scale(1)',
                    transformOrigin: '160px 105px',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <polygon
                    points="160,72 188,88 188,122 160,138 132,122 132,88"
                    fill={activeNode === 'uxui' ? 'var(--accent-soft)' : 'var(--bg-primary)'}
                    stroke="var(--accent-primary)"
                    strokeWidth={activeNode === 'uxui' ? '2' : '1.4'}
                  />
                  <text
                    x="160"
                    y="109"
                    textAnchor="middle"
                    fill="var(--accent-primary)"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    UX / UI
                  </text>
                </g>
              </svg>
            </div>

            <div className="min-h-[4.25rem] border-t border-[var(--border-subtle)] pt-4">
              <p className="font-en text-xs font-semibold text-[var(--accent-primary)]" dir="ltr">
                {ARCH_NODE_INFO[activeNode].label}
              </p>
              <p
                key={activeNode}
                className="animate-moment-enter mt-1 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                {ARCH_NODE_INFO[activeNode].desc}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Domain Focus Cards */}
        <div className="scroll-stagger-group mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            return (
              <article
                key={domain.id}
                className="scroll-stagger-item spotlight-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--border-hover)]"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-en text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                    {domain.index}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{domain.titleAr}</h3>
                <p className="font-en mt-1 text-xs text-[var(--text-secondary)]" dir="ltr">
                  {domain.titleEn}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--accent-secondary)]">{domain.summary}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
