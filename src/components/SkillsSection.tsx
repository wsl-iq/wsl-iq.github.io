import { useState } from 'react';
import { Code2, Copy, Check, Play, Terminal } from 'lucide-react';
import { SKILL_LANGUAGES, FOCUS_LABELS, type SkillLanguage } from '../data/portfolio';
import {
  DEFAULT_SYNTAX_THEME,
  getTokenColor,
  tokenizeCodeLine,
} from '../utils/syntaxHighlight';

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState<SkillLanguage['id']>('python');
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const activeLang = SKILL_LANGUAGES.find((l) => l.id === selectedId) ?? SKILL_LANGUAGES[0];
  const activeTheme = activeLang.syntaxTheme ?? DEFAULT_SYNTAX_THEME;

  const handleSelectLanguage = (id: SkillLanguage['id']) => {
    setSelectedId(id);
    setShowOutput(false);
    setCopied(false);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeLang.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="skills"
      className="section-space relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-4 pb-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-3 text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]" dir="ltr">
              Skills & Technologies
            </p>
            <h2 className="scroll-heading text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              المهارات والتقنيات
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.85] text-[var(--text-secondary)] sm:text-base">
            اللغات البرمجية الأساسية التي أعمل بها في تطوير الحلول العملية، بدون مبالغة أو نسب افتراضية.
          </p>
        </div>

        <div className="scroll-rule mb-12 h-px w-full bg-[var(--border-subtle)]" aria-hidden="true" />

        {/* Interactive Split: Language Cards + Terminal Code Inspector */}
        <div className="scroll-stagger-group grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {SKILL_LANGUAGES.map((lang) => {
              const isSelected = lang.id === selectedId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.id)}
                  aria-pressed={isSelected}
                  className={`scroll-stagger-item moment-press group flex w-full flex-col rounded-2xl border p-6 text-right transition-colors duration-200 ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 hover:border-[var(--border-hover)] hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-primary)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-secondary)] group-hover:text-[var(--accent-primary)]'
                        }`}
                      >
                        <Code2 className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div className="text-right">
                        <h3 className="font-en text-xl font-bold text-[var(--text-primary)]" dir="ltr">
                          {lang.name}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium transition-colors ${
                        isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isSelected ? 'مُختار' : 'عرض المثال'}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium text-[var(--accent-secondary)]">{lang.subtitleAr}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{lang.descriptionAr}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--accent-secondary)]" dir="ltr">
                    {lang.useCases.map((useCase, idx) => (
                      <span key={useCase} className="font-en inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true" className="text-[var(--border-hover)]">·</span>}
                        <span>{useCase}</span>
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Terminal-Inspired Code Inspector (always crisp dark code canvas for syntax contrast) */}
          <div className="scroll-stagger-item flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)] lg:col-span-7">
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[var(--bg-terminal-bar)] px-5 py-3.5"
              dir="ltr"
            >
              <div className="flex items-center gap-2.5 text-xs text-[#C7C8BE]">
                <Terminal className="h-4 w-4 text-[#B8D96B]" strokeWidth={1.75} />
                <span className="font-code font-medium text-[#F2F1EB]">{activeLang.fileName}</span>
                <span className="text-white/25">·</span>
                <span className="font-en text-[#9EA39A]">{activeLang.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowOutput((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    showOutput
                      ? 'border-[#B8D96B] bg-[#B8D96B]/15 text-[#B8D96B]'
                      : 'border-white/15 bg-black/25 text-[#E2E4DB] hover:border-[#B8D96B]/60'
                  }`}
                >
                  <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{showOutput ? 'Hide Output' : 'Preview Output'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="نسخ الكود"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/25 px-3 py-1.5 text-xs font-medium text-[#E2E4DB] transition-colors hover:border-[#B8D96B]/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B8D96B]" strokeWidth={2} />
                      <span className="text-[#B8D96B]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto bg-[var(--bg-code)] p-5 sm:p-6" dir="ltr">
              <pre
                key={activeLang.id}
                className="font-code text-sm leading-[1.85] text-[#F2F1EB]"
              >
                <code>
                  {activeLang.code.split('\n').map((line, i, arr) => {
                    const tokens = tokenizeCodeLine(line, activeLang.id);
                    const isLastLine = i === arr.length - 1;
                    return (
                      <span key={i} className="flex">
                        <span className="mr-5 inline-block w-5 shrink-0 select-none text-right tabular-nums text-[var(--code-line-num)]">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">
                          {tokens.length === 0
                            ? ' '
                            : tokens.map((token, tIdx) => (
                                <span
                                  key={tIdx}
                                  style={{ color: getTokenColor(token.type, activeTheme) }}
                                  className={token.type === 'comments' ? 'italic' : undefined}
                                >
                                  {token.text}
                                </span>
                              ))}
                          {isLastLine && (
                            <span className="terminal-cursor ml-1.5" aria-hidden="true" />
                          )}
                        </span>
                      </span>
                    );
                  })}
                </code>
              </pre>
            </div>

            <div
              dir="ltr"
              className={`overflow-hidden border-t border-white/10 bg-[var(--bg-terminal-bar)] transition-all duration-300 ${
                showOutput ? 'max-h-48 opacity-100' : 'max-h-0 border-transparent opacity-0'
              }`}
            >
              <div className="px-5 py-4">
                <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]">Sample Output</p>
                <pre className="font-code text-xs leading-relaxed text-[#E2E4DB]">
                  {activeLang.outputPreview}
                </pre>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] pt-8 text-sm text-[var(--text-secondary)]" dir="ltr">
          {FOCUS_LABELS.map((label, idx) => (
            <span key={label} className="font-en inline-flex items-center gap-4">
              {idx > 0 && <span aria-hidden="true" className="text-[var(--border-hover)]">·</span>}
              <span className="transition-colors hover:text-[var(--text-primary)]">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
