import { SITE_CONFIG } from '../data/site';

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  image?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(payload?: Record<string, unknown> | Array<Record<string, unknown>>): void {
  const existing = document.head.querySelectorAll('script[data-rivia-seo="true"]');
  existing.forEach((node) => node.remove());

  if (!payload) {
    return;
  }

  const script = document.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.setAttribute('data-rivia-seo', 'true');
  script.textContent = JSON.stringify(payload).replace(/</g, '\\u003c');
  document.head.appendChild(script);
}

export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.siteUrl}/`,
    email: SITE_CONFIG.email,
    slogan: SITE_CONFIG.tagline,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
  };
}

export function applyPageSeo(meta: PageSeoMeta): void {
  if (typeof document === 'undefined') {
    return;
  }

  const normalizedPath = meta.path.startsWith('/') ? meta.path : `/${meta.path}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
  const ogImageUrl = meta.image ?? `${SITE_CONFIG.siteUrl}/images/bihar-sourcing.jpg`;

  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImageUrl);

  upsertJsonLd(meta.jsonLd ?? buildOrganizationJsonLd());
}
