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
  const isDark = variant === 'dark';

  return (
    <section
      className={`border-b ${
        isDark
          ? 'border-gold/25 bg-forest text-white'
          : 'border-charcoal/15 bg-ivory text-charcoal'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-24">
        <p
          className={`font-mono text-xs uppercase tracking-[0.2em] ${
            isDark ? 'text-gold' : 'text-forest'
          }`}
        >
          {eyebrow}
        </p>
        <h1
          className={`mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl ${
            isDark ? 'text-white' : 'text-forest'
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-6 max-w-[680px] text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-ivory/85' : 'text-charcoal/85'
          }`}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
