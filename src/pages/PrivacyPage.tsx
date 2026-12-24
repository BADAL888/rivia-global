import { useEffect } from 'react';
import { PageHero } from '../components/PageHero';
import { PRIVACY_DATA } from '../data/pages';
import { SITE_CONFIG } from '../data/site';
import { applyPageSeo } from '../lib/seo';

export function PrivacyPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
      description:
        'Privacy notice explaining how Rivia Global handles business contact details submitted through our B2B Makhana export enquiry form.',
      path: '/privacy',
    });
  }, []);

  return (
    <div>
      <PageHero
        eyebrow={PRIVACY_DATA.hero.eyebrow}
        title={PRIVACY_DATA.hero.title}
        subtitle={PRIVACY_DATA.hero.subtitle}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-8">
          {PRIVACY_DATA.sections.map((section) => (
            <article
              key={section.heading}
              className="border border-charcoal/15 bg-white p-6 sm:p-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/90">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
