import { Github, Globe, Send, MessageCircle } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#111311] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-[#30352E] pb-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <p className="font-en text-xl font-bold text-[#F2F1EB]" dir="ltr">
              {SITE_CONFIG.owner.nameEn}
            </p>
            <p className="mt-1 text-sm font-medium text-[#B8D96B]">
              {SITE_CONFIG.owner.roleAr} ·{' '}
              <span className="font-en" dir="ltr">
                {SITE_CONFIG.owner.roleEn}
              </span>
            </p>
            <p className="font-en mt-4 max-w-sm text-sm text-[#92958C]" dir="ltr">
              {SITE_CONFIG.owner.taglineEn}
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4">
            <p className="mb-4 text-xs font-semibold text-[#C7C8BE]">أقسام الموقع</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#92958C] transition-colors hover:text-[#B8D96B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links */}
          <div className="md:col-span-3">
            <p className="mb-4 text-xs font-semibold text-[#C7C8BE]">تواصل وروابط</p>
            <div className="flex flex-col gap-2.5 text-sm">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex w-fit items-center gap-2 text-[#92958C] transition-colors hover:text-[#B8D96B]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>WhatsApp</span>
              </button>
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[#92958C] transition-colors hover:text-[#B8D96B]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[#92958C] transition-colors hover:text-[#B8D96B]"
              >
                <Globe className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">Personal Website</span>
              </a>
              <a
                href={SITE_CONFIG.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[#92958C] transition-colors hover:text-[#B8D96B]"
              >
                <Send className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-en" dir="ltr">Telegram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-[#92958C] sm:flex-row">
          <p className="font-en text-center sm:text-left" dir="ltr">
            {SITE_CONFIG.copyright}
          </p>
          <p>{SITE_CONFIG.owner.nameAr} — تطوير برمجيات مستقل</p>
        </div>
      </div>
    </footer>
  );
}
