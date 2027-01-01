import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildEnquiryEmailHtml,
  onRequest,
  onRequestPost,
  resetRateLimitForTests,
  type Env,
} from '../functions/api/enquiry';
import worker from '../src/worker';

const validBody = {
  fullName: 'Elena Vance',
  companyName: 'Vance <script>alert(1)</script> Foods',
  businessEmail: 'elena@vancefoods.example',
  phoneWhatsapp: '+1 415 555 0144',
  country: 'United States',
  destinationPort: 'Oakland',
  preferredGrade: '5-suta',
  requiredQuantity: 'Sample carton plus initial wholesale discussion',
  packagingRequirements: 'Moisture protective bulk cartons',
  additionalMessage: 'Looking for <b>5 Suta</b> harvest details.',
  website: '',
  submittedAfterMs: 4200,
};

afterEach(() => {
  resetRateLimitForTests();
  vi.restoreAllMocks();
});

describe('buildEnquiryEmailHtml', () => {
  it('HTML-escapes all user inputs in the email body', () => {
    const html = buildEnquiryEmailHtml({
      ...validBody,
      preferredGrade: '5-suta',
    });

    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('&lt;b&gt;5 Suta&lt;/b&gt;');

    const plusHtml = buildEnquiryEmailHtml({
      ...validBody,
      preferredGrade: '6-plus-suta',
    });
    expect(plusHtml).toContain('6+ Suta Makhana');
  });
});

