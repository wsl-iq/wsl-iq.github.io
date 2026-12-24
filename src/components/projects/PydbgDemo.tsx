import { useRef, useState, type ChangeEvent } from 'react';
import { FileSearch, Upload, FolderArchive } from 'lucide-react';
import { PYDBG_FORMATS, type PydbgFormat } from '../../data/projects';

interface InspectedFile {
  name: string;
  sizeBytes: number;
  ext: string;
  magicHex: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function PydbgDemo() {
  const [selectedExt, setSelectedExt] = useState<PydbgFormat['ext']>('.pyc');
  const [inspected, setInspected] = useState<InspectedFile | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeFormat = PYDBG_FORMATS.find((f) => f.ext === selectedExt) ?? PYDBG_FORMATS[0];

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const slice = await file.slice(0, 8).arrayBuffer();
      const bytes = new Uint8Array(slice);
      const magicHex = Array.from(bytes)
        .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
        .join(' ');
      const dotIdx = file.name.lastIndexOf('.');
      const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : 'unknown';

      setInspected({
        name: file.name,
        sizeBytes: file.size,
        ext,
        magicHex: magicHex || 'empty',
      });

      if (ext === '.pyc' || ext === '.pyd' || ext === '.pyz' || ext === '.zip') {
        setSelectedExt(ext);
      }
    } catch {
      setInspected(null);
    }
    e.target.value = '';
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 sm:p-6">
      {/* Segmented Format Switcher */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <FileSearch className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
            <span>استكشف صيغ الملفات المدعومة</span>
          </span>
          <span className="font-en text-[11px]" dir="ltr">Format Inspector</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1" dir="ltr">
          {PYDBG_FORMATS.map((fmt) => {
            const active = fmt.ext === selectedExt;
            return (
              <button
                key={fmt.ext}
                type="button"
                onClick={() => setSelectedExt(fmt.ext)}
                aria-pressed={active}
                className={`moment-press font-code min-h-[36px] rounded-lg px-2 py-1.5 text-xs font-semibold ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                    : 'text-[var(--accent-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fmt.ext}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Format Blueprint */}
      <div
        key={activeFormat.ext}
        className="animate-moment-enter rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
      >
        <div className="flex items-center justify-between gap-2" dir="ltr">
          <p className="font-en text-sm font-bold text-[var(--text-primary)]">{activeFormat.title}</p>
          <span className="font-code text-xs font-semibold text-[var(--accent-primary)]">{activeFormat.ext}</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[var(--accent-secondary)]">
          {activeFormat.descriptionAr}
        </p>
        <p className="font-code mt-3 rounded-lg bg-[var(--bg-primary)] px-3 py-2 text-[11px] text-[var(--accent-primary)]" dir="ltr">
          {activeFormat.signatureLabel}
        </p>

        <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3">
          {activeFormat.sections.map((sec) => (
            <div key={sec.name} className="flex items-start justify-between gap-3 text-xs">
              <span className="font-code shrink-0 font-semibold text-[var(--text-primary)]" dir="ltr">
                {sec.name}
              </span>
              <span className="text-left text-[var(--text-secondary)]">{sec.role}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Real Client-Side Local File Header Reader */}
      <div className="rounded-xl border border-dashed border-[var(--border-hover)] bg-[var(--bg-secondary)]/60 p-4">
        <input
          ref={inputRef}
          type="file"
          accept=".pyc,.pyd,.pyz,.zip,.py"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FolderArchive className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" strokeWidth={1.75} />
            <div className="text-xs">
              <p className="font-semibold text-[var(--text-primary)]">افحص ترويسة ملف محلي (دون رفع)</p>
              <p className="text-[11px] text-[var(--text-secondary)]">يقرأ أول 8 بايت محلياً داخل المتصفح فقط.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="moment-press inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>اختر ملفاً</span>
          </button>
        </div>

        {inspected && (
          <div
            className="animate-moment-enter mt-3 grid grid-cols-1 gap-1.5 border-t border-[var(--border-subtle)] pt-3 text-xs sm:grid-cols-2"
            dir="ltr"
          >
            <p className="truncate text-[var(--text-secondary)]">
              File: <span className="font-code text-[var(--text-primary)]">{inspected.name}</span>
            </p>
            <p className="text-[var(--text-secondary)] sm:text-right">
              Size: <span className="font-code tabular-nums text-[var(--text-primary)]">{formatBytes(inspected.sizeBytes)}</span>
            </p>
            <p className="text-[var(--text-secondary)] sm:col-span-2">
              Magic (Hex): <span className="font-code text-[var(--accent-primary)]">{inspected.magicHex}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
