import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { prefersReducedMotion } from '../lib/gsap';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const line3Ref = useRef<HTMLSpanElement | null>(null);
  const wasOpenRef = useRef(false);

  // Auto-close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);

  // Body scroll lock with guaranteed cleanup
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Escape key handler & focus management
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
      gsap.to(l1, { y: 7, rotation: 45, duration, ease: 'power3.out' });
      gsap.to(l2, { scaleX: 0, opacity: 0, duration: reduced ? 0 : 0.2, ease: 'power2.out' });
      gsap.to(l3, { y: -7, rotation: -45, duration, ease: 'power3.out' });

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
            clearProps: 'transform,opacity,visibility',
          }
        );
      }
    } else {
      gsap.to(l1, { y: 0, rotation: 0, duration, ease: 'power3.out' });
      gsap.to(l2, { scaleX: 1, opacity: 1, duration, ease: 'power2.out' });
      gsap.to(l3, { y: 0, rotation: 0, duration, ease: 'power3.out' });
    }
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/15 bg-ivory">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-3 text-forest transition-opacity duration-300 hover:opacity-85"
          aria-label="Rivia Global Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-forest text-ivory transition-transform duration-300 group-active:scale-98">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 6C14 11.5 12.5 17 12.5 21.5C12.5 25.6421 14.9624 29 18 29C21.0376 29 23.5 25.6421 23.5 21.5C23.5 17 22 11.5 18 6Z"
                stroke="#F4EFE5"
                strokeWidth="1.6"
              />
              <path
                d="M12.5 23C8.5 21.2 6.2 17.8 5.5 13.5C9.4 14.2 12.5 16.3 14.2 19.3"
                stroke="#C4A779"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M23.5 23C27.5 21.2 29.8 17.8 30.5 13.5C26.6 14.2 23.5 16.3 21.8 19.3"
                stroke="#C4A779"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="18" cy="21" r="2.2" fill="#C4A779" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-tight text-forest leading-none">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal/70 leading-none">
              Bihar, India
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-forest px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-charcoal active:scale-98"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="site-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-sm border border-charcoal/20 bg-white text-forest transition-colors duration-300 hover:border-forest active:scale-98"
          >
            <span
              ref={line1Ref}
              className="block h-[2px] w-5 origin-center bg-forest"
              aria-hidden="true"
            />
            <span
              ref={line2Ref}
              className="block h-[2px] w-5 origin-center bg-forest"
              aria-hidden="true"
            />
            <span
              ref={line3Ref}
              className="block h-[2px] w-5 origin-center bg-forest"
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
          className="fixed inset-x-0 top-[73px] bottom-0 z-50 overflow-y-auto border-t border-gold/25 bg-forest text-white"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:py-16">
            <nav aria-label="Full navigation menu">
              <p
                data-drawer-item
                className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-gold"
              >
                Navigation
              </p>
              <ul className="divide-y divide-white/15 border-y border-white/15">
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
                          isActive ? 'text-gold' : 'text-white hover:text-gold'
                        }`}
                      >
                        <span className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs tracking-wider text-gold/80">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                            {item.label}
                          </span>
                        </span>
                        <ArrowRight
                          className={`h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 ${
                            isActive ? 'text-gold' : 'text-white/60 group-hover:text-gold'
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
              className="flex flex-col justify-between gap-8 border border-white/15 bg-charcoal p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                  Export Desk
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-white">
                  {SITE_CONFIG.tagline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/85">
                  {SITE_CONFIG.footerIntro}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/15 pt-6 text-sm text-ivory/90">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors duration-300 hover:text-gold"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{SITE_CONFIG.origin}</span>
                </div>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-2 rounded-sm bg-gold px-3 py-2 text-sm font-semibold text-charcoal transition-colors duration-300 hover:bg-ivory active:scale-98"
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
