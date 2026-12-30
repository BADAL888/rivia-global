import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MAKHANA_GRADES } from '../data/products';
import { SITE_CONFIG } from '../data/site';
import { prefersReducedMotion } from '../lib/gsap';
import { assetUrl } from '../lib/asset';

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

  const enabledSocialLinks = SITE_CONFIG.socialLinks.filter((social) => social.enabled);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-sand/95 text-ink backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center transition-opacity duration-300 hover:opacity-85"
          aria-label="Rivia Global Home"
        >
          <BrandMark className="h-12 w-auto sm:h-14" alt="Rivia Global" />
        </Link>

        {/* Desktop quick horizontal navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-300 xl:tracking-[0.14em] ${
                  isActive
                    ? 'font-semibold text-violet underline decoration-violet decoration-2 underline-offset-8'
                    : 'text-ink/80 hover:text-violet'
                }`}
              >
                {item.shortLabel}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Link
            to="/contact"
            className="hidden min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98 sm:inline-flex"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="site-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex min-h-[40px] items-center gap-2.5 rounded-full border px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 active:scale-98 sm:px-4 ${
              isOpen
                ? 'border-ink bg-ink text-sand hover:border-violet hover:bg-violet hover:text-white'
                : 'border-ink/25 bg-card text-ink hover:border-violet hover:text-violet'
            }`}
          >
            <span className="hidden sm:inline">{isOpen ? 'Close' : 'Menu'}</span>
            <span className="flex h-4 w-4 flex-col items-center justify-center gap-[5px]" aria-hidden="true">
              <span
                ref={line1Ref}
                className={`block h-[2px] w-4 origin-center transition-colors duration-300 ${
                  isOpen ? 'bg-sand' : 'bg-ink'
                }`}
              />
              <span
                ref={line2Ref}
                className={`block h-[2px] w-4 origin-center transition-colors duration-300 ${
                  isOpen ? 'bg-sand' : 'bg-ink'
                }`}
              />
              <span
                ref={line3Ref}
                className={`block h-[2px] w-4 origin-center transition-colors duration-300 ${
                  isOpen ? 'bg-sand' : 'bg-ink'
                }`}
              />
            </span>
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
          className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-100%)] overflow-x-hidden overflow-y-auto border-t border-ink/20 bg-sand text-ink"
        >
          {/* Subtle botanical framing inside full-screen menu */}
          <div className="pointer-events-none absolute -bottom-10 -right-10 hidden w-64 -scale-x-100 opacity-30 select-none md:block lg:w-80">
            <img
              src={assetUrl('/images/flower-upright.png')}
              alt=""
              aria-hidden="true"
              className="h-auto w-full"
            />
          </div>
          <div className="pointer-events-none absolute -top-6 -right-8 hidden w-48 -scale-x-100 opacity-25 select-none lg:block">
            <img
              src={assetUrl('/images/flower-hanging.png')}
              alt=""
              aria-hidden="true"
              className="h-auto w-full"
            />
          </div>

          <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:py-16">
            <nav aria-label="Full navigation menu">
              <p
                data-drawer-item
                className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-violet"
              >
                Navigation
              </p>
              <ul className="divide-y divide-ink/15 border-y border-ink/15">
                {SITE_CONFIG.navItems.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path} data-drawer-item>
                      <Link
                        ref={idx === 0 ? firstLinkRef : undefined}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group flex min-h-[56px] items-center justify-between py-4 transition-colors duration-300 sm:py-5 ${
                          isActive ? 'text-violet' : 'text-ink hover:text-violet'
                        }`}
                      >
                        <span className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs tracking-wider text-violet">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                            {item.label}
                          </span>
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            isActive
                              ? 'border-violet bg-violet text-white'
                              : 'border-ink/20 bg-card text-ink/60 group-hover:border-violet group-hover:text-violet'
                          }`}
                        >
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div
                data-drawer-item
                className="mt-8 flex flex-wrap items-center gap-3 text-xs text-ink/75"
              >
                <span className="font-mono uppercase tracking-[0.16em] text-violet">
                  Export Grades:
                </span>
                {MAKHANA_GRADES.map((grade) => (
                  <Link
                    key={grade.id}
                    to={`/products#${grade.id}`}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-ink/20 bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:border-violet hover:text-violet"
                  >
                    {grade.shortName}
                  </Link>
                ))}
              </div>
            </nav>

            <div
              data-drawer-item
              className="flex flex-col justify-between gap-8 rounded-2xl border border-ink/20 bg-stone p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                  Export Desk
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                  {SITE_CONFIG.tagline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink/85">
                  {SITE_CONFIG.footerIntro}
                </p>
              </div>

              <div className="space-y-4 border-t border-ink/15 pt-6 text-sm text-ink/90">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors duration-300 hover:text-violet"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                {SITE_CONFIG.whatsapp.enabled && (
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                    <a
                      href={SITE_CONFIG.whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-violet"
                    >
                      {SITE_CONFIG.whatsapp.number} (WhatsApp)
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>{SITE_CONFIG.origin}</span>
                </div>

                {enabledSocialLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {enabledSocialLinks.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-ink/25 bg-sand px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-300 hover:border-violet hover:text-violet"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98 sm:w-auto"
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
