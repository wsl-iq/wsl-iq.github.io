import { Github, Globe, Send, Instagram, MessageCircle } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-primary)] pb-20 pt-14 sm:pb-16 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          {/* Identity — kept minimal without repeating the Arabic tagline */}
          <div className="md:col-span-5">
            <p className="font-en text-xl font-bold text-[var(--text-primary)]" dir="ltr">
              {SITE_CONFIG.owner.nameEn}
            </p>
            <p className="font-en mt-2 max-w-sm text-sm text-[var(--text-secondary)]" dir="ltr">
              {SITE_CONFIG.owner.taglineEn}
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4">
            <p className="mb-4 text-xs font-semibold text-[var(--accent-secondary)]">أقسام الموقع</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links */}
          <div className="md:col-span-3">
            <p className="mb-4 text-xs font-semibold text-[var(--accent-secondary)]">تواصل وروابط</p>
            <div className="flex flex-col gap-2.5 text-sm">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex w-fit items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>WhatsApp</span>
              </button>
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Globe className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">Personal Website</span>
              </a>
              <a
                href={SITE_CONFIG.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Send className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">Telegram</span>
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Soft Gradient Divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-l from-transparent via-[var(--border-hover)] to-transparent"
        />

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p className="font-en text-center sm:text-left" dir="ltr">
            {SITE_CONFIG.copyright}
          </p>
          <p className="font-en" dir="ltr">wsl-iq</p>
        </div>
      </div>
    </footer>
  );
}
