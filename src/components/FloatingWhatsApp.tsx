import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export default function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="تواصل وحجز مشروع عبر WhatsApp"
      className="fixed bottom-5 left-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[var(--accent-primary)] bg-[var(--bg-secondary)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)] sm:bottom-6 sm:left-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.85} />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </button>
  );
}