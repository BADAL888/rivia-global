import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/site';
import { MAKHANA_GRADES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();
  const enabledSocialLinks = SITE_CONFIG.socialLinks.filter((social) => social.enabled);

  return (
    <footer className="border-t border-lavender/25 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1.15fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-lavender/35 bg-indigo text-white">
                <BrandMark />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <p className="mt-4 font-serif text-lg font-medium text-lavender">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
              {SITE_CONFIG.footerIntro}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/85 transition-colors duration-300 hover:text-lavender"
                  >
                    {item.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              Our Products
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {MAKHANA_GRADES.map((grade) => (
                <li key={grade.id}>
                  <Link
                    to={`/products#${grade.id}`}
                    className="text-white/85 transition-colors duration-300 hover:text-lavender"
                  >
                    {grade.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors duration-300 hover:text-lavender"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                <span>{SITE_CONFIG.origin}</span>
              </li>
              {SITE_CONFIG.whatsapp.enabled && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                  <Link
                    to="/contact"
                    className="transition-colors duration-300 hover:text-lavender"
                  >
                    {SITE_CONFIG.whatsapp.label}
                  </Link>
                </li>
              )}
            </ul>

            {enabledSocialLinks.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {enabledSocialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-sm border border-lavender/30 px-3 py-2 text-xs font-medium text-white transition-colors duration-300 hover:border-lavender hover:bg-violet"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-xs leading-relaxed text-lavender/80">
                {SITE_CONFIG.socialNote}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-lavender/20 pt-8 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="transition-colors duration-300 hover:text-lavender"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="transition-colors duration-300 hover:text-lavender"
            >
              Export Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
