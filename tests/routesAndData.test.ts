import fs from 'node:fs';
import path from 'node:path';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../src/App';
import { ABOUT_DATA, CONTACT_DATA, HOME_DATA, MARKETS_DATA, PRIVACY_DATA, QUALITY_DATA } from '../src/data/pages';
import { GENERAL_PRODUCT_INFO, GRADE_COMPARISON_ROWS, MAKHANA_GRADES, normalizeGradeParam } from '../src/data/products';
import { SITE_CONFIG } from '../src/data/site';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);

  // Polyfill window.scrollTo and canvas getContext cleanly for jsdom
  window.scrollTo = () => {};
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  document.body.style.overflow = '';
  vi.restoreAllMocks();
});

function renderAt(route: string): void {
  act(() => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [route] },
        createElement(AppRoutes)
      )
    );
  });
}

describe('normalizeGradeParam', () => {
  it('accepts valid 5-suta, 6-suta, and 6-plus-suta query values', () => {
    expect(normalizeGradeParam('5-suta')).toBe('5-suta');
    expect(normalizeGradeParam(' 6-SUTA ')).toBe('6-suta');
    expect(normalizeGradeParam(' 6-PLUS-SUTA ')).toBe('6-plus-suta');
  });

  it('rejects null, 7-suta, 8-suta, or arbitrary query strings back to empty string', () => {
    expect(normalizeGradeParam(null)).toBe('');
    expect(normalizeGradeParam('7-suta')).toBe('');
    expect(normalizeGradeParam('8-suta')).toBe('');
    expect(normalizeGradeParam('9-suta')).toBe('');
    expect(normalizeGradeParam('<script>')).toBe('');
  });
});

