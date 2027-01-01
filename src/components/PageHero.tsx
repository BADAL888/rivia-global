import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/gsap';
import { assetUrl } from '../lib/asset';

export type FloralLayout =
  | 'about'
  | 'products'
  | 'quality'
  | 'markets'
  | 'contact'
  | 'privacy';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  variant?: 'sand' | 'stone';
  floralRich?: boolean;
  floralLayout?: FloralLayout;
}

interface FlowerPlacement {
  src: string;
  wrapperClass: string;
  airOrigin?: string;
}

interface PetalPlacement {
  className: string;
  fill: string;
}

interface FloralPreset {
  flowers: readonly FlowerPlacement[];
  petals: readonly PetalPlacement[];
}

const FLORAL_PRESETS: Record<FloralLayout, FloralPreset> = {
  // All-around classic botanical wreath
  about: {
    flowers: [
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-4 -left-8 w-36 -rotate-6 opacity-90 sm:-top-5 sm:-left-6 sm:w-52 lg:left-0 lg:w-72',
        airOrigin: '50% 0%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass: '-top-10 left-[22%] hidden w-28 rotate-12 opacity-80 md:block lg:w-36',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-top-6 -right-8 w-36 rotate-12 opacity-88 sm:-top-8 sm:-right-6 sm:w-52 lg:right-0 lg:w-68',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'top-1/2 -left-12 hidden w-32 -translate-y-1/2 -rotate-12 opacity-85 sm:block md:w-44 lg:-left-10 lg:w-52',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'top-[44%] -right-12 hidden w-32 -translate-y-1/2 -scale-x-100 rotate-[18deg] opacity-85 sm:block md:w-44 lg:-right-10 lg:w-56',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          '-bottom-6 -left-6 w-32 rotate-6 opacity-90 sm:-bottom-5 sm:-left-4 sm:w-44 lg:left-2 lg:w-60',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass: '-bottom-12 left-[23%] hidden w-36 -rotate-[15deg] opacity-80 lg:block',
      },
      {
        src: '/images/flower-upright.png',
        wrapperClass:
          '-bottom-4 -right-6 w-36 -scale-x-100 -rotate-6 opacity-90 sm:-right-4 sm:w-48 lg:right-2 lg:w-64',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass: '-bottom-9 right-[20%] hidden w-28 rotate-[22deg] opacity-80 md:block lg:w-36',
      },
    ],
    petals: [
      { className: 'top-[14%] left-[18%] h-5 w-3 rotate-[24deg] opacity-75', fill: '#B9A2EF' },
      { className: 'top-[18%] right-[20%] h-4 w-2.5 -rotate-[32deg] opacity-70', fill: '#7138C8' },
      { className: 'top-[38%] left-[10%] hidden h-6 w-3.5 rotate-[55deg] opacity-65 sm:block', fill: '#9A6AD8' },
      { className: 'top-[34%] right-[11%] hidden h-5 w-3 -rotate-[48deg] opacity-70 sm:block', fill: '#B9A2EF' },
      { className: 'bottom-[24%] left-[15%] hidden h-4 w-2.5 -rotate-[20deg] opacity-75 md:block', fill: '#7138C8' },
      { className: 'bottom-[20%] right-[16%] h-5 w-3 rotate-[40deg] opacity-70', fill: '#9A6AD8' },
      { className: 'bottom-[12%] left-[38%] hidden h-4 w-2.5 rotate-[68deg] opacity-65 lg:block', fill: '#B9A2EF' },
      { className: 'top-[10%] right-[36%] hidden h-4 w-2.5 -rotate-[62deg] opacity-65 lg:block', fill: '#9A6AD8' },
    ],
  },

  // Diagonal cascade: rich top-right cluster sweeping down to bottom-left
  products: {
    flowers: [
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-5 -right-6 w-36 -scale-x-100 rotate-6 opacity-92 sm:-top-6 sm:-right-4 sm:w-56 lg:right-2 lg:w-76',
        airOrigin: '50% 0%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          'top-[6%] right-[14%] hidden w-28 -rotate-[18deg] opacity-85 md:block lg:right-[18%] lg:w-40',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'top-[24%] -right-14 w-28 -scale-x-100 rotate-[24deg] opacity-85 sm:w-40 lg:-right-8 lg:w-52',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-top-10 -left-10 w-32 -rotate-[18deg] opacity-82 sm:w-44 lg:-top-12 lg:left-6 lg:w-56',
      },
      {
        src: '/images/flower-upright.png',
        wrapperClass:
          '-bottom-5 -left-6 w-36 rotate-6 opacity-92 sm:-left-4 sm:w-52 lg:left-2 lg:w-72',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          '-bottom-8 left-[15%] hidden w-36 -rotate-[12deg] opacity-84 md:block lg:left-[18%] lg:w-48',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'bottom-[18%] -left-12 hidden w-32 rotate-[16deg] opacity-78 sm:block lg:-left-10 lg:w-44',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          '-bottom-10 -right-8 w-28 rotate-[15deg] opacity-82 sm:-right-6 sm:w-40 lg:right-8 lg:w-48',
      },
    ],
    petals: [
      { className: 'top-[12%] left-[24%] h-4 w-2.5 rotate-[48deg] opacity-70', fill: '#9A6AD8' },
      { className: 'top-[28%] right-[22%] hidden h-5 w-3 -rotate-[22deg] opacity-75 sm:block', fill: '#B9A2EF' },
      { className: 'top-[46%] left-[12%] hidden h-5 w-3 rotate-[64deg] opacity-65 md:block', fill: '#7138C8' },
      { className: 'bottom-[34%] right-[14%] h-4 w-2.5 -rotate-[52deg] opacity-70', fill: '#9A6AD8' },
      { className: 'bottom-[16%] right-[28%] hidden h-5 w-3 rotate-[30deg] opacity-75 lg:block', fill: '#B9A2EF' },
      { className: 'top-[16%] left-[44%] hidden h-4 w-2.5 -rotate-[38deg] opacity-65 lg:block', fill: '#7138C8' },
      { className: 'bottom-[28%] left-[22%] hidden h-4 w-2.5 rotate-[15deg] opacity-70 sm:block', fill: '#B9A2EF' },
    ],
  },

  // Rising wetland meadow along the bottom & lower flanks with airy upper accents
  quality: {
    flowers: [
      {
        src: '/images/flower-upright.png',
        wrapperClass:
          '-bottom-5 -left-8 w-36 rotate-[8deg] opacity-90 sm:-left-6 sm:w-48 lg:left-0 lg:w-64',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          '-bottom-10 left-[14%] hidden w-36 -rotate-[10deg] opacity-82 sm:block md:left-[16%] md:w-44 lg:w-52',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-bottom-14 left-[36%] hidden w-36 rotate-[18deg] opacity-72 lg:block',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          '-bottom-10 right-[18%] hidden w-32 -rotate-[14deg] opacity-82 md:block lg:w-44',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          '-bottom-5 -right-8 w-36 -scale-x-100 -rotate-[6deg] opacity-90 sm:-right-6 sm:w-48 lg:right-0 lg:w-64',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'top-[16%] -left-12 w-28 rotate-[20deg] opacity-80 sm:w-36 lg:top-[12%] lg:-left-8 lg:w-48',
      },
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-4 -right-8 w-32 -scale-x-100 -rotate-[8deg] opacity-88 sm:-top-5 sm:-right-6 sm:w-48 lg:right-4 lg:w-64',
        airOrigin: '50% 0%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          'top-[40%] -right-12 hidden w-28 rotate-[30deg] opacity-75 sm:block md:w-36 lg:-right-8 lg:w-40',
      },
    ],
    petals: [
      { className: 'top-[12%] left-[26%] h-4 w-2.5 -rotate-[34deg] opacity-70', fill: '#B9A2EF' },
      { className: 'top-[16%] right-[24%] h-5 w-3 rotate-[42deg] opacity-75', fill: '#7138C8' },
      { className: 'top-[32%] left-[15%] hidden h-5 w-3 rotate-[18deg] opacity-65 sm:block', fill: '#9A6AD8' },
      { className: 'top-[30%] right-[16%] hidden h-4 w-2.5 -rotate-[60deg] opacity-70 md:block', fill: '#B9A2EF' },
      { className: 'bottom-[30%] left-[9%] hidden h-5 w-3 -rotate-[44deg] opacity-70 sm:block', fill: '#7138C8' },
      { className: 'bottom-[26%] right-[10%] h-4 w-2.5 rotate-[50deg] opacity-75', fill: '#9A6AD8' },
      { className: 'top-[10%] left-[52%] hidden h-4 w-2.5 rotate-[25deg] opacity-60 lg:block', fill: '#B9A2EF' },
      { className: 'bottom-[18%] right-[36%] hidden h-4 w-2.5 -rotate-[22deg] opacity-65 lg:block', fill: '#9A6AD8' },
    ],
  },

  // Wide asymmetric side wings framing from left & right outer edges
  markets: {
    flowers: [
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          'top-[10%] -left-12 w-32 rotate-[12deg] opacity-88 sm:-left-10 sm:w-44 lg:-left-8 lg:w-56',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          'top-[44%] -left-14 hidden w-36 -translate-y-1/2 -rotate-[22deg] opacity-82 sm:block md:w-48 lg:-left-10 lg:w-56',
      },
      {
        src: '/images/flower-upright.png',
        wrapperClass:
          '-bottom-8 -left-10 w-32 rotate-[14deg] opacity-86 sm:w-44 lg:left-2 lg:w-56',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          '-top-8 left-[32%] hidden w-24 -rotate-[18deg] opacity-72 lg:block lg:w-32',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-top-6 -right-10 w-32 -scale-x-100 rotate-[18deg] opacity-86 sm:w-44 lg:-top-8 lg:right-4 lg:w-56',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          'top-[48%] -right-12 hidden w-36 -translate-y-1/2 -scale-x-100 rotate-[10deg] opacity-85 sm:block md:w-48 lg:-right-8 lg:w-60',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          '-bottom-10 -right-10 w-36 -scale-x-100 -rotate-[14deg] opacity-88 sm:w-48 lg:right-0 lg:w-64',
      },
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-6 right-[26%] hidden w-28 rotate-[6deg] opacity-70 lg:block lg:w-36',
        airOrigin: '50% 0%',
      },
    ],
    petals: [
      { className: 'top-[14%] left-[20%] h-5 w-3 -rotate-[28deg] opacity-70', fill: '#7138C8' },
      { className: 'top-[22%] right-[20%] h-4 w-2.5 rotate-[36deg] opacity-75', fill: '#B9A2EF' },
      { className: 'top-[62%] left-[15%] hidden h-5 w-3 rotate-[50deg] opacity-65 md:block', fill: '#9A6AD8' },
      { className: 'top-[66%] right-[17%] hidden h-4 w-2.5 -rotate-[44deg] opacity-70 sm:block', fill: '#7138C8' },
      { className: 'bottom-[12%] left-[29%] hidden h-4 w-2.5 rotate-[62deg] opacity-70 lg:block', fill: '#B9A2EF' },
      { className: 'bottom-[14%] right-[30%] hidden h-5 w-3 -rotate-[30deg] opacity-65 lg:block', fill: '#9A6AD8' },
      { className: 'bottom-[24%] left-[20%] h-4 w-2.5 -rotate-[16deg] opacity-65', fill: '#B9A2EF' },
    ],
  },

  // Opposite diagonal sweep: lush top-left canopy flowing to bottom-right garden
  contact: {
    flowers: [
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-4 -left-8 w-36 rotate-[4deg] opacity-92 sm:-left-6 sm:w-52 lg:left-4 lg:w-72',
        airOrigin: '50% 0%',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-top-12 left-[18%] hidden w-32 rotate-[26deg] opacity-82 md:block lg:left-[20%] lg:w-44',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          'top-[34%] -left-12 hidden w-32 rotate-[18deg] opacity-82 sm:block md:w-40 lg:-left-8 lg:w-52',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          '-top-8 -right-8 w-32 -rotate-[16deg] opacity-82 sm:w-44 lg:top-0 lg:right-4 lg:w-52',
      },
      {
        src: '/images/flower-upright.png',
        wrapperClass:
          '-bottom-5 -right-8 w-36 -scale-x-100 -rotate-[8deg] opacity-92 sm:-right-6 sm:w-52 lg:right-2 lg:w-72',
        airOrigin: '50% 100%',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          '-bottom-10 right-[16%] hidden w-36 -scale-x-100 rotate-[14deg] opacity-84 md:block lg:right-[18%] lg:w-48',
      },
      {
        src: '/images/flower-star.png',
        wrapperClass:
          'bottom-[28%] -right-12 hidden w-28 rotate-[24deg] opacity-78 sm:block lg:-right-8 lg:w-40',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          '-bottom-10 -left-8 w-32 -rotate-[12deg] opacity-84 sm:w-44 lg:left-6 lg:w-52',
      },
    ],
    petals: [
      { className: 'top-[22%] right-[16%] h-5 w-3 -rotate-[40deg] opacity-75', fill: '#B9A2EF' },
      { className: 'top-[12%] right-[34%] hidden h-4 w-2.5 rotate-[58deg] opacity-65 lg:block', fill: '#7138C8' },
      { className: 'top-[28%] left-[18%] hidden h-4 w-2.5 rotate-[28deg] opacity-70 sm:block', fill: '#9A6AD8' },
      { className: 'bottom-[26%] left-[14%] h-5 w-3 -rotate-[22deg] opacity-75', fill: '#B9A2EF' },
      { className: 'bottom-[14%] left-[30%] hidden h-4 w-2.5 rotate-[44deg] opacity-65 md:block', fill: '#7138C8' },
      { className: 'bottom-[38%] right-[16%] hidden h-4 w-2.5 -rotate-[54deg] opacity-70 sm:block', fill: '#9A6AD8' },
      { className: 'bottom-[12%] right-[38%] hidden h-4 w-2.5 rotate-[18deg] opacity-65 lg:block', fill: '#B9A2EF' },
    ],
  },

  // Calm, understated gallery framing for Privacy Policy
  privacy: {
    flowers: [
      {
        src: '/images/flower-star.png',
        wrapperClass:
          '-top-8 -left-8 w-28 rotate-[14deg] opacity-76 sm:w-36 lg:-top-6 lg:left-6 lg:w-44',
      },
      {
        src: '/images/flower-hanging.png',
        wrapperClass:
          '-top-4 -right-8 w-32 -scale-x-100 rotate-[6deg] opacity-82 sm:w-44 lg:right-4 lg:w-56',
        airOrigin: '50% 0%',
      },
      {
        src: '/images/flower-top.png',
        wrapperClass:
          '-bottom-10 -left-8 w-32 -rotate-[16deg] opacity-80 sm:w-44 lg:left-8 lg:w-52',
      },
      {
        src: '/images/flower-bloom.png',
        wrapperClass:
          '-bottom-10 -right-10 w-32 -scale-x-100 rotate-[12deg] opacity-80 sm:w-44 lg:right-6 lg:w-52',
      },
      {
        src: '/images/flower-profile.png',
        wrapperClass:
          'top-[48%] -left-12 hidden w-28 -translate-y-1/2 rotate-[12deg] opacity-68 xl:block xl:w-36',
        airOrigin: '50% 100%',
      },
    ],
    petals: [
      { className: 'top-[22%] left-[18%] h-4 w-2.5 rotate-[30deg] opacity-65', fill: '#B9A2EF' },
      { className: 'top-[24%] right-[20%] h-4 w-2.5 -rotate-[38deg] opacity-60', fill: '#9A6AD8' },
      { className: 'bottom-[22%] left-[22%] hidden h-4 w-2.5 -rotate-[24deg] opacity-60 sm:block', fill: '#7138C8' },
      { className: 'bottom-[20%] right-[18%] h-5 w-3 rotate-[46deg] opacity-65', fill: '#B9A2EF' },
      { className: 'top-[12%] left-[46%] hidden h-3.5 w-2 rotate-[58deg] opacity-55 lg:block', fill: '#9A6AD8' },
    ],
  },
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = 'sand',
  floralRich = true,
  floralLayout = 'about',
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
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.to(node, {
          rotation: dir * 1.4,
          x: dir * 2.5,
          y: -dir * 2.5,
          transformOrigin: node.dataset.airOrigin ?? '50% 50%',
          duration: 6.4 + (idx % 4) * 0.8,
          delay: (idx % 3) * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, el);
    return () => {
      ctx.revert();
    };
  }, [floralLayout]);

  if (floralRich) {
    const preset = FLORAL_PRESETS[floralLayout];

    return (
      <section
        ref={heroRef}
        data-floral-layout={floralLayout}
        className={`relative min-h-[440px] overflow-hidden border-b border-ink/20 sm:min-h-[500px] lg:min-h-[560px] ${
          variant === 'stone' ? 'bg-stone' : 'bg-sand'
        } text-ink`}
      >
        {preset.flowers.map((flower, idx) => (
          <div
            key={`${floralLayout}-flower-${idx}`}
            className={`pointer-events-none absolute select-none ${flower.wrapperClass}`}
          >
            <img
              data-hero-flower
              data-air-origin={flower.airOrigin}
              src={assetUrl(flower.src)}
              alt=""
              aria-hidden="true"
              className="h-auto w-full"
            />
          </div>
        ))}

        {preset.petals.map((petal, idx) => (
          <div
            key={`${floralLayout}-petal-${idx}`}
            aria-hidden="true"
            className={`pointer-events-none absolute select-none ${petal.className}`}
          >
            <svg data-hero-flower viewBox="0 0 24 40" className="h-full w-full">
              <path
                d="M12 1C18 9 22 19 20 29C18.5 35.5 15.5 39 12 39C8.5 39 5.5 35.5 4 29C2 19 6 9 12 1Z"
                fill={petal.fill}
                fillOpacity="0.45"
              />
            </svg>
          </div>
        ))}

        {/* Centered editorial typography with generous floral breathing room */}
        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center sm:max-w-2xl sm:px-14 sm:py-28 lg:max-w-3xl lg:px-20 lg:py-36">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-[620px] text-base leading-relaxed text-ink/85 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={heroRef}
      className={`relative overflow-hidden border-b border-ink/20 ${
        variant === 'stone' ? 'bg-stone' : 'bg-sand'
      } text-ink`}
    >
      <div className="pointer-events-none absolute -top-10 -right-12 hidden w-56 opacity-80 select-none md:block lg:w-72">
        <img
          data-hero-flower
          src={assetUrl('/images/flower-top.png')}
          alt=""
          aria-hidden="true"
          className="h-auto w-full"
        />
      </div>
      <div className="pointer-events-none absolute -right-8 -bottom-8 w-32 opacity-80 select-none md:right-36 md:-bottom-10 md:w-44 lg:right-48 lg:w-52">
        <img
          data-hero-flower
          src={assetUrl('/images/flower-bloom.png')}
          alt=""
          aria-hidden="true"
          className="h-auto w-full"
        />
      </div>
      <div className="pointer-events-none absolute top-1/2 -right-12 hidden w-44 -translate-y-1/2 opacity-75 select-none xl:block">
        <img
          data-hero-flower
          src={assetUrl('/images/flower-star.png')}
          alt=""
          aria-hidden="true"
          className="h-auto w-full"
        />
      </div>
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
