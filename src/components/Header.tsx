import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/site';
import { prefersReducedMotion } from '../lib/gsap';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface HeaderProps {
  onOpenChange?: (isOpen: boolean) => void;
}

export function Header({ onOpenChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const line3Ref = useRef<HTMLSpanElement | null>(null);
  const wasOpenRef = useRef(false);
  const hasToggledRef = useRef(false);

  // Auto-close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);

  // Notify parent layout of drawer state
  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  // Body scroll lock & background inertness with guaranteed cleanup
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const targets = [
      document.getElementById('main-content'),
      document.querySelector('footer'),
    ].filter((el): el is HTMLElement => el !== null);

    const previousInertStates = targets.map((el) => ({
      el,
      hadAttr: el.hasAttribute('inert'),
      propValue: 'inert' in el ? (el as HTMLElement & { inert: boolean }).inert : false,
    }));

    targets.forEach((el) => {
      el.setAttribute('inert', '');
      if ('inert' in el) {
        (el as HTMLElement & { inert: boolean }).inert = true;
      }
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      previousInertStates.forEach(({ el, hadAttr, propValue }) => {
        if (!hadAttr) {
          el.removeAttribute('inert');
        }
        if ('inert' in el) {
          (el as HTMLElement & { inert: boolean }).inert = propValue;
        }
      });
    };
  }, [isOpen]);

  // Escape key handler, Tab/Shift+Tab focus trap, & focus restoration
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 20);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setIsOpen(false);
          return;
        }

        if (event.key === 'Tab') {
          const drawer = drawerRef.current;
          const toggleButton = toggleButtonRef.current;
          const drawerFocusables = drawer
            ? Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
                (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
              )
            : [];

          const focusables = [toggleButton, ...drawerFocusables].filter(
            (el): el is HTMLElement => el !== null
          );

          if (focusables.length === 0) {
            return;
          }

          event.preventDefault();
          const active = document.activeElement as HTMLElement | null;
          const currentIndex = active ? focusables.indexOf(active) : -1;

          if (currentIndex === -1) {
            const targetIndex = event.shiftKey ? focusables.length - 1 : 0;
            focusables[targetIndex]?.focus();
            return;
          }

          const nextIndex = event.shiftKey
            ? (currentIndex - 1 + focusables.length) % focusables.length
            : (currentIndex + 1) % focusables.length;
          focusables[nextIndex]?.focus();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus();
    }
    return undefined;
  }, [isOpen]);

  // GSAP 3-line hamburger morph & staggered drawer link entrance
  useEffect(() => {
    if (!hasToggledRef.current) {
      if (!isOpen) {
        return;
      }
      hasToggledRef.current = true;
    }

    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    const l3 = line3Ref.current;
    const drawer = drawerRef.current;

    if (!l1 || !l2 || !l3) {
      return;
    }

    const reduced = prefersReducedMotion();
    const duration = reduced ? 0 : 0.32;

    if (isOpen) {
      gsap.to(l1, { y: 7, rotation: 45, duration, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(l2, {
        scaleX: 0,
        opacity: 0,
        duration: reduced ? 0 : 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(l3, { y: -7, rotation: -45, duration, ease: 'power3.out', overwrite: 'auto' });

      if (drawer && !reduced) {
        const items = drawer.querySelectorAll<HTMLElement>('[data-drawer-item]');
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.05,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform,opacity,visibility',
          }
        );
      }
    } else {
      gsap.to(l1, { y: 0, rotation: 0, duration, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(l2, { scaleX: 1, opacity: 1, duration, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(l3, { y: 0, rotation: 0, duration, ease: 'power3.out', overwrite: 'auto' });
    }

    return () => {
      gsap.killTweensOf([l1, l2, l3]);
      if (drawer) {
        const items = drawer.querySelectorAll<HTMLElement>('[data-drawer-item]');
        gsap.killTweensOf(items);
      }
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-lavender/20 bg-navy/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-3 text-white transition-opacity duration-300 hover:opacity-90"
          aria-label="Rivia Global Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-lavender/30 bg-indigo text-white transition-transform duration-300 group-active:scale-98">
            <BrandMark />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-tight text-white leading-none">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-lavender leading-none">
              Bihar, India
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4 text-lavender group-hover:text-navy" aria-hidden="true" />
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="site-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-sm border border-lavender/30 bg-indigo text-white transition-colors duration-300 hover:border-lavender hover:bg-violet active:scale-98"
          >
            <span
              ref={line1Ref}
              className="block h-[2px] w-5 origin-center bg-white"
              aria-hidden="true"
            />
            <span
              ref={line2Ref}
              className="block h-[2px] w-5 origin-center bg-white"
              aria-hidden="true"
            />
            <span
              ref={line3Ref}
              className="block h-[2px] w-5 origin-center bg-white"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="site-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Primary site navigation"
          className="bg-gradient-indigo absolute inset-x-0 top-full z-50 h-[calc(100dvh-100%)] overflow-y-auto border-t border-lavender/25 text-white"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:py-16">
            <nav aria-label="Full navigation menu">
              <p
                data-drawer-item
                className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-lavender"
              >
                Navigation
              </p>
              <ul className="divide-y divide-lavender/20 border-y border-lavender/20">
                {SITE_CONFIG.navItems.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path} data-drawer-item>
                      <Link
                        ref={idx === 0 ? firstLinkRef : undefined}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group flex items-center justify-between py-4 sm:py-5 transition-colors duration-300 ${
                          isActive ? 'text-lavender' : 'text-white hover:text-lavender'
                        }`}
                      >
                        <span className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs tracking-wider text-lavender/85">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                            {item.label}
                          </span>
                        </span>
                        <ArrowRight
                          className={`h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 ${
                            isActive ? 'text-lavender' : 'text-white/70 group-hover:text-lavender'
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div
              data-drawer-item
              className="flex flex-col justify-between gap-8 border border-lavender/25 bg-navy p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                  Export Desk
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-white">
                  {SITE_CONFIG.tagline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  {SITE_CONFIG.footerIntro}
                </p>
              </div>

              <div className="space-y-4 border-t border-lavender/20 pt-6 text-sm text-white/90">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-lavender" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors duration-300 hover:text-lavender"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-lavender" aria-hidden="true" />
                  <span>{SITE_CONFIG.origin}</span>
                </div>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-2 rounded-sm bg-violet px-3 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-lavender hover:text-navy active:scale-98"
                  >
                    <span>Start an Export Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
