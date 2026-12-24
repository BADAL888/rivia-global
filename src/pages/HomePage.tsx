import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';
import { HeroBreezeVisual } from '../components/HeroBreezeVisual';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { HOME_DATA } from '../data/pages';
import { MAKHANA_GRADES } from '../data/products';
import { SITE_CONFIG } from '../data/site';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';

export function HomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `${SITE_CONFIG.brandName} | Indian Makhana Export from Bihar, India`,
      description:
        'Rivia Global supplies export grade 6 Suta, 7 Suta, and 8 Suta Indian Makhana (Euryale ferox) sourced from Bihar, India for global food buyers.',
      path: '/',
    });
  }, []);

  const headlineLines = HOME_DATA.hero.headline.split('\n');

  return (
    <div ref={pageRef}>
      {/* Hero Section with WebGL Slow-Air Lotus Breeze */}
      <section className="relative min-h-[560px] overflow-hidden border-b border-charcoal/15 bg-ivory lg:min-h-[680px]">
        <HeroBreezeVisual
          src={HOME_DATA.hero.image}
          alt={HOME_DATA.hero.imageAlt}
          className="absolute inset-0 h-full w-full"
        />

        {/* Subtle warm ivory readability veil on mobile/tablet; transparent over left ivory zone on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ivory/85 sm:bg-ivory/75 lg:hidden"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-16 sm:px-8 lg:min-h-[680px] lg:py-24">
          <div className="max-w-[540px] lg:max-w-[560px]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
              {SITE_CONFIG.brandName} · {SITE_CONFIG.origin}
            </p>
            <h1 className="mt-4 font-serif text-5xl font-semibold tracking-tight text-forest sm:text-6xl lg:text-7xl">
              {headlineLines.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < headlineLines.length - 1 ? '' : ''}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[480px] text-base leading-relaxed text-charcoal sm:text-lg">
              {HOME_DATA.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={HOME_DATA.hero.primaryCta.to}
                className="inline-flex items-center gap-2 rounded-sm bg-forest px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
              >
                <span>{HOME_DATA.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
              <Link
                to={HOME_DATA.hero.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-sm border border-forest bg-ivory/90 px-3 py-2 text-sm font-medium text-forest transition-colors duration-300 hover:bg-forest hover:text-white active:scale-98"
              >
                <span>{HOME_DATA.hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-charcoal/15 bg-ivory py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
              {HOME_DATA.intro.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl lg:text-5xl">
              {HOME_DATA.intro.title}
            </h2>
          </div>
          <div data-reveal className="border border-charcoal/15 bg-white p-6 sm:p-8">
            <p className="text-base leading-relaxed text-charcoal sm:text-lg">
              {HOME_DATA.intro.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-charcoal/10 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-forest">
              <span>Origin: {SITE_CONFIG.origin}</span>
              <span>Botanical: Euryale ferox</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Makhana Grades */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
                EXPORT GRADES
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl lg:text-5xl">
                Three calibrated Suta selections
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-forest transition-colors duration-300 hover:text-charcoal"
            >
              <span>Compare All Grades</span>
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-reveal-stagger
            className="mt-12 grid gap-8 md:grid-cols-3"
          >
            {MAKHANA_GRADES.map((grade) => (
              <article
                key={grade.id}
                data-reveal-item
                className="flex flex-col border border-charcoal/15 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-charcoal/15 bg-ivory">
                  <img
                    src={grade.image}
                    alt={grade.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-forest/75">
                    {grade.code}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
                    {grade.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/85">
                    {grade.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-charcoal/10 pt-4">
                    <Link
                      to={`/contact?grade=${grade.id}`}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-forest px-3 py-2 text-xs font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/products#${grade.id}`}
                      className="text-xs font-medium text-forest underline-offset-4 hover:underline"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Rivia Global */}
      <section className="border-y border-gold/25 bg-forest py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
              {HOME_DATA.whyChoose.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {HOME_DATA.whyChoose.title}
            </h2>
          </div>

          <div
            data-reveal-stagger
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HOME_DATA.whyChoose.items.map((item) => (
              <div
                key={item.code}
                data-reveal-item
                className="border border-white/15 bg-charcoal p-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-gold">
                  {item.code}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bihar Sourcing & Heritage Story with ScrollTextReveal */}
      <section className="border-b border-charcoal/15 bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
            {HOME_DATA.heritageStory.eyebrow}
          </p>
          <ScrollTextReveal
            text={HOME_DATA.heritageStory.revealText}
            className="mt-6 max-w-4xl font-serif text-3xl font-semibold leading-snug tracking-tight text-forest sm:text-4xl lg:text-5xl"
          />

          <div data-reveal className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div className="aspect-video overflow-hidden border border-charcoal/15 bg-forest">
              <img
                src={HOME_DATA.heritageStory.image}
                alt={HOME_DATA.heritageStory.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="border border-charcoal/15 bg-white p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-charcoal sm:text-base">
                {HOME_DATA.heritageStory.caption}
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Export Preview Split Sections */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-2">
          <article data-reveal className="flex flex-col border border-charcoal/15 bg-white">
            <div className="aspect-[4/3] overflow-hidden border-b border-charcoal/15 bg-forest">
              <img
                src={HOME_DATA.qualityPreview.image}
                alt={HOME_DATA.qualityPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
                {HOME_DATA.qualityPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest">
                {HOME_DATA.qualityPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {HOME_DATA.qualityPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-charcoal/10 pt-5 text-sm text-charcoal">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>Visual and sieve size sorting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>Moisture barrier inner export liners</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.qualityPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-sm bg-forest px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
                >
                  <span>{HOME_DATA.qualityPreview.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article data-reveal className="flex flex-col border border-charcoal/15 bg-white">
            <div className="aspect-[4/3] overflow-hidden border-b border-charcoal/15 bg-ivory">
              <img
                src={HOME_DATA.exportPreview.image}
                alt={HOME_DATA.exportPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest">
                {HOME_DATA.exportPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest">
                {HOME_DATA.exportPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {HOME_DATA.exportPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-charcoal/10 pt-5 text-sm text-charcoal">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>Bulk master cartons and custom formats</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>Buyer aligned export documentation</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.exportPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-sm bg-forest px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
                >
                  <span>{HOME_DATA.exportPreview.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
