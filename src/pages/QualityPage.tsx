import { useEffect, useRef, useState } from 'react';
import { CtaBanner } from '../components/CtaBanner';
import { PageHero } from '../components/PageHero';
import { QUALITY_DATA } from '../data/pages';
import { SITE_CONFIG } from '../data/site';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';
import { assetUrl } from '../lib/asset';

export function QualityPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `Quality Assurance | ${SITE_CONFIG.brandName}`,
      description:
        'Explore Rivia Global’s six stage Makhana quality workflow covering Bihar sourcing, hygienic sorting, moisture vigilance, barrier packaging, and export documentation.',
      path: '/quality',
    });
  }, []);

  const stageCount = QUALITY_DATA.stages.length;
  const activeStage = QUALITY_DATA.stages[activeStepIndex] ?? QUALITY_DATA.stages[0];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % stageCount;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + stageCount) % stageCount;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = stageCount - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveStepIndex(nextIndex);
      document.getElementById(`quality-tab-${QUALITY_DATA.stages[nextIndex]!.step}`)?.focus();
    }
  };

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow={QUALITY_DATA.hero.eyebrow}
        title={QUALITY_DATA.hero.title}
        subtitle={QUALITY_DATA.hero.subtitle}
        floralLayout="quality"
      />

      {/* Quality Intro */}
      <section className="border-b border-ink/20 bg-sand py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              QUALITY DISCIPLINE
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {QUALITY_DATA.intro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/85">
              {QUALITY_DATA.intro.body}
            </p>
          </div>
          <div data-reveal className="aspect-[4/3] overflow-hidden rounded-xl border border-ink/25 bg-card">
            <img
              src={assetUrl(QUALITY_DATA.intro.image)}
              alt={QUALITY_DATA.intro.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive 6-Stage Quality Protocol */}
      <section className="bg-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              SIX STAGE PROTOCOL
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Inspect every stage of handling
            </h2>
          </div>

          <div
            data-reveal
            className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="Quality assurance stages">
              {QUALITY_DATA.stages.map((stage, index) => {
                const isSelected = index === activeStepIndex;
                return (
                  <button
                    key={stage.step}
                    id={`quality-tab-${stage.step}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`quality-panel-${stage.step}`}
                    onClick={() => setActiveStepIndex(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-colors duration-300 active:scale-98 ${
                      isSelected
                        ? 'border-ink bg-ink text-sand'
                        : 'border-ink/25 bg-card text-ink hover:border-violet'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tracking-[0.18em] ${
                        isSelected ? 'text-sage' : 'text-violet'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="font-serif text-xl font-semibold leading-snug">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id={`quality-panel-${activeStage.step}`}
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`quality-tab-${activeStage.step}`}
              className="rounded-xl border border-ink/25 bg-card p-8 sm:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                STAGE {activeStage.step} OF 06
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                {activeStage.title}
              </h3>
              <p className="mt-4 font-serif text-xl font-medium text-ink">
                {activeStage.summary}
              </p>
              <p className="mt-4 border-t border-ink/15 pt-5 text-base leading-relaxed text-ink/85">
                {activeStage.detail}
              </p>
            </div>
          </div>

          {/* Full 6-card overview for rapid scanning */}
          <div
            data-reveal-stagger
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {QUALITY_DATA.stages.map((stage) => (
              <article
                key={stage.step}
                data-reveal-item
                className="rounded-xl border border-ink/25 bg-card p-6"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-violet">
                  STAGE {stage.step}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {stage.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Discuss lot inspection or sample verification with our team"
        description="Share your quality requirements and preferred Suta grade so we can coordinate sample dispatch and specification review."
      />
    </div>
  );
}
