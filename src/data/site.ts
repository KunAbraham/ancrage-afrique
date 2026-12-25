import { PLACEHOLDERS } from '../lib/placeholders';

export interface SiteLink {
  label: string;
  href: string;
}

export interface SiteLanguage {
  code: 'en' | 'fr' | 'de';
  label: string;
  available: boolean;
}

export const SITE = {
  name: 'Ancrage Afrique',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Farm opportunities', href: '/farm-opportunities' },
    { label: 'Webinars', href: '/webinars' },
    { label: 'Contact', href: '/contact' },
  ] as const satisfies readonly SiteLink[],
  footerNav: [
    { label: 'Home', href: '/' },
    { label: 'About us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Farm opportunities', href: '/farm-opportunities' },
    { label: 'Webinars', href: '/webinars' },
    { label: 'Contact', href: '/contact' },
  ] as const satisfies readonly SiteLink[],
  legal: [
    { label: 'Legal notice', href: '/legal-notice' },
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Impressum', href: '/impressum' },
  ] as const satisfies readonly SiteLink[],
  languages: [
    { code: 'en', label: 'English', available: true },
    { code: 'fr', label: 'Français', available: false },
    { code: 'de', label: 'Deutsch', available: false },
  ] as const satisfies readonly SiteLanguage[],
  contact: {
    email: PLACEHOLDERS.contactEmail,
    phone: PLACEHOLDERS.phone,
  },
  cta: {
    label: 'Book a free 20-min call',
    href: '/book',
  },
  legalName: 'Ancrage Afrique',
  copyrightYear: 2026,
} as const;
