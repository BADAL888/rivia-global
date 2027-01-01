import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { applyPageSeo } from '../lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Page Not Found | ${SITE_CONFIG.brandName}`,
      description: 'The requested Rivia Global page could not be found.',
      path: '/404',
      noindex: true,
    });
  }, []);

  return (
    <section className="bg-sand py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/85">
          Return to the Rivia Global home page, review our Makhana export grades, or contact our export desk directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/30 bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-violet hover:text-violet active:scale-98"
          >
            <span>Request a Quote</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
