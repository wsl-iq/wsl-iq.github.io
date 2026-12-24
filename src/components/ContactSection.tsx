import { MessageCircle, ArrowUpLeft, Github, Globe, Send, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export default function ContactSection({ onOpenBooking }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 sm:py-32"
    >
      <div
        className="arch-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-card rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* CTA Copy */}
            <div className="lg:col-span-8">
              <p className="font-en mb-3 text-xs font-medium text-[var(--accent-primary)]" dir="ltr">
                06 · Let’s Build Something
              </p>
              <h2 className="reveal-mask text-3xl font-extrabold leading-[1.25] text-[var(--text-primary)] sm:text-4xl lg:text-[3rem]">
                لديك فكرة؟ دعنا نحولها إلى واقع.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-[1.9] text-[var(--accent-secondary)] sm:text-lg">
                سواء كنت تحتاج إلى تطبيق، موقع إلكتروني، برنامج سطح مكتب، أو نظام برمجي مخصص، يمكنك التواصل معي لمناقشة مشروعك.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[var(--accent-primary)] px-7 py-3.5 text-base font-bold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={2} />
                  <span>احجز مشروعك الآن</span>
                </button>

                <p className="text-sm text-[var(--text-secondary)]">
                  التواصل والحجز متاحان مباشرة عبر WhatsApp.
                </p>
              </div>
            </div>

            {/* Direct Channels Panel */}
            <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-8 lg:col-span-4 lg:border-r lg:border-t-0 lg:pr-8 lg:pt-0">
              <p className="mb-1 text-xs font-medium text-[var(--text-secondary)]">روابط التواصل المباشرة</p>

              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[52px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                  <span className="font-en font-medium" dir="ltr">
                    GitHub · wsl-iq
                  </span>
                </span>
                <ArrowUpLeft
                  className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={SITE_CONFIG.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[52px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                  <span className="font-en font-medium" dir="ltr">
                    wsl-iq.github.io
                  </span>
                </span>
                <ArrowUpLeft
                  className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={SITE_CONFIG.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[52px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Send className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                  <span className="font-en font-medium" dir="ltr">
                    Telegram · @wsl_iq
                  </span>
                </span>
                <ArrowUpLeft
                  className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[52px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                  <span className="font-en font-medium" dir="ltr">
                    Instagram · @g6xs0r
                  </span>
                </span>
                <ArrowUpLeft
                  className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
