interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  variant?: 'dark' | 'light';
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = 'dark',
}: PageHeroProps) {
  const isGradient = variant === 'dark';

  return (
    <section
      className={`border-b border-lavender/25 text-white ${
        isGradient ? 'bg-gradient-royal' : 'bg-indigo'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[680px] text-base leading-relaxed text-white/85 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
