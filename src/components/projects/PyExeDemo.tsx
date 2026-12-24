import { useMemo, useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface FlagOption {
  id: 'onefile' | 'windowed' | 'clean' | 'noconfirm';
  flag: string;
  labelAr: string;
}

const FLAG_OPTIONS: FlagOption[] = [
  { id: 'onefile', flag: '--onefile', labelAr: 'ملف exe واحد' },
  { id: 'windowed', flag: '--windowed', labelAr: 'بدون نافذة طرفية' },
  { id: 'clean', flag: '--clean', labelAr: 'تنظيف الملفات المؤقتة' },
  { id: 'noconfirm', flag: '--noconfirm', labelAr: 'تجاوز تأكيد الاستبدال' },
];

export default function PyExeDemo() {
  const [framework, setFramework] = useState<'PyQt6' | 'PyQt5'>('PyQt6');
  const [scriptName, setScriptName] = useState('app.py');
  const [appName, setAppName] = useState('MyTool');
  const [iconName, setIconName] = useState('icon.ico');
  const [flags, setFlags] = useState<Record<FlagOption['id'], boolean>>({
    onefile: true,
    windowed: true,
    clean: false,
    noconfirm: true,
  });
  const [copied, setCopied] = useState(false);

  const toggleFlag = (id: FlagOption['id']) => {
    setFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const command = useMemo(() => {
    const parts = ['pyinstaller'];
    FLAG_OPTIONS.forEach((opt) => {
      if (flags[opt.id]) parts.push(opt.flag);
    });
    const cleanName = appName.trim();
    if (cleanName) parts.push(`--name "${cleanName}"`);
    const cleanIcon = iconName.trim();
    if (cleanIcon) parts.push(`--icon "${cleanIcon}"`);
    parts.push(scriptName.trim() || 'main.py');
    return parts.join(' ');
  }, [flags, appName, iconName, scriptName]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 sm:p-6">
      {/* Top Bar: Framework Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
          <Terminal className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
          <span>مُولّد أوامر البناء (تجربة تفاعلية)</span>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5" dir="ltr">
          {(['PyQt6', 'PyQt5'] as const).map((fw) => {
            const active = framework === fw;
            return (
              <button
                key={fw}
                type="button"
                onClick={() => setFramework(fw)}
                aria-pressed={active}
                className={`moment-press font-en rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fw}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" dir="ltr">
        <label className="block">
          <span className="font-en mb-1 block text-[11px] text-[var(--text-secondary)]">Script (.py)</span>
          <input
            type="text"
            value={scriptName}
            onChange={(e) => setScriptName(e.target.value)}
            className="font-code min-h-[38px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="font-en mb-1 block text-[11px] text-[var(--text-secondary)]">Output Name</span>
          <input
            type="text"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            placeholder="Optional"
            className="font-code min-h-[38px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-xs text-[var(--text-primary)] placeholder-[var(--input-placeholder)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="font-en mb-1 block text-[11px] text-[var(--text-secondary)]">Icon (.ico)</span>
          <input
            type="text"
            value={iconName}
            onChange={(e) => setIconName(e.target.value)}
            placeholder="Optional"
            className="font-code min-h-[38px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-xs text-[var(--text-primary)] placeholder-[var(--input-placeholder)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </label>
      </div>

      {/* Tactile Spring Toggle Switches (ui-moments style) */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {FLAG_OPTIONS.map((opt) => {
          const checked = flags[opt.id];
          return (
            <button
              key={opt.id}
              type="button"
              role="switch"
              aria-checked={checked}
              onClick={() => toggleFlag(opt.id)}
              className={`moment-press flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-right ${
                checked
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-hover)]'
              }`}
            >
              <div className="min-w-0">
                <p className="font-code truncate text-[11px] font-semibold text-[var(--text-primary)]" dir="ltr">
                  {opt.flag}
                </p>
                <p className="truncate text-[10px] text-[var(--text-secondary)]">{opt.labelAr}</p>
              </div>

              <span
                dir="ltr"
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
                  checked
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]'
                    : 'border-[var(--border-hover)] bg-[var(--bg-primary)]'
                }`}
              >
                <span
                  className={`moment-thumb inline-block h-3.5 w-3.5 rounded-full ${
                    checked
                      ? 'translate-x-[18px] bg-[var(--accent-contrast)]'
                      : 'translate-x-[2px] bg-[var(--text-secondary)]'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Generated Command */}
      <div className="rounded-xl border border-white/10 bg-[var(--bg-code)] p-4" dir="ltr">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-en text-[11px] font-medium text-[#9EA39A]">
            {framework} · PyInstaller Command
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="moment-press inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-[#E2E4DB] hover:border-[#B8D96B]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#B8D96B]" strokeWidth={2.2} />
                <span className="text-[#B8D96B]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" strokeWidth={1.75} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="font-code overflow-x-auto whitespace-pre-wrap break-all text-xs leading-relaxed text-[#B8D96B]">
          {command}
        </pre>
      </div>
    </div>
  );
}
