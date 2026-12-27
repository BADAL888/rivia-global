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
    <section className="border-t border-ink/20 bg-stone text-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-[680px] text-base leading-relaxed text-ink/80">
            {description}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex items-center gap-2 rounded-full border border-ink/30 bg-card px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-violet hover:text-violet active:scale-98"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-mono text-xs text-ink/75 underline-offset-4 hover:text-violet hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </section>
  );
}
