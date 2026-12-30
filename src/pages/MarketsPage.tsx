import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';
import { PageHero } from '../components/PageHero';
import { MARKETS_DATA } from '../data/pages';
import { MAKHANA_GRADES } from '../data/products';
import { SITE_CONFIG } from '../data/site';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';
import { assetUrl } from '../lib/asset';

export function MarketsPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `Export & Global Markets | ${SITE_CONFIG.brandName}`,
      description:
        'Bulk Indian Makhana export capabilities, food grade moisture barrier packaging, private labelling evaluation, and buyer documentation from Bihar, India.',
      path: '/markets',
    });
  }, []);

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow={MARKETS_DATA.hero.eyebrow}
        title={MARKETS_DATA.hero.title}
        subtitle={MARKETS_DATA.hero.subtitle}
        floralLayout="markets"
      />

      {/* International Buyer Introduction */}
      <section className="border-b border-ink/15 bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              GLOBAL TRADE READINESS
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {MARKETS_DATA.intro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/85">
              {MARKETS_DATA.intro.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {MAKHANA_GRADES.map((grade) => (
                <Link
                  key={grade.id}
                  to={`/contact?grade=${grade.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-card px-4 py-2 text-xs font-medium text-ink transition-colors duration-300 hover:border-violet hover:bg-violet hover:text-white active:scale-98"
                >
                  <span>Enquire: {grade.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div data-reveal className="aspect-[4/3] overflow-hidden rounded-xl border border-ink/20 bg-stone">
            <img
              src={assetUrl(MARKETS_DATA.intro.image)}
              alt={MARKETS_DATA.intro.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-b border-ink/15 bg-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              EXPORT CAPABILITIES
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Bulk preparation, packing, and documentation
            </h2>
          </div>

          <div data-reveal-stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {MARKETS_DATA.capabilities.map((cap) => (
              <article
                key={cap.code}
                data-reveal-item
                className="rounded-xl border border-ink/20 bg-card p-6 sm:p-8"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-violet">
                  {cap.code}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {cap.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Private Labelling & Global Market Outlook */}
      <section className="bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-2">
          {SITE_CONFIG.privateLabeling.available && (
            <div data-reveal className="rounded-xl border border-ink/20 bg-ink p-8 text-sand">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">
                CUSTOM PACKAGING
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                {SITE_CONFIG.privateLabeling.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sand/90">
                {SITE_CONFIG.privateLabeling.note}
              </p>
            </div>
          )}

          <div data-reveal className="rounded-xl border border-ink/20 bg-card p-8 text-ink">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              {MARKETS_DATA.aspirations.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
              {MARKETS_DATA.aspirations.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/85">
              {MARKETS_DATA.aspirations.body}
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