describe('onRequest & onRequestPost', () => {
  it('returns 405 with Allow: POST for GET requests', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', { method: 'GET' });
    const response = await onRequest({ request, env: {} });
    expect(response.status).toBe(405);
    expect(response.headers.get('Allow')).toBe('POST');
    expect(response.headers.get('Cache-Control')).toBe('no-store');
  });

  it('returns 413 when payload exceeds 16 KiB limit', async () => {
    const oversizedBody = JSON.stringify({
      ...validBody,
      additionalMessage: 'x'.repeat(20 * 1024),
    });
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: oversizedBody,
    });
    const response = await onRequestPost({ request, env: { RESEND_API_KEY: 're_test' } });
    expect(response.status).toBe(413);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
  });

  it('returns 400 for invalid JSON body', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json',
    });

    const response = await onRequestPost({ request, env: {} });
    expect(response.status).toBe(400);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    const json = (await response.json()) as { ok: boolean; message: string };
    expect(json.ok).toBe(false);
    expect(json.message).toBeTruthy();
  });

  it('returns 400 when honeypot-only is filled on otherwise valid submission', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...validBody,
        website: 'https://bot.example',
      }),
    });

    const response = await onRequestPost({ request, env: { RESEND_API_KEY: 're_test_123' } });
    expect(response.status).toBe(400);
    const json = (await response.json()) as { ok: boolean; errors?: Record<string, string> };
    expect(json.ok).toBe(false);
    expect(json.errors?.form).toBeDefined();
  });

  it('returns explicit 503 when RESEND_API_KEY is missing or whitespace-only', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });

    const missingResponse = await onRequestPost({ request, env: {} });
    expect(missingResponse.status).toBe(503);
    expect(missingResponse.headers.get('Cache-Control')).toBe('no-store');

    const whitespaceRequest = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });
    const whitespaceResponse = await onRequestPost({
      request: whitespaceRequest,
      env: { RESEND_API_KEY: '   ' },
    });
    expect(whitespaceResponse.status).toBe(503);
  });

  it('sends Resend email with escaped HTML and reply_to when configured', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const env: Env = {
      RESEND_API_KEY: 're_live_mock_key',
      ENQUIRY_TO_EMAIL: 'exports@riviaglobal.com',
      ENQUIRY_FROM_EMAIL: 'Rivia Global <noreply@riviaglobal.com>',
    };

    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });

    const response = await onRequestPost({ request, env });
    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    expect(init?.method).toBe('POST');

    const headers = init?.headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer re_live_mock_key');

    const sentPayload = JSON.parse(String(init?.body)) as {
      from: string;
      to: string[];
      reply_to: string;
      subject: string;
      html: string;
    };
    expect(sentPayload.to).toEqual(['exports@riviaglobal.com']);
    expect(sentPayload.reply_to).toBe('elena@vancefoods.example');
    expect(sentPayload.html).not.toContain('<script>');
    expect(sentPayload.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('returns 502 when Resend returns a non-2xx status or fetch rejects', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'Upstream failure' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const request1 = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });

    const response1 = await onRequestPost({
      request: request1,
      env: { RESEND_API_KEY: 're_live_mock_key', ENQUIRY_TO_EMAIL: 'desk@riviaglobal.com' },
    });
    expect(response1.status).toBe(502);
    const json1 = (await response1.json()) as { ok: boolean; message: string };
    expect(json1.ok).toBe(false);
    expect(json1.message).toContain('desk@riviaglobal.com');

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));
    const request2 = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });
    const response2 = await onRequestPost({
      request: request2,
      env: { RESEND_API_KEY: 're_live_mock_key' },
    });
    expect(response2.status).toBe(502);
  });

  it('enforces JSON Content-Type, Origin/CSRF checks, and API security headers', async () => {
    const wrongContentType = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(validBody),
    });
    const res415 = await onRequestPost({ request: wrongContentType, env: {} });
    expect(res415.status).toBe(415);
    expect(res415.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(res415.headers.get('X-Frame-Options')).toBe('DENY');
    expect(res415.headers.get('Referrer-Policy')).toBe('no-referrer');
    expect(res415.headers.get('Content-Security-Policy')).toContain("default-src 'none'");

    const crossSiteReq = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil.example',
      },
      body: JSON.stringify(validBody),
    });
    const res403Origin = await onRequestPost({ request: crossSiteReq, env: {} });
    expect(res403Origin.status).toBe(403);

    const secFetchCrossSite = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Sec-Fetch-Site': 'cross-site',
      },
      body: JSON.stringify(validBody),
    });
    const res403FetchSite = await onRequestPost({ request: secFetchCrossSite, env: {} });
    expect(res403FetchSite.status).toBe(403);
  });

  it('rate-limits repeated submissions from the same IP with 429', async () => {
    for (let i = 0; i < 5; i += 1) {
      const req = new Request('https://riviaglobal.com/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '203.0.113.10',
        },
        body: JSON.stringify(validBody),
      });
      const res = await onRequestPost({ request: req, env: {} });
      expect(res.status).toBe(503);
    }

    const sixthReq = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.10',
      },
      body: JSON.stringify(validBody),
    });
    const res429 = await onRequestPost({ request: sixthReq, env: {} });
    expect(res429.status).toBe(429);
    expect(Number(res429.headers.get('Retry-After'))).toBeGreaterThan(0);
  });

  it('verifies Turnstile token when TURNSTILE_SECRET_KEY is configured', async () => {
    const missingTokenReq = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });
    const resMissing = await onRequestPost({
      request: missingTokenReq,
      env: { RESEND_API_KEY: 're_test', TURNSTILE_SECRET_KEY: 'turnstile_secret' },
    });
    expect(resMissing.status).toBe(403);

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: 'email_123' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      );

    const validTurnstileReq = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validBody, turnstileToken: 'valid_token_abc' }),
    });
    const resOk = await onRequestPost({
      request: validTurnstileReq,
      env: { RESEND_API_KEY: 're_test', TURNSTILE_SECRET_KEY: 'turnstile_secret' },
    });
    expect(resOk.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('routes /api/enquiry via Worker entrypoint and delegates other requests to ASSETS', async () => {
    const assetsFetch = vi
      .fn()
      .mockResolvedValue(new Response('<html>ok</html>', { status: 200 }));

    const apiReq = new Request('https://riviaglobal.com/api/enquiry', { method: 'GET' });
    const apiRes = await worker.fetch(apiReq, { ASSETS: { fetch: assetsFetch } });
    expect(apiRes.status).toBe(405);
    expect(assetsFetch).not.toHaveBeenCalled();

    const staticReq = new Request('https://riviaglobal.com/about', { method: 'GET' });
    const staticRes = await worker.fetch(staticReq, { ASSETS: { fetch: assetsFetch } });
    expect(staticRes.status).toBe(200);
    expect(assetsFetch).toHaveBeenCalledWith(staticReq);
  });
});
