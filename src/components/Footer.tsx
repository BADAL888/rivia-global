import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/site';
import { MAKHANA_GRADES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();
  const enabledSocialLinks = SITE_CONFIG.socialLinks.filter((social) => social.enabled);

  return (
    <footer className="border-t border-ink/20 bg-stone text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1.15fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sand">
                <BrandMark />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight text-ink">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <p className="mt-4 font-serif text-lg font-medium text-violet">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/80">
              {SITE_CONFIG.footerIntro}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-ink/85 transition-colors duration-300 hover:text-violet"
                  >
                    {item.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              Our Products
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {MAKHANA_GRADES.map((grade) => (
                <li key={grade.id}>
                  <Link
                    to={`/products#${grade.id}`}
                    className="text-ink/85 transition-colors duration-300 hover:text-violet"
                  >
                    {grade.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink/85">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors duration-300 hover:text-violet"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                <span>{SITE_CONFIG.origin}</span>
              </li>
              {SITE_CONFIG.whatsapp.enabled && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <Link
                    to="/contact"
                    className="transition-colors duration-300 hover:text-violet"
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
                    className="inline-flex items-center gap-1 rounded-full border border-ink/25 bg-sand px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-300 hover:border-violet hover:text-violet"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-xs leading-relaxed text-ink/70">
                {SITE_CONFIG.socialNote}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-8 text-xs text-ink/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="transition-colors duration-300 hover:text-violet"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="transition-colors duration-300 hover:text-violet"
            >
              Export Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
