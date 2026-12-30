import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { prefersReducedMotion } from '../lib/gsap';
import { assetUrl } from '../lib/asset';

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
  const bannerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || prefersReducedMotion()) {
      return;
    }
    const ctx = gsap.context(() => {
      const floaters = gsap.utils.toArray<HTMLElement>('[data-cta-flower]', el);
      floaters.forEach((node, idx) => {
        gsap.to(node, {
          rotation: idx % 2 === 0 ? -2.4 : 2.6,
          y: idx % 2 === 0 ? -5 : 5,
          transformOrigin: '50% 60%',
          duration: 5.8 + idx * 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, el);
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden border-t border-ink/20 bg-stone text-ink"
    >
      <img
        data-cta-flower
        src={assetUrl('/images/flower-star.png')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 hidden w-44 opacity-80 select-none lg:block"
      />
      <img
        data-cta-flower
        src={assetUrl('/images/flower-profile.png')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-6 hidden w-48 opacity-85 select-none md:block lg:w-56"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-20">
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
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to={primaryTo}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink/30 bg-card px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-violet hover:text-violet active:scale-98"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-mono text-xs text-ink/75 underline-offset-4 hover:text-violet hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
            {SITE_CONFIG.whatsapp.enabled && (
              <a
                href={SITE_CONFIG.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-ink/75 underline-offset-4 hover:text-violet hover:underline"
              >
                WhatsApp: {SITE_CONFIG.whatsapp.number}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
