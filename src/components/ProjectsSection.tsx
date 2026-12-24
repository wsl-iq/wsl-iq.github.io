import { useState } from 'react';
import {
  ArrowUpLeft,
  ExternalLink,
  Github,
  HeartHandshake,
  FileSearch,
  Gauge,
  Package,
} from 'lucide-react';
import {
  GITHUB_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectMeta,
} from '../data/projects';
import ProjectShowcaseModal from './ProjectShowcaseModal';

const PROJECT_ICONS: Record<ProjectMeta['id'], typeof HeartHandshake> = {
  taeafi: HeartHandshake,
  pydbg: FileSearch,
  istp: Gauge,
  pyexe: Package,
};

function ProjectVisualPreview({ id }: { id: ProjectMeta['id'] }) {
  if (id === 'taeafi') {
    return (
      <svg viewBox="0 0 320 120" className="h-[108px] w-full" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="319" height="119" rx="10" fill="var(--bg-primary)" stroke="var(--border-subtle)" />
        <circle cx="88" cy="60" r="36" stroke="var(--border-subtle)" strokeWidth="5" />
        <path d="M88 24 A36 36 0 1 1 56 76" stroke="var(--accent-primary)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="88" cy="60" r="14" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.2" />
        <rect x="150" y="34" width="122" height="10" rx="5" fill="var(--bg-elevated)" />
        <rect x="150" y="34" width="84" height="10" rx="5" fill="var(--accent-primary)" fillOpacity="0.65" />
        <rect x="150" y="56" width="96" height="8" rx="4" fill="var(--border-subtle)" />
        <rect x="150" y="74" width="60" height="8" rx="4" fill="var(--border-subtle)" opacity="0.6" />
        <circle cx="272" cy="78" r="10" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
        <path d="M272 72 A6 6 0 0 1 272 84 Z" fill="var(--accent-primary)" fillOpacity="0.7" />
      </svg>
    );
  }
  if (id === 'pydbg') {
    return (
      <svg viewBox="0 0 320 120" className="h-[108px] w-full" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="319" height="119" rx="10" fill="var(--bg-primary)" stroke="var(--border-subtle)" />
        <rect x="16" y="16" width="288" height="18" rx="4" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
        <circle cx="28" cy="25" r="2.5" fill="var(--accent-primary)" />
        <circle cx="38" cy="25" r="2.5" fill="var(--border-hover)" />
        <rect x="52" y="22" width="68" height="6" rx="3" fill="var(--border-subtle)" />
        {[44, 62, 80, 96].map((y, idx) => (
          <g key={y}>
            <rect x="18" y={y} width="26" height="9" rx="2" fill="var(--accent-soft)" />
            <rect x="54" y={y} width={idx === 1 ? 104 : 76} height="9" rx="2" fill={idx === 1 ? 'var(--accent-primary)' : 'var(--bg-elevated)'} fillOpacity={idx === 1 ? 0.5 : 1} />
            <rect x={idx === 1 ? 168 : 140} y={y} width="48" height="9" rx="2" fill="var(--border-subtle)" opacity="0.75" />
            <rect x="234" y={y} width="64" height="9" rx="2" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          </g>
        ))}
      </svg>
    );
  }
  if (id === 'istp') {
    return (
      <svg viewBox="0 0 320 120" className="h-[108px] w-full" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="319" height="119" rx="10" fill="var(--bg-primary)" stroke="var(--border-subtle)" />
        <path d="M56 88 A44 44 0 0 1 144 88" stroke="var(--border-subtle)" strokeWidth="7" strokeLinecap="round" />
        <path d="M56 88 A44 44 0 0 1 132 58" stroke="var(--accent-primary)" strokeWidth="7" strokeLinecap="round" />
        <line x1="100" y1="88" x2="128" y2="62" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="88" r="5" fill="var(--accent-primary)" />
        {[34, 58, 82].map((y, idx) => (
          <g key={y}>
            <rect x="172" y={y} width="124" height="8" rx="4" fill="var(--bg-elevated)" />
            <rect
              x="172"
              y={y}
              width={[102, 74, 48][idx]}
              height="8"
              rx="4"
              fill={idx === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
              fillOpacity={idx === 0 ? 0.85 : 0.45}
            />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 120" className="h-[108px] w-full" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="319" height="119" rx="10" fill="var(--bg-primary)" stroke="var(--border-subtle)" />
      <rect x="16" y="16" width="288" height="44" rx="7" fill="var(--bg-code)" stroke="var(--border-subtle)" />
      <path d="M30 31 L38 37 L30 43" stroke="var(--accent-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="46" y="34" width="136" height="6" rx="3" fill="var(--accent-primary)" fillOpacity="0.6" />
      <rect x="190" y="34" width="44" height="6" rx="3" fill="var(--accent-secondary)" fillOpacity="0.35" />
      {[20, 114, 208].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="74" width="84" height="28" rx="6" fill="var(--bg-secondary)" stroke={idx === 0 ? 'var(--accent-primary)' : 'var(--border-subtle)'} strokeOpacity={idx === 0 ? 0.65 : 1} />
          <rect x={x + 12} y="85" width="36" height="6" rx="3" fill="var(--border-subtle)" />
          <rect x={x + 56} y="82" width="18" height="12" rx="6" fill={idx === 0 ? 'var(--accent-primary)' : 'var(--border-hover)'} fillOpacity={idx === 0 ? 0.8 : 0.45} />
        </g>
      ))}
    </svg>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [openedProject, setOpenedProject] = useState<ProjectMeta | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? GITHUB_PROJECTS
      : GITHUB_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="section-space relative border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading + Hairline Reveal */}
        <div className="mb-12 flex flex-col gap-6 pb-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-3 text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]" dir="ltr">
              Projects
            </p>
            <h2 className="scroll-heading text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              مشاريعي على GitHub
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-[1.85] text-[var(--text-secondary)] sm:text-base">
              اضغط على أي مشروع لفتح التفاصيل والتجربة التفاعلية الخاصة به — دون إثقال الصفحة الرئيسية.
            </p>
          </div>

          {/* Functional Segmented Filter */}
          <div
            role="tablist"
            aria-label="تصفية المشاريع"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`moment-press min-h-[44px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold sm:min-h-[38px] sm:py-1.5 ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="scroll-rule mb-12 h-px w-full bg-[var(--border-subtle)]"
          aria-hidden="true"
        />

        {/* Compact, Blazing-Fast 2x2 Project Cards */}
        <div className="scroll-stagger-group grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const Icon = PROJECT_ICONS[project.id];
            const directHref = project.liveUrl ?? project.repoUrl ?? '#';

            return (
              <article
                key={project.id}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                }}
                className="scroll-stagger-item spotlight-card animated-border group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 transition-colors hover:border-[var(--border-hover)] sm:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)] transition-colors group-hover:border-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="font-en text-xs font-medium text-[var(--text-secondary)]" dir="ltr">
                      {project.category === 'pwa'
                        ? 'PWA'
                        : project.category === 'python'
                          ? 'Python Tool'
                          : project.category === 'networking'
                            ? 'Networking'
                            : 'Desktop'}
                    </span>
                  </div>

                  {/* Stylized lightweight mockup preview */}
                  <div className="mb-6 overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.015]">
                    <ProjectVisualPreview id={project.id} />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {project.titleAr}
                  </h3>
                  <p className="font-en mt-1 text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
                    {project.titleEn}
                  </p>

                  <p className="mt-4 line-clamp-3 text-sm leading-[1.9] text-[var(--accent-secondary)]">
                    {project.summaryAr}
                  </p>

                  {/* Quiet unboxed metadata line */}
                  <p
                    className="font-en mt-5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]"
                    dir="ltr"
                  >
                    {project.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true" className="text-[var(--border-hover)]">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </p>
                </div>

                {/* Actions Row: Primary button opens on-demand interactive modal */}
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => setOpenedProject(project)}
                    className="moment-press inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)] sm:text-sm"
                  >
                    <span>عرض المشروع وتجربته</span>
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
                  </button>

                  <a
                    href={directHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.liveUrl ? `فتح ${project.titleEn}` : `فتح مستودع ${project.titleEn}`}
                    className="moment-press inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {project.liveUrl ? (
                      <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <Github className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* On-Demand Lazy Interactive Modal */}
      <ProjectShowcaseModal
        project={openedProject}
        onClose={() => setOpenedProject(null)}
      />
    </section>
  );
}
