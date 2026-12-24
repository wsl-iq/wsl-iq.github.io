/**
 * Central site configuration for Mohammed Al-Baqer Portfolio 2027.
 *
 * IMPORTANT — WhatsApp Booking Number:
 * Add your real international WhatsApp number WITHOUT the "+" symbol or spaces.
 * Example (Iraq): "9647701234567"
 * When left empty, the booking modal still generates, copies, and opens WhatsApp
 * via the official wa.me/?text=... picker so you can select the contact or share directly.
 */

export const SITE_CONFIG = {
  owner: {
    nameAr: 'محمد الباقر',
    nameEn: 'Mohammed Al-Baqer',
    roleAr: 'مطور برمجيات مستقل',
    roleEn: 'Independent Software Developer',
    brandEn: 'Mohammed Al-Baqer | Software Developer',
    // englishStatement: 'Mohammed Al-Baqer is an independent software developer focused on desktop applications, web applications, developer tools, GUI, CLI and UX/UI.',
    taglineEn: 'Building software with purpose and precision.',
  },

  /**
   * Put your international WhatsApp number here (digits only, no "+" sign).
   * Example: "964XXXXXXXXXX"
   */
  whatsappNumber: '9647713831031',

  social: {
    github: 'https://github.com/wsl-iq',
    website: 'https://wsl-iq.github.io/',
    telegram: 'https://t.me/wsl_iq',
    instagram: 'https://www.instagram.com/g6xs0r/',
  },

  copyright: 'Copyright © 2025-2027, Mohammed Al-Baqer. All rights reserved.',
} as const;

export function isWhatsAppNumberConfigured(): boolean {
  return /^\d{7,15}$/.test(SITE_CONFIG.whatsappNumber.replace(/\s+/g, ''));
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  if (cleanNumber.length >= 7) {
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }

  return `https://wa.me/?text=${encoded}`;
}
