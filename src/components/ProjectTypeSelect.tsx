import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ChevronDown,
  Check,
  Globe,
  Smartphone,
  Monitor,
  Layout,
  PenTool,
  TerminalSquare,
  Layers,
} from 'lucide-react';
import { PROJECT_TYPES, type ProjectTypeOption } from '../data/portfolio';

interface ProjectTypeSelectProps {
  id: string;
  value: ProjectTypeOption;
  onChange: (value: ProjectTypeOption) => void;
}

const OPTION_ICONS: Record<ProjectTypeOption, typeof Globe> = {
  'Web Application': Globe,
  'Mobile Application': Smartphone,
  'Desktop Application': Monitor,
  'Website Development': Layout,
  'UX/UI Design': PenTool,
  'Custom Software': TerminalSquare,
  Other: Layers,
};

export default function ProjectTypeSelect({ id, value, onChange }: ProjectTypeSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      PROJECT_TYPES.findIndex((t) => t.value === value),
    ),
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const selectedOption =
    PROJECT_TYPES.find((t) => t.value === value) ?? PROJECT_TYPES[0];
  const SelectedIcon = OPTION_ICONS[selectedOption.value];

  useEffect(() => {
    const idx = PROJECT_TYPES.findIndex((t) => t.value === value);
    if (idx !== -1) setActiveIndex(idx);
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  const handleSelect = (optionValue: ProjectTypeOption) => {
    onChange(optionValue);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev + 1) % PROJECT_TYPES.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev - 1 + PROJECT_TYPES.length) % PROJECT_TYPES.length);
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        handleSelect(PROJECT_TYPES[activeIndex].value);
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === 'Tab' && open) {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full" dir="ltr">
      {/* Custom Trigger Button */}
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border bg-[#111311] px-4 py-2.5 text-left transition-colors duration-200 focus:outline-none ${
          open
            ? 'border-[#B8D96B] bg-[#141714]'
            : 'border-[#30352E] hover:border-[#464E43] focus:border-[#B8D96B]'
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#30352E] bg-[#191D19] text-[#B8D96B]">
            <SelectedIcon className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-en truncate text-sm font-medium text-[#F2F1EB]">
            {selectedOption.labelEn}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#92958C] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#B8D96B]' : ''
          }`}
          strokeWidth={1.75}
        />
      </button>

      {/* Custom Dropdown Panel */}
      <div
        id={`${id}-listbox`}
        role="listbox"
        aria-labelledby={id}
        className={`absolute inset-x-0 top-[calc(100%+8px)] z-20 origin-top overflow-hidden rounded-xl border border-[#30352E] bg-[#141714] p-1.5 shadow-2xl shadow-black/50 transition-all duration-200 ${
          open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
        }`}
      >
        <ul className="max-h-64 space-y-0.5 overflow-y-auto">
          {PROJECT_TYPES.map((option, idx) => {
            const Icon = OPTION_ICONS[option.value];
            const isSelected = option.value === value;
            const isHighlighted = idx === activeIndex;

            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  tabIndex={-1}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(option.value)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#B8D96B]/12 text-[#B8D96B]'
                      : isHighlighted
                        ? 'bg-[#1F241F] text-[#F2F1EB]'
                        : 'text-[#C7C8BE] hover:bg-[#1F241F] hover:text-[#F2F1EB]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isSelected
                          ? 'border-[#B8D96B]/50 bg-[#111311] text-[#B8D96B]'
                          : 'border-[#30352E] bg-[#111311] text-[#92958C]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span className="font-en truncate text-sm font-medium">
                      {option.labelEn}
                    </span>
                  </span>

                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-[#B8D96B]" strokeWidth={2.2} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}