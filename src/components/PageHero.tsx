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
  const bloomRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = bloomRef.current;
    if (!el || prefersReducedMotion()) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotation: 2.5,
        y: 6,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      className={`relative overflow-hidden border-b border-ink/20 ${
        variant === 'stone' ? 'bg-stone' : 'bg-sand'
      } text-ink`}
    >
      <img
        ref={bloomRef}
        src="/images/flower-top.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-14 hidden w-64 opacity-25 select-none md:block lg:w-80 lg:opacity-35"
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
