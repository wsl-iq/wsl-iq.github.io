import { MessageCircle } from 'lucide-react';
import { useMobileScrollVisibility } from '../hooks/useMobileScrollVisibility';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export default function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  const mobileVisible = useMobileScrollVisibility();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="تواصل وحجز مشروع عبر WhatsApp"
      className={`moment-press fixed bottom-4 left-4 z-30 inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full border border-[var(--accent-primary)] bg-[var(--bg-secondary)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)] sm:bottom-6 sm:left-6 md:pointer-events-auto md:translate-y-0 md:opacity-100 ${
        mobileVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-20 opacity-0'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.85} />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </button>
  );
}
