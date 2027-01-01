import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';
import { PageHero } from '../components/PageHero';
import {
  GENERAL_PRODUCT_INFO,
  GRADE_COMPARISON_ROWS,
  MAKHANA_GRADES,
} from '../data/products';
import { SITE_CONFIG } from '../data/site';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo, buildOrganizationJsonLd } from '../lib/seo';
import { assetUrl } from '../lib/asset';

export function ProductsPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `Our Products | 5 Suta, 6 Suta & 6+ Suta Makhana | ${SITE_CONFIG.brandName}`,
      description:
        'Explore export grade Indian Makhana (Euryale ferox) from Bihar in 5 Suta, 6 Suta, and 6+ Suta selections for wholesale buyers, importers, and snack brands.',
      path: '/products',
      jsonLd: [
        buildOrganizationJsonLd(),
        ...MAKHANA_GRADES.map((grade) => ({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: grade.name,
          description: grade.summary,
          image: `${SITE_CONFIG.siteUrl}${grade.image}`,
          brand: {
            '@type': 'Brand',
            name: SITE_CONFIG.brandName,
          },
          category: 'Euryale ferox Popped Lotus Seeds',
        })),
      ],
    });
  }, []);

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow="OUR PRODUCTS"
        title="Indian Makhana graded for international B2B trade"
        subtitle="Cleanly sorted Euryale ferox kernels sourced from Bihar, India across 5 Suta, 6 Suta, and 6+ Suta commercial grades."
        floralLayout="products"
      />

      {/* General Specification Block */}
      <section className="border-b border-ink/20 bg-sand py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              GENERAL SPECIFICATION
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Baseline product profile across all grades
            </h2>
          </div>

          <dl
            data-reveal-stagger
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {GENERAL_PRODUCT_INFO.map((spec) => (
              <div
                key={spec.label}
                data-reveal-item
                className="rounded-xl border border-ink/25 bg-card p-5"
              >
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink/90">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Dedicated Showcase Cards */}
      <section className="border-b border-ink/20 bg-sand py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-8">
          {MAKHANA_GRADES.map((grade) => (
            <article
              key={grade.id}
              id={grade.id}
              data-reveal
              className="scroll-mt-24 grid overflow-hidden rounded-xl border border-ink/25 bg-card lg:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="aspect-[4/3] border-b border-ink/20 bg-stone lg:aspect-auto lg:border-r lg:border-b-0">
                <img
                  src={assetUrl(grade.image)}
                  alt={grade.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                    GRADE {grade.code}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                    {grade.name}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/90">
                    {grade.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {grade.gradeInfo}
                  </p>

                  <div className="mt-6 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                        Key Characteristics
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-ink/90">
                        {grade.characteristics.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-violet"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                        Commercial Applications
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-ink/90">
                        {grade.applications.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-ink/70"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-ink/75 sm:max-w-sm">
                    {grade.packagingAvailability}
                  </p>
                  <Link
                    to={`/contact?grade=${grade.id}`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Qualitative Grade Comparison Table */}
      <section className="bg-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              GRADE COMPARISON
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Selecting the right grade for your buyers
            </h2>
            <p className="mt-3 max-w-[680px] text-sm leading-relaxed text-ink/80">
              Qualitative positioning across our 5 Suta, 6 Suta, and 6+ Suta Makhana grades. Exact lot specifications and packing weights are confirmed directly with buyers upon enquiry.
            </p>
          </div>

          <div data-reveal className="mt-8 overflow-x-auto rounded-xl border border-ink/25 bg-card">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/20 bg-ink text-sand">
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-sage">
                    Grade
                  </th>
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-sage">
                    Visual Profile
                  </th>
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-sage">
                    Typical Buyer Fit
                  </th>
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-sage">
                    Packaging Approach
                  </th>
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-sage">
                    Supply Basis
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {GRADE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.gradeId} className="bg-card even:bg-sand/60">
                    <td className="px-5 py-4 font-serif text-lg font-semibold text-ink">
                      {row.gradeName}
                    </td>
                    <td className="px-5 py-4 text-ink/90">{row.visualProfile}</td>
                    <td className="px-5 py-4 text-ink/90">{row.typicalBuyerFit}</td>
                    <td className="px-5 py-4 text-ink/90">{row.packagingApproach}</td>
                    <td className="px-5 py-4 text-ink/90">{row.supplyBasis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
