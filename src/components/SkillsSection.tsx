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
      className="relative border-b border-[#30352E] bg-[#111311] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#30352E] pb-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]" dir="ltr">
              04 · Skills & Technologies
            </p>
            <h2 className="reveal-mask text-3xl font-bold text-[#F2F1EB] sm:text-4xl lg:text-[2.75rem]">
              المهارات والتقنيات
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92958C] sm:text-base">
            اللغات البرمجية الأساسية التي أعمل بها في تطوير الحلول العملية، بدون مبالغة أو نسب افتراضية.
          </p>
        </div>

        {/* Interactive Split: Language Cards (Right) + Terminal Code Inspector (Left) */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Core Languages Selector */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {SKILL_LANGUAGES.map((lang) => {
              const isSelected = lang.id === selectedId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.id)}
                  aria-pressed={isSelected}
                  className={`reveal-card group flex w-full flex-col rounded-2xl border p-6 text-right transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#B8D96B] bg-[#191D19]'
                      : 'border-[#30352E] bg-[#191D19]/60 hover:border-[#464E43] hover:bg-[#191D19]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? 'border-[#B8D96B]/60 bg-[#111311] text-[#B8D96B]'
                            : 'border-[#30352E] bg-[#111311] text-[#C7C8BE] group-hover:text-[#B8D96B]'
                        }`}
                      >
                        <Code2 className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div className="text-right">
                        <h3 className="font-en text-xl font-bold text-[#F2F1EB]" dir="ltr">
                          {lang.name}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium transition-colors ${
                        isSelected ? 'text-[#B8D96B]' : 'text-[#92958C]'
                      }`}
                    >
                      {isSelected ? 'مُختار' : 'عرض المثال'}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium text-[#C7C8BE]">{lang.subtitleAr}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#92958C]">{lang.descriptionAr}</p>

                  {/* Unboxed typographic labels */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#30352E]/80 pt-3 text-xs text-[#C7C8BE]" dir="ltr">
                    {lang.useCases.map((useCase, idx) => (
                      <span key={useCase} className="font-en inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true" className="text-[#30352E]">·</span>}
                        <span>{useCase}</span>
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Terminal-Inspired Code Inspector */}
          <div className="reveal-card flex flex-col overflow-hidden rounded-2xl border border-[#30352E] bg-[#191D19] lg:col-span-7">
            {/* Terminal Top Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[#30352E] bg-[#141714] px-5 py-3.5"
              dir="ltr"
            >
              <div className="flex items-center gap-2.5 text-xs text-[#C7C8BE]">
                <Terminal className="h-4 w-4 text-[#B8D96B]" strokeWidth={1.75} />
                <span className="font-code font-medium text-[#F2F1EB]">{activeLang.fileName}</span>
                <span className="text-[#30352E]">·</span>
                <span className="font-en text-[#92958C]">{activeLang.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowOutput((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    showOutput
                      ? 'border-[#B8D96B] bg-[#B8D96B]/10 text-[#B8D96B]'
                      : 'border-[#30352E] bg-[#111311] text-[#C7C8BE] hover:border-[#B8D96B]/60 hover:text-[#F2F1EB]'
                  }`}
                >
                  <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{showOutput ? 'Hide Output' : 'Preview Output'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="نسخ الكود"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#30352E] bg-[#111311] px-3 py-1.5 text-xs font-medium text-[#C7C8BE] transition-colors hover:border-[#B8D96B]/60 hover:text-[#F2F1EB]"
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

            {/* Code View */}
            <div className="flex-1 overflow-x-auto bg-[#111311] p-5 sm:p-6" dir="ltr">
              <pre
                key={activeLang.id}
                className="font-code text-[0.8125rem] leading-[1.85] text-[#F2F1EB] sm:text-sm"
              >
                <code>
                  {activeLang.code.split('\n').map((line, i) => {
                    const tokens = tokenizeCodeLine(line, activeLang.id);
                    return (
                      <span key={i} className="flex">
                        <span className="mr-5 inline-block w-5 shrink-0 select-none text-right tabular-nums text-[#4E544C]">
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
                        </span>
                      </span>
                    );
                  })}
                </code>
              </pre>
            </div>

            {/* Output Preview Panel */}
            <div
              dir="ltr"
              className={`overflow-hidden border-t border-[#30352E] bg-[#141714] transition-all duration-300 ${
                showOutput ? 'max-h-48 opacity-100' : 'max-h-0 border-transparent opacity-0'
              }`}
            >
              <div className="px-5 py-4">
                <p className="font-en mb-2 text-xs font-medium text-[#B8D96B]">Sample Output</p>
                <pre className="font-code text-xs leading-relaxed text-[#C7C8BE]">
                  {activeLang.outputPreview}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Focus Areas Row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#30352E] pt-8 text-sm text-[#92958C]" dir="ltr">
          {FOCUS_LABELS.map((label, idx) => (
            <span key={label} className="font-en inline-flex items-center gap-4">
              {idx > 0 && <span aria-hidden="true" className="text-[#30352E]">·</span>}
              <span className="transition-colors hover:text-[#F2F1EB]">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
