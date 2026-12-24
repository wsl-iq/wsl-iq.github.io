import { lazy, Suspense, useEffect } from 'react';
import { X, ArrowUpLeft, ExternalLink, Github, Loader2 } from 'lucide-react';
import type { ProjectMeta } from '../data/projects';

const LazyTaeafiDemo = lazy(() => import('./projects/TaeafiDemo'));
const LazyPydbgDemo = lazy(() => import('./projects/PydbgDemo'));
const LazyIstpDemo = lazy(() => import('./projects/IstpDemo'));
const LazyPyExeDemo = lazy(() => import('./projects/PyExeDemo'));

interface ProjectShowcaseModalProps {
  project: ProjectMeta | null;
  onClose: () => void;
}

function renderLazyDemo(id: ProjectMeta['id']) {
  switch (id) {
    case 'taeafi':
      return <LazyTaeafiDemo />;
    case 'pydbg':
      return <LazyPydbgDemo />;
    case 'istp':
      return <LazyIstpDemo />;
    case 'pyexe':
      return <LazyPyExeDemo />;
  }
}

export default function ProjectShowcaseModal({ project, onClose }: ProjectShowcaseModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-moment-enter relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-10">
        {/* Modal Header */}
        <div className="mb-7 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <p className="font-en text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
              Project {project.index} · {project.titleEn}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl"
            >
              {project.titleAr}
            </h2>
            <p
              className="font-en mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]"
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

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المشروع"
            className="moment-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Summary + Highlights */}
        <div className="mb-7 grid gap-6 lg:grid-cols-12">
          <p className="text-sm leading-[1.95] text-[var(--accent-secondary)] sm:text-[0.95rem] lg:col-span-7">
            {project.summaryAr}
          </p>
          <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--accent-secondary)] sm:text-sm lg:col-span-5 lg:border-r lg:border-t-0 lg:pr-6 lg:pt-0">
            {project.highlightsAr.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Lazy-Loaded Interactive Demo (ONLY mounts when opened!) */}
        <Suspense
          fallback={
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm text-[var(--text-secondary)]">
              <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-primary)]" strokeWidth={1.75} />
              <span>جاري تحميل التجربة التفاعلية...</span>
            </div>
          }
        >
          {renderLazyDemo(project.id)}
        </Suspense>

        {/* Bottom Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="moment-press inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={2} />
                <span>فتح المشروع المباشر</span>
                <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="moment-press inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)]"
              >
                <Github className="h-4 w-4" strokeWidth={2} />
                <span>المستودع على GitHub</span>
                <ArrowUpLeft className="h-4 w-4" strokeWidth={2} />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="moment-press min-h-[44px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
