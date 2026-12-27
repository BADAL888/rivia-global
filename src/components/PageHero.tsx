import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/gsap';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  variant?: 'sand' | 'stone';
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = 'sand',
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) {
      return;
    }
    const ctx = gsap.context(() => {
      const floaters = gsap.utils.toArray<HTMLElement>('[data-hero-flower]', el);
      floaters.forEach((node, idx) => {
        gsap.to(node, {
          rotation: idx % 2 === 0 ? 2.8 : -2.6,
          x: idx % 2 === 0 ? 5 : -5,
          y: idx % 2 === 0 ? 6 : -6,
          transformOrigin: '50% 50%',
          duration: 5.2 + idx * 0.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, el);
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`relative overflow-hidden border-b border-ink/20 ${
        variant === 'stone' ? 'bg-stone' : 'bg-sand'
      } text-ink`}
    >
      <img
        data-hero-flower
        src="/images/flower-top.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-12 hidden w-56 opacity-80 select-none md:block lg:w-72"
      />
      <img
        data-hero-flower
        src="/images/flower-bloom.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 w-32 opacity-80 select-none md:right-36 md:-bottom-10 md:w-44 lg:right-48 lg:w-52"
      />
      <img
        data-hero-flower
        src="/images/flower-star.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-12 hidden w-44 -translate-y-1/2 opacity-75 select-none xl:block"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[680px] text-base leading-relaxed text-ink/85 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
