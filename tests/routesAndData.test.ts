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

  // Polyfill window.scrollTo for jsdom
  window.scrollTo = () => {};
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  document.body.style.overflow = '';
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
  it('accepts valid 6-suta, 7-suta, and 8-suta query values', () => {
    expect(normalizeGradeParam('6-suta')).toBe('6-suta');
    expect(normalizeGradeParam(' 7-SUTA ')).toBe('7-suta');
    expect(normalizeGradeParam('8-suta')).toBe('8-suta');
  });

  it('rejects null or arbitrary query strings back to empty string', () => {
    expect(normalizeGradeParam(null)).toBe('');
    expect(normalizeGradeParam('9-suta')).toBe('');
    expect(normalizeGradeParam('<script>')).toBe('');
  });
});

describe('routes and UI interactions', () => {
  it.each([
    ['/', 'Rooted in India.'],
    ['/about', 'Grounded in Bihar heritage'],
    ['/products', '6 Suta Makhana'],
    ['/quality', 'Disciplined care from pond harvest'],
    ['/markets', 'Prepared for international importers'],
    ['/contact', 'Start a direct export conversation'],
    ['/privacy', 'How Rivia Global handles buyer enquiry information'],
    ['/non-existent-path', 'This page could not be found'],
  ])('renders route %s cleanly', (route, expectedText) => {
    renderAt(route);
    expect(container.textContent).toContain(expectedText);
  });

  it('prefills Preferred Product Grade from /contact?grade=7-suta', () => {
    renderAt('/contact?grade=7-suta');
    const selectValid = container.querySelector<HTMLSelectElement>('#preferredGrade');
    expect(selectValid?.value).toBe('7-suta');
  });

  it('rejects invalid grade query param back to empty string', () => {
    renderAt('/contact?grade=invalid-grade');
    const selectInvalid = container.querySelector<HTMLSelectElement>('#preferredGrade');
    expect(selectInvalid?.value).toBe('');
  });

  it('opens and closes header drawer cleanly with body scroll lock cleanup on Escape', () => {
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
  });

  it('switches active quality stage when clicking protocol tabs', () => {
    renderAt('/quality');
    const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    expect(tabs.length).toBe(6);
    act(() => {
      tabs[2]!.click();
    });
    expect(container.textContent).toContain('STAGE 03 OF 06');
  });

  it('shows inline client validation errors on empty Contact form submit and handles API response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ ok: true, message: 'Thank you. Enquiry logged.' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );
    vi.stubGlobal('fetch', fetchMock);
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-24T12:00:00Z'));

    renderAt('/contact?grade=8-suta');
    const form = container.querySelector<HTMLFormElement>('form');
    expect(form).not.toBeNull();

    // Advance past anti-spam 1200ms threshold
    vi.advanceTimersByTime(2000);

    // Empty submit triggers inline validation without calling fetch
    await act(async () => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Full name is required.');

    // Populate fields via native setter so React controlled inputs update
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

    act(() => {
      setInputValue('#fullName', 'Rohan Kapoor');
      setInputValue('#companyName', 'Kapoor Wholefoods');
      setInputValue('#businessEmail', 'rohan@kapoorfoods.example');
      setInputValue('#phoneWhatsapp', '+971 50 555 0199');
      setInputValue('#country', 'United Arab Emirates');
      setInputValue('#destinationPort', 'Jebel Ali');
      setInputValue('#requiredQuantity', 'Initial trial order enquiry');
      setInputValue('#packagingRequirements', 'Bulk moisture barrier cartons');
      setInputValue('#additionalMessage', 'Please share 8 Suta lot availability.');
    });

    await act(async () => {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain('Enquiry Submitted');
    expect(container.textContent).toContain('Thank you. Enquiry logged.');

    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
});

describe('data integrity, non-fabrication, and static assets', () => {
  it('contains zero banned unverified certification or fabricated claim phrases in centralized data', () => {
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
    });

    const bannedPatterns = [
      /\bFSSAI\b/i,
      /\bISO\s*\d*/i,
      /\bHACCP\b/i,
      /\bUSDA\s+Organic\b/i,
      /\bMOQ\b/i,
      /\bguaranteed supply\b/i,
      /\byears of experience\b/i,
    ];

    for (const pattern of bannedPatterns) {
      expect(serialized).not.toMatch(pattern);
    }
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
      HOME_DATA.hero.image,
      HOME_DATA.heritageStory.image,
      HOME_DATA.qualityPreview.image,
      HOME_DATA.exportPreview.image,
      ...MAKHANA_GRADES.map((g) => g.image),
    ];

    for (const relativeImg of imagePaths) {
      const fullPath = path.resolve(process.cwd(), 'public', relativeImg.replace(/^\//, ''));
      expect(fs.existsSync(fullPath)).toBe(true);
    }
  });
});
