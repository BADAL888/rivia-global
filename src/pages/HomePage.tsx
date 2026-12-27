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
        'Rivia Global supplies export grade 5 Suta and 6 Suta Indian Makhana (Euryale ferox) sourced from Bihar, India for global food buyers.',
      path: '/',
    });
  }, []);

  const headlineLines = HOME_DATA.hero.headline.split('\n');

  return (
    <div ref={pageRef}>
      {/* Hero Section with WebGL Slow-Air Lotus Breeze */}
      <section className="relative min-h-[560px] overflow-hidden border-b border-lavender/20 bg-navy lg:min-h-[680px]">
        <HeroBreezeVisual
          src={HOME_DATA.hero.image}
          alt={HOME_DATA.hero.imageAlt}
          className="absolute inset-0 h-full w-full"
        />

        {/* Directional Midnight Navy to Electric Royal Blue scrim for crisp white typography over the left canvas */}
        <div
          aria-hidden="true"
          className="bg-hero-scrim pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-navy/70 lg:hidden"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-16 sm:px-8 lg:min-h-[680px] lg:py-24">
          <div className="max-w-[540px] lg:max-w-[520px] xl:max-w-[560px]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              {SITE_CONFIG.brandName} · {SITE_CONFIG.origin}
            </p>
            <h1 className="mt-4 font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[480px] text-base leading-relaxed text-white/90 sm:text-lg">
              {HOME_DATA.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={HOME_DATA.hero.primaryCta.to}
                className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
              >
                <span>{HOME_DATA.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={HOME_DATA.hero.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-sm border border-lavender/45 bg-navy/85 px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-lavender hover:bg-indigo active:scale-98"
              >
                <span>{HOME_DATA.hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-lavender/20 bg-royal py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              {HOME_DATA.intro.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {HOME_DATA.intro.title}
            </h2>
          </div>
          <div data-reveal className="border border-lavender/25 bg-navy p-6 sm:p-8">
            <p className="text-base leading-relaxed text-white/90 sm:text-lg">
              {HOME_DATA.intro.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-lavender/20 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-lavender">
              <span>Origin: {SITE_CONFIG.origin}</span>
              <span>Botanical: Euryale ferox</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Makhana Grades */}
      <section className="bg-royal py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                EXPORT GRADES
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Two graded Suta selections
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-lavender transition-colors duration-300 hover:text-white"
            >
              <span>Compare All Grades</span>
              <ArrowRight className="h-4 w-4 text-lavender" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-reveal-stagger
            className="mt-12 grid gap-8 md:grid-cols-2"
          >
            {MAKHANA_GRADES.map((grade) => (
              <article
                key={grade.id}
                data-reveal-item
                className="flex flex-col border border-lavender/25 bg-navy"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-lavender/20 bg-indigo">
                  <img
                    src={grade.image}
                    alt={grade.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
                    {grade.code}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                    {grade.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/85">
                    {grade.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-lavender/20 pt-4">
                    <Link
                      to={`/contact?grade=${grade.id}`}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-violet px-3 py-2 text-xs font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/products#${grade.id}`}
                      className="text-xs font-medium text-lavender underline-offset-4 hover:text-white hover:underline"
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
      <section className="bg-gradient-royal border-y border-lavender/25 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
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
                className="border border-lavender/25 bg-navy p-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-lavender">
                  {item.code}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bihar Sourcing & Heritage Story with ScrollTextReveal */}
      <section className="border-b border-lavender/20 bg-indigo py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
            {HOME_DATA.heritageStory.eyebrow}
          </p>
          <ScrollTextReveal
            text={HOME_DATA.heritageStory.revealText}
            className="mt-6 max-w-4xl font-serif text-3xl font-semibold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl"
          />

          <div data-reveal className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div className="aspect-video overflow-hidden border border-lavender/25 bg-navy">
              <img
                src={HOME_DATA.heritageStory.image}
                alt={HOME_DATA.heritageStory.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="border border-lavender/25 bg-navy p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                {HOME_DATA.heritageStory.caption}
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Export Preview Split Sections */}
      <section className="bg-royal py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-2">
          <article data-reveal className="flex flex-col border border-lavender/25 bg-navy">
            <div className="aspect-[4/3] overflow-hidden border-b border-lavender/20 bg-indigo">
              <img
                src={HOME_DATA.qualityPreview.image}
                alt={HOME_DATA.qualityPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                {HOME_DATA.qualityPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                {HOME_DATA.qualityPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85 sm:text-base">
                {HOME_DATA.qualityPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-lavender/20 pt-5 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                  <span>Visual and sieve size sorting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                  <span>Moisture barrier inner export liners</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.qualityPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
                >
                  <span>{HOME_DATA.qualityPreview.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article data-reveal className="flex flex-col border border-lavender/25 bg-navy">
            <div className="aspect-[4/3] overflow-hidden border-b border-lavender/20 bg-indigo">
              <img
                src={HOME_DATA.exportPreview.image}
                alt={HOME_DATA.exportPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                {HOME_DATA.exportPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                {HOME_DATA.exportPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85 sm:text-base">
                {HOME_DATA.exportPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-lavender/20 pt-5 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                  <span>Bulk master cartons and custom formats</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                  <span>Buyer aligned export documentation</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.exportPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
                >
                  <span>{HOME_DATA.exportPreview.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
