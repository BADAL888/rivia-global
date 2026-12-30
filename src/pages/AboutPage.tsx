import { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';
import { PageHero } from '../components/PageHero';
import { ABOUT_DATA } from '../data/pages';
import { SITE_CONFIG } from '../data/site';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';
import { assetUrl } from '../lib/asset';

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `About Us | ${SITE_CONFIG.brandName}`,
      description:
        'Learn about Rivia Global, our agricultural roots in Bihar, India, family stewardship values, and transparent commitment to international Makhana buyers.',
      path: '/about',
    });
  }, []);

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow={ABOUT_DATA.hero.eyebrow}
        title={ABOUT_DATA.hero.title}
        subtitle={ABOUT_DATA.hero.subtitle}
        floralRich
        floralLayout="about"
      />

      {/* Our Story */}
      <section className="border-b border-ink/20 bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {ABOUT_DATA.ourStory.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {ABOUT_DATA.ourStory.title}
            </h2>
          </div>
          <div data-reveal className="space-y-5 text-base leading-relaxed text-ink/90">
            {ABOUT_DATA.ourStory.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Grandfather's Legacy */}
      <section className="border-b border-ink/20 bg-stone py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {ABOUT_DATA.legacy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {ABOUT_DATA.legacy.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85">
              {ABOUT_DATA.legacy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div data-reveal className="aspect-video overflow-hidden rounded-xl border border-ink/25 bg-card">
            <img
              src={assetUrl(ABOUT_DATA.legacy.image)}
              alt={ABOUT_DATA.legacy.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Roots in Bihar */}
      <section className="border-b border-ink/20 bg-ink py-20 text-sand lg:py-24">
        <div data-reveal className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">
            {ABOUT_DATA.biharRoots.eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold text-white sm:text-4xl">
            {ABOUT_DATA.biharRoots.title}
          </h2>
          <p className="mt-5 max-w-[680px] text-base leading-relaxed text-sand/85 sm:text-lg">
            {ABOUT_DATA.biharRoots.body}
          </p>
        </div>
      </section>

      {/* Business Philosophy */}
      <section className="border-b border-ink/20 bg-sand py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {ABOUT_DATA.philosophy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {ABOUT_DATA.philosophy.title}
            </h2>
          </div>

          <div data-reveal-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {ABOUT_DATA.philosophy.items.map((item) => (
              <article
                key={item.code}
                data-reveal-item
                className="rounded-xl border border-ink/25 bg-card p-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-violet">
                  {item.code}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Commitment */}
      <section className="bg-sand py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-8">
          <div data-reveal-stagger className="grid gap-8 md:grid-cols-2">
            <div data-reveal-item className="rounded-xl border border-ink/25 bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                PURPOSE
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
                {ABOUT_DATA.missionVision.missionTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/85">
                {ABOUT_DATA.missionVision.missionBody}
              </p>
            </div>
            <div data-reveal-item className="rounded-xl border border-ink/25 bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                DIRECTION
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
                {ABOUT_DATA.missionVision.visionTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/85">
                {ABOUT_DATA.missionVision.visionBody}
              </p>
            </div>
          </div>

          <div data-reveal className="rounded-xl border border-ink/25 bg-card p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {ABOUT_DATA.commitment.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
              {ABOUT_DATA.commitment.title}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {ABOUT_DATA.commitment.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
