import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ensureGsapRegistered, prefersReducedMotion } from '../lib/gsap';

interface ScrollTextRevealProps {
  text: string;
  className?: string;
}

export function ScrollTextReveal({ text, className = '' }: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    ensureGsapRegistered();

    const spans = container.querySelectorAll<HTMLElement>('[data-word-span]');
    if (spans.length === 0) {
      return;
    }

    if (prefersReducedMotion()) {
      spans.forEach((span) => {
        span.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.5,
          },
        }
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [words]);

  return (
    <p ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} data-word-span className="inline-block opacity-100">
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </p>
  );
}