describe('routes and UI interactions', () => {
  it.each([
    ['/', 'Rooted in India.'],
    ['/about', 'Grounded in Bihar heritage'],
    ['/products', '6+ Suta Makhana'],
    ['/quality', 'Disciplined care from pond harvest'],
    ['/markets', 'Prepared for international importers'],
    ['/contact', 'Start a direct export conversation'],
    ['/privacy', 'How Rivia Global handles buyer enquiry information'],
    ['/non-existent-path', 'This page could not be found'],
  ])('renders route %s cleanly', (route, expectedText) => {
    renderAt(route);
    expect(container.textContent).toContain(expectedText);
  });

  it('prefills Preferred Product Grade from /contact?grade=5-suta', () => {
    renderAt('/contact?grade=5-suta');
    const selectValid = container.querySelector<HTMLSelectElement>('#preferredGrade');
    expect(selectValid?.value).toBe('5-suta');
  });

  it('prefills Preferred Product Grade from /contact?grade=6-plus-suta', () => {
    renderAt('/contact?grade=6-plus-suta');
    const selectPlus = container.querySelector<HTMLSelectElement>('#preferredGrade');
    expect(selectPlus?.value).toBe('6-plus-suta');
  });

  it('rejects removed or invalid grade query param back to empty string', () => {
    renderAt('/contact?grade=7-suta');
    const selectInvalid = container.querySelector<HTMLSelectElement>('#preferredGrade');
    expect(selectInvalid?.value).toBe('');
  });

  it('opens and closes header drawer cleanly with body scroll lock cleanup on Escape and route change', () => {
    renderAt('/');
    const toggleBtn = container.querySelector<HTMLButtonElement>(
      'button[aria-controls="site-nav-drawer"]'
    );
    expect(toggleBtn).not.toBeNull();
    expect(document.body.style.overflow).toBe('');

    act(() => {
      toggleBtn!.click();
    });
    expect(container.querySelector('#site-nav-drawer')).not.toBeNull();
    expect(document.body.style.overflow).toBe('hidden');

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });
    expect(container.querySelector('#site-nav-drawer')).toBeNull();
    expect(document.body.style.overflow).toBe('');

    // Re-open and navigate via drawer link
    act(() => {
      toggleBtn!.click();
    });
    const aboutLink = container.querySelector<HTMLAnchorElement>('#site-nav-drawer a[href="/about"]');
    expect(aboutLink).not.toBeNull();
    act(() => {
      aboutLink!.click();
    });
    expect(container.querySelector('#site-nav-drawer')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(container.textContent).toContain('Grounded in Bihar heritage');
  });

  it('switches active quality stage when clicking protocol tabs or using arrow keys', () => {
    renderAt('/quality');
    const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    expect(tabs.length).toBe(6);
    act(() => {
      tabs[2]!.click();
    });
    expect(container.textContent).toContain('STAGE 03 OF 06');

    act(() => {
      tabs[2]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    });
    expect(container.textContent).toContain('STAGE 04 OF 06');
  });

  it('shows inline client validation errors and submits to FormSubmit without honeypot', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ success: 'true', message: 'The form was submitted successfully.' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ success: 'false', message: 'Activation required.' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      );
    vi.stubGlobal('fetch', fetchMock);
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-24T12:00:00Z'));

    renderAt('/contact?grade=6-suta');
    const form = container.querySelector<HTMLFormElement>('form');
    expect(form).not.toBeNull();

    vi.advanceTimersByTime(2000);

    // Empty submit triggers inline validation without calling fetch
    await act(async () => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Full name is required.');

    const setInputValue = (selector: string, val: string) => {
      const el = container.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
      const proto =
        el instanceof HTMLTextAreaElement
          ? HTMLTextAreaElement.prototype
          : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value')!.set!;
      setter.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const fillValidForm = () => {
      setInputValue('#fullName', 'Rohan Kapoor');
      setInputValue('#companyName', 'Kapoor Wholefoods');
      setInputValue('#businessEmail', 'rohan@kapoorfoods.example');
      setInputValue('#phoneWhatsapp', '+971 50 555 0199');
      setInputValue('#country', 'United Arab Emirates');
      setInputValue('#destinationPort', 'Jebel Ali');
      setInputValue('#requiredQuantity', 'Initial trial order enquiry');
      setInputValue('#packagingRequirements', 'Bulk moisture barrier cartons');
      setInputValue('#additionalMessage', 'Please share 6 Suta lot availability.');
    };

    act(fillValidForm);
    await act(async () => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [calledUrl, calledInit] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(calledUrl).toBe('https://formsubmit.co/ajax/exports@riviaglobal.com');
    expect(calledInit.method).toBe('POST');
    expect(calledInit.headers).toEqual({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    const sentBody = JSON.parse(String(calledInit.body)) as Record<string, unknown>;
    expect(sentBody.email).toBe('rohan@kapoorfoods.example');
    expect(sentBody._subject).toBe('New export enquiry');
    expect(sentBody._template).toBe('table');
    expect(sentBody.preferredGrade).toBe('6-suta');
    expect('website' in sentBody).toBe(false);
    expect('submittedAfterMs' in sentBody).toBe(false);

    expect(container.textContent).toContain('Enquiry Submitted');

    vi.advanceTimersByTime(2000);
    act(fillValidForm);
    await act(async () => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain('exports@riviaglobal.com');

    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
});

describe('data integrity, non-fabrication, and static assets', () => {
  it('contains zero banned unverified certification, removed Suta grades, or fabricated claims', () => {
    const pagesDir = path.resolve(process.cwd(), 'src/pages');
    const pageSources = fs
      .readdirSync(pagesDir)
      .map((f) => fs.readFileSync(path.resolve(pagesDir, f), 'utf8'))
      .join('\n');
    const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');

    const serialized = JSON.stringify({
      SITE_CONFIG,
      GENERAL_PRODUCT_INFO,
      MAKHANA_GRADES,
      GRADE_COMPARISON_ROWS,
      HOME_DATA,
      ABOUT_DATA,
      QUALITY_DATA,
      MARKETS_DATA,
      CONTACT_DATA,
      PRIVACY_DATA,
    }) + '\n' + pageSources + '\n' + indexHtml;

    const bannedPatterns = [
      /\bFSSAI\b/i,
      /\bISO\s*\d*/i,
      /\bHACCP\b/i,
      /\bUSDA\s+Organic\b/i,
      /\bOrganic\b/i,
      /\bMOQ\b/i,
      /\bguaranteed supply\b/i,
      /\byears of experience\b/i,
      /\bfounded\b/i,
      /\bsince\s+\d{4}\b/i,
      /\b7[\s-]suta\b/i,
      /\b8[\s-]suta\b/i,
    ];

    for (const pattern of bannedPatterns) {
      expect(serialized).not.toMatch(pattern);
    }

    expect(MAKHANA_GRADES.map((g) => g.id)).toEqual(['5-suta', '6-suta', '6-plus-suta']);
  });

  it('ensures sitemap.xml covers all 6 core routes and /privacy', () => {
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    for (const route of ['/', '/about', '/products', '/quality', '/markets', '/contact', '/privacy']) {
      const expectedLoc = `https://riviaglobal.com${route}`;
      expect(sitemapContent).toContain(`<loc>${expectedLoc}</loc>`);
    }
  });

  it('ensures all image assets referenced in src/data exist in public/images', () => {
    const imagePaths = [
      HOME_DATA.hero.flowers.hanging.src,
      HOME_DATA.hero.flowers.top.src,
      HOME_DATA.hero.flowers.upright.src,
      HOME_DATA.hero.flowers.star.src,
      HOME_DATA.hero.flowers.profile.src,
      HOME_DATA.hero.flowers.bloom.src,
      HOME_DATA.heritageStory.image,
      HOME_DATA.qualityPreview.image,
      HOME_DATA.exportPreview.image,
      ABOUT_DATA.legacy.image,
      QUALITY_DATA.intro.image,
      MARKETS_DATA.intro.image,
      ...HOME_DATA.productionGallery.items.map((item) => item.image),
      ...HOME_DATA.commitmentToCare.causes.map((cause) => cause.image),
      ...MAKHANA_GRADES.map((g) => g.image),
    ];

    for (const relativeImg of imagePaths) {
      const fullPath = path.resolve(process.cwd(), 'public', relativeImg.replace(/^\//, ''));
      expect(fs.existsSync(fullPath)).toBe(true);
    }
  });

  it('configures Cloudflare Pages security headers in public/_headers', () => {
    const headersPath = path.resolve(process.cwd(), 'public/_headers');
    const headersContent = fs.readFileSync(headersPath, 'utf8');
    expect(headersContent).toContain('Strict-Transport-Security:');
    expect(headersContent).toContain('Content-Security-Policy:');
    expect(headersContent).toContain("frame-ancestors 'none'");
    expect(headersContent).toContain('X-Frame-Options: DENY');
    expect(headersContent).toContain('X-Content-Type-Options: nosniff');
    expect(headersContent).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headersContent).toContain('Permissions-Policy:');
  });

  it('configures custom domain CNAME and FormSubmit privacy disclosure', () => {
    const cnamePath = path.resolve(process.cwd(), 'public/CNAME');
    expect(fs.readFileSync(cnamePath, 'utf8').trim()).toBe('riviaglobal.com');
    expect(JSON.stringify(PRIVACY_DATA)).toContain('FormSubmit');
    expect(JSON.stringify(PRIVACY_DATA)).toContain('third-party form service');
  });
});
