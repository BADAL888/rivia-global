import { BookOpen, HeartHandshake } from 'lucide-react';
import { HOME_DATA } from '../data/pages';
import { assetUrl } from '../lib/asset';

const CAUSE_ICONS = [BookOpen, HeartHandshake] as const;

export function CommitmentToCareSection() {
  const { eyebrow, percentage, percentageLabel, headline, body, causes } =
    HOME_DATA.commitmentToCare;

  return (
    <section
      aria-labelledby="commitment-to-care-heading"
      className="relative overflow-hidden border-t border-ink/20 bg-sand py-16 lg:py-20"
    >
      {/* Delicate botanical framing behind the section edges */}
      <div className="pointer-events-none absolute -top-10 -right-10 hidden w-44 rotate-12 opacity-65 select-none md:block lg:w-52">
        <img
          data-air-flower
          src={assetUrl('/images/flower-star.png')}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      <div className="pointer-events-none absolute -bottom-10 -left-10 hidden w-44 -rotate-12 opacity-65 select-none md:block lg:w-52">
        <img
          data-air-flower
          src={assetUrl('/images/flower-bloom.png')}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[12%] hidden h-5 w-3 rotate-[28deg] opacity-60 select-none lg:block"
      >
        <svg data-air-flower viewBox="0 0 24 40" className="h-full w-full">
          <path
            d="M12 1C18 9 22 19 20 29C18.5 35.5 15.5 39 12 39C8.5 39 5.5 35.5 4 29C2 19 6 9 12 1Z"
            fill="#B9A2EF"
            fillOpacity="0.45"
          />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-[16%] hidden h-4 w-2.5 -rotate-[34deg] opacity-60 select-none lg:block"
      >
        <svg data-air-flower viewBox="0 0 24 40" className="h-full w-full">
          <path
            d="M12 1C18 9 22 19 20 29C18.5 35.5 15.5 39 12 39C8.5 39 5.5 35.5 4 29C2 19 6 9 12 1Z"
            fill="#7138C8"
            fillOpacity="0.35"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="rounded-2xl border border-ink/20 bg-stone p-6 sm:p-8 lg:p-10">
          {/* Header with subtle 7% visual highlight */}
          <div
            data-reveal
            className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                {eyebrow}
              </p>
              <h2
                id="commitment-to-care-heading"
                className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                {headline}
              </h2>
              <p className="mt-3 max-w-[600px] text-sm leading-relaxed text-ink/85 sm:text-base">
                {body}
              </p>
            </div>

            <div className="inline-flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border border-ink/25 bg-sage text-center text-ink sm:h-32 sm:w-32">
              <span className="font-serif text-4xl font-semibold leading-none tracking-tight text-ink sm:text-5xl">
                {percentage}
              </span>
              <span className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-ink/80">
                {percentageLabel}
              </span>
            </div>
          </div>

          {/* Two compact visual cause cards */}
          <div
            data-reveal-stagger
            className="mt-8 grid gap-6 md:grid-cols-2"
          >
            {causes.map((cause, idx) => {
              const Icon = CAUSE_ICONS[idx] ?? HeartHandshake;
              return (
                <article
                  key={cause.code}
                  data-reveal-item
                  className="group overflow-hidden rounded-xl border border-ink/20 bg-card transition-colors duration-300 hover:border-violet/50"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-ink/15 bg-sand">
                    <img
                      src={assetUrl(cause.image)}
                      alt={cause.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                        {cause.code}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-sage/60 text-ink">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                      {cause.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      {cause.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
