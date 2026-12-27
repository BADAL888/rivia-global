import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { HOME_DATA } from '../data/pages';
import { MAKHANA_GRADES } from '../data/products';
import { SITE_CONFIG } from '../data/site';
import { prefersReducedMotion, useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';

function formatBiharTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export function HomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [biharTime, setBiharTime] = useState(() => formatBiharTime());

  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `${SITE_CONFIG.brandName} | Indian Makhana Export from Bihar, India`,
      description:
        'Rivia Global supplies export grade 5 Suta, 6 Suta, and 6+ Suta Indian Makhana (Euryale ferox) sourced from Bihar, India for global food buyers.',
      path: '/',
    });

    const timer = window.setInterval(() => {
      setBiharTime(formatBiharTime());
    }, 30000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  // Slow-air breeze sway across all Euryale ferox botanical cutouts
  useEffect(() => {
    const root = pageRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const airFlowers = gsap.utils.toArray<HTMLElement>('[data-air-flower]', root);
      airFlowers.forEach((flower, idx) => {
        const origin = flower.dataset.airOrigin ?? '50% 50%';
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.to(flower, {
          rotation: dir * (2.2 + (idx % 3) * 0.6),
          x: dir * (4 + (idx % 3) * 1.5),
          y: -dir * (3 + (idx % 2) * 3),
          scale: 1 + (idx % 2) * 0.018,
          transformOrigin: origin,
          duration: 5.2 + (idx % 4) * 0.65,
          delay: (idx % 3) * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  const headlineLines = HOME_DATA.hero.headline.split('\n');

  return (
    <div ref={pageRef}>
      {/* Botanical Soft Sand Hero with Layered Euryale ferox Cutouts */}
      <section className="relative min-h-[560px] overflow-hidden border-b border-ink/20 bg-sand lg:min-h-[650px]">
        {/* Hanging Euryale ferox blossom top-left */}
        <img
          data-air-flower
          data-air-origin="50% 0%"
          src={HOME_DATA.hero.flowers.hanging.src}
          alt={HOME_DATA.hero.flowers.hanging.alt}
          className="pointer-events-none absolute -top-2 -left-6 w-36 select-none opacity-90 sm:-left-6 sm:w-64 lg:left-2 lg:w-80"
        />

        {/* Upright side-profile thorny bloom rising at bottom-left */}
        <img
          data-air-flower
          data-air-origin="50% 100%"
          src={HOME_DATA.hero.flowers.profile.src}
          alt={HOME_DATA.hero.flowers.profile.alt}
          className="pointer-events-none absolute -bottom-3 -left-8 w-32 select-none opacity-88 sm:-left-6 sm:bottom-0 sm:w-52 lg:left-4 lg:w-64"
        />

        {/* Mid-left three-quarter bloom accent on wide screens */}
        <img
          data-air-flower
          src={HOME_DATA.hero.flowers.bloom.src}
          alt={HOME_DATA.hero.flowers.bloom.alt}
          className="pointer-events-none absolute top-1/2 -left-16 hidden w-44 -translate-y-1/2 select-none opacity-85 xl:block xl:w-52"
        />

        {/* Symmetrical spiky star blossom upper-right */}
        <img
          data-air-flower
          src={HOME_DATA.hero.flowers.star.src}
          alt={HOME_DATA.hero.flowers.star.alt}
          className="pointer-events-none absolute top-20 -right-12 hidden w-44 select-none opacity-85 sm:block lg:top-24 lg:right-6 lg:w-56"
        />

        {/* Overhead blossom tucked bottom-right */}
        <img
          data-air-flower
          src={HOME_DATA.hero.flowers.top.src}
          alt={HOME_DATA.hero.flowers.top.alt}
          className="pointer-events-none absolute -right-8 bottom-1 w-32 select-none opacity-85 sm:-right-8 sm:bottom-4 sm:w-60 lg:right-4 lg:w-72"
        />

        {/* Live Bihar IST corner badge matching reference */}
        <div className="relative z-10 mx-auto flex max-w-7xl justify-end px-4 pt-6 sm:px-8">
          <div className="inline-flex flex-col items-center rounded-[999px] border border-ink/30 bg-sage px-4 py-1.5 text-center text-ink">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">
              Bihar · IST
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-ink">
              {biharTime}
            </span>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-28 text-center sm:px-8 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.origin}
          </p>
          <h1 className="mt-5 font-serif text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-ink/85 sm:text-lg">
            {HOME_DATA.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={HOME_DATA.hero.primaryCta.to}
              className="inline-flex items-center gap-2 rounded-[999px] bg-ink px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
            >
              <span>{HOME_DATA.hero.primaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
            </Link>
            <Link
              to={HOME_DATA.hero.secondaryCta.to}
              className="inline-flex items-center gap-2 rounded-[999px] border border-ink/35 bg-card px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-violet hover:text-violet active:scale-98"
            >
              <span>{HOME_DATA.hero.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Full-Bleed Bihar Wetlands Band matching reference center landscape */}
      <section className="relative h-[320px] overflow-hidden border-b border-ink/20 bg-ink sm:h-[400px] lg:h-[460px]">
        <img
          src={HOME_DATA.heritageStory.image}
          alt={HOME_DATA.heritageStory.imageAlt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink/40"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-sage">
            {SITE_CONFIG.origin} · Euryale ferox
          </p>
          <p className="mt-3 font-serif text-4xl font-semibold tracking-wider text-white uppercase sm:text-6xl lg:text-7xl">
            {SITE_CONFIG.brandName}
          </p>
        </div>
      </section>

      {/* Numbered Product Grades (01, 02, 03) framed by Botanical Blooms */}
      <section className="relative overflow-hidden border-b border-ink/20 bg-sand py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                EXPORT GRADES
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Three graded Suta selections
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:text-violet"
            >
              <span>Compare All Grades</span>
              <ArrowRight className="h-4 w-4 text-violet" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative mt-14">
            {/* Bloom drifting behind top-left Card 01 */}
            <img
              data-air-flower
              src={HOME_DATA.hero.flowers.bloom.src}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="pointer-events-none absolute -top-20 -left-10 z-0 hidden w-56 select-none opacity-80 lg:block xl:-left-14 xl:w-64"
            />

            {/* Upright thorny Euryale ferox bloom rising behind Card 03 */}
            <img
              data-air-flower
              data-air-origin="50% 100%"
              src={HOME_DATA.hero.flowers.upright.src}
              alt={HOME_DATA.hero.flowers.upright.alt}
              decoding="async"
              className="pointer-events-none absolute -top-24 -right-10 z-0 hidden w-72 select-none opacity-90 lg:block xl:-right-12 xl:w-80"
            />

            {/* Star blossom peeking behind bottom-right of Card 03 */}
            <img
              data-air-flower
              src={HOME_DATA.hero.flowers.star.src}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="pointer-events-none absolute -right-12 -bottom-20 z-0 hidden w-52 select-none opacity-80 lg:block xl:w-60"
            />

            <div
              data-reveal-stagger
              className="relative z-10 grid gap-8 md:grid-cols-3"
            >
              {MAKHANA_GRADES.map((grade) => (
                <article
                  key={grade.id}
                  data-reveal-item
                  className="relative flex flex-col rounded-xl border border-ink/25 bg-card"
                >
                  {/* Floating numbered circular badge overlapping top-left corner */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-4 -left-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-ink bg-ink font-mono text-xs font-semibold text-sand"
                  >
                    {grade.code}
                  </span>

                  <div className="aspect-[4/3] overflow-hidden rounded-t-xl border-b border-ink/20 bg-stone">
                    <img
                      src={grade.image}
                      alt={grade.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-violet">
                      GRADE {grade.code}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                      {grade.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">
                      {grade.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-4">
                      <Link
                        to={`/contact?grade=${grade.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/products#${grade.id}`}
                        className="text-xs font-medium text-ink underline-offset-4 hover:text-violet hover:underline"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-ink/20 bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {HOME_DATA.intro.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {HOME_DATA.intro.title}
            </h2>
          </div>
          <div data-reveal className="rounded-xl border border-ink/25 bg-card p-6 sm:p-8">
            <p className="text-base leading-relaxed text-ink/90 sm:text-lg">
              {HOME_DATA.intro.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-ink/15 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-violet">
              <span>Origin: {SITE_CONFIG.origin}</span>
              <span>Botanical: Euryale ferox</span>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Stone Band: Why Choose Rivia Global + Elliptical Pill Highlights */}
      <section className="border-b border-ink/20 bg-stone py-20 text-ink lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {HOME_DATA.whyChoose.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {HOME_DATA.whyChoose.title}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/80 sm:text-base">
              Dependable Bihar sourcing paired with disciplined grading and responsive B2B buyer communication.
            </p>
          </div>

          <div data-reveal-stagger className="space-y-4">
            {HOME_DATA.whyChoose.items.map((item) => (
              <div
                key={item.code}
                data-reveal-item
                className="flex flex-col gap-1.5 rounded-[999px] border border-ink bg-ink px-7 py-4 text-sand sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.16em] text-sage">
                    {item.code}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-sand/80 sm:max-w-xs sm:text-right">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bihar Sourcing & Heritage Story with ScrollTextReveal */}
      <section className="relative overflow-hidden border-b border-ink/20 bg-sand py-20 lg:py-24">
        <img
          data-air-flower
          data-air-origin="50% 100%"
          src={HOME_DATA.hero.flowers.profile.src}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="pointer-events-none absolute -top-6 -right-12 hidden w-56 select-none opacity-80 lg:block xl:w-64"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
            {HOME_DATA.heritageStory.eyebrow}
          </p>
          <ScrollTextReveal
            text={HOME_DATA.heritageStory.revealText}
            className="mt-6 max-w-4xl font-serif text-3xl font-semibold leading-snug tracking-tight text-ink sm:text-4xl lg:text-5xl"
          />

          <div data-reveal className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div className="aspect-video overflow-hidden rounded-xl border border-ink/25 bg-stone">
              <img
                src={HOME_DATA.heritageStory.image}
                alt={HOME_DATA.heritageStory.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-xl border border-ink/25 bg-card p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-ink/90 sm:text-base">
                {HOME_DATA.heritageStory.caption}
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Export Preview Split Sections */}
      <section className="bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2">
          <article data-reveal className="flex flex-col rounded-xl border border-ink/25 bg-card">
            <div className="aspect-[4/3] overflow-hidden rounded-t-xl border-b border-ink/20 bg-stone">
              <img
                src={HOME_DATA.qualityPreview.image}
                alt={HOME_DATA.qualityPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                {HOME_DATA.qualityPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
                {HOME_DATA.qualityPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/85 sm:text-base">
                {HOME_DATA.qualityPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-ink/15 pt-5 text-sm text-ink">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>Visual and sieve size sorting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>Moisture barrier inner export liners</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.qualityPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
                >
                  <span>{HOME_DATA.qualityPreview.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article data-reveal className="flex flex-col rounded-xl border border-ink/25 bg-card">
            <div className="aspect-[4/3] overflow-hidden rounded-t-xl border-b border-ink/20 bg-stone">
              <img
                src={HOME_DATA.exportPreview.image}
                alt={HOME_DATA.exportPreview.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                {HOME_DATA.exportPreview.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
                {HOME_DATA.exportPreview.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/85 sm:text-base">
                {HOME_DATA.exportPreview.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-ink/15 pt-5 text-sm text-ink">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>Bulk master cartons and custom formats</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>Buyer aligned export documentation</span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to={HOME_DATA.exportPreview.ctaTo}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
                >
                  <span>{HOME_DATA.exportPreview.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
