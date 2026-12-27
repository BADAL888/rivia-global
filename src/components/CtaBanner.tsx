import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaBanner({
  eyebrow = 'EXPORT ENQUIRIES',
  title = 'Partner with Rivia Global for dependable Bihar Makhana supply',
  description = 'Share your grade preference, packaging format, and destination port. Our export desk responds directly with lot availability and specification details.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Grades',
  secondaryTo = '/products',
}: CtaBannerProps) {
  return (
    <section className="bg-gradient-indigo border-t border-lavender/25 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-[680px] text-base leading-relaxed text-white/85">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={primaryTo}
            className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to={secondaryTo}
            className="inline-flex items-center gap-2 rounded-sm border border-lavender/40 bg-navy/60 px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-lavender hover:bg-navy active:scale-98"
          >
            <span>{secondaryLabel}</span>
          </Link>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-mono text-xs text-lavender underline-offset-4 hover:text-white hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </section>
  );
}
