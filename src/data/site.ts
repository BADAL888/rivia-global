export interface NavItem {
  label: string;
  shortLabel: string;
  path: string;
}

export interface SocialLink {
  label: string;
  platform: 'instagram' | 'facebook' | 'linkedin' | 'x';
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
    number: '+91 83685 82690',
    url: 'https://wa.me/918368582690',
  },
  socialNote: 'Official social media channels configurable prior to launch.',
  socialLinks: [
    {
      label: 'Instagram',
      platform: 'instagram',
      url: 'https://www.instagram.com/riviaglobal',
      enabled: true,
    },
    {
      label: 'Facebook',
      platform: 'facebook',
      url: 'https://www.facebook.com/share/p/1DyKBofjQo/',
      enabled: true,
    },
    {
      label: 'LinkedIn',
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/pandit-sunil-kumar-52178a457',
      enabled: true,
    },
    {
      label: 'X',
      platform: 'x',
      url: 'https://x.com/riviagloval',
      enabled: true,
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
