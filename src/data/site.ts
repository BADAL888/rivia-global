export interface NavItem {
  label: string;
  shortLabel: string;
  path: string;
}

export interface SocialLink {
  label: string;
  platform: 'instagram' | 'facebook' | 'linkedin';
  url: string;
  enabled: boolean;
}

export const SITE_CONFIG = {
  brandName: 'Rivia Global',
  tagline: "Nature's Finest. Crafted for the World.",
  footerIntro:
    'Rivia Global exports Indian Makhana sourced from Bihar, India for international importers, food distributors, wholesalers, and food brands.',
  email: 'exports@riviaglobal.com',
  origin: 'Bihar, India',
  siteUrl: 'https://riviaglobal.com',
  whatsapp: {
    enabled: true,
    label: 'WhatsApp Export Desk',
    url: 'https://wa.me/',
    note: 'Direct WhatsApp export desk number configurable prior to launch.',
  },
  socialNote: 'Official social media channels configurable prior to launch.',
  socialLinks: [
    {
      label: 'Instagram',
      platform: 'instagram',
      url: 'https://www.instagram.com/riviaglobal',
      enabled: false,
    },
    {
      label: 'Facebook',
      platform: 'facebook',
      url: 'https://www.facebook.com/riviaglobal',
      enabled: false,
    },
    {
      label: 'LinkedIn',
      platform: 'linkedin',
      url: 'https://www.linkedin.com/company/riviaglobal',
      enabled: false,
    },
  ] satisfies SocialLink[],
  privateLabeling: {
    available: true,
    headline: 'Private Labelling & Custom Specifications',
    note: 'Private labelling and buyer branded packaging formats are reviewed individually and remain subject to buyer confirmation and order specification.',
  },
  navItems: [
    { label: 'Home', shortLabel: 'Home', path: '/' },
    { label: 'About Us', shortLabel: 'About', path: '/about' },
    { label: 'Our Products', shortLabel: 'Products', path: '/products' },
    { label: 'Quality Assurance', shortLabel: 'Quality', path: '/quality' },
    { label: 'Export & Global Markets', shortLabel: 'Exports', path: '/markets' },
    { label: 'Contact Us', shortLabel: 'Contact', path: '/contact' },
  ] satisfies NavItem[],
} as const;
