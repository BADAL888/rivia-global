import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildEnquiryEmailHtml,
  onRequestPost,
  type Env,
} from '../functions/api/enquiry';

const validBody = {
  fullName: 'Elena Vance',
  companyName: 'Vance <script>alert(1)</script> Foods',
  businessEmail: 'elena@vancefoods.example',
  phoneWhatsapp: '+1 415 555 0144',
  country: 'United States',
  destinationPort: 'Oakland',
  preferredGrade: '8-suta',
  requiredQuantity: 'Sample carton plus initial wholesale discussion',
  packagingRequirements: 'Moisture protective bulk cartons',
  additionalMessage: 'Looking for <b>8 Suta</b> harvest details.',
  website: '',
  submittedAfterMs: 4200,
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('buildEnquiryEmailHtml', () => {
  it('HTML-escapes all user inputs in the email body', () => {
    const html = buildEnquiryEmailHtml({
      ...validBody,
      preferredGrade: '8-suta',
    });

    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('&lt;b&gt;8 Suta&lt;/b&gt;');
  });
});

describe('onRequestPost', () => {
  it('returns 400 for invalid JSON body', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json',
    });

    const response = await onRequestPost({ request, env: {} });
    expect(response.status).toBe(400);
    const json = (await response.json()) as { ok: boolean; message: string };
    expect(json.ok).toBe(false);
    expect(json.message).toBeTruthy();
  });

  it('returns 400 when required fields are missing or honeypot is filled', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...validBody,
        fullName: '',
        website: 'https://bot.example',
      }),
    });

    const response = await onRequestPost({ request, env: { RESEND_API_KEY: 're_test_123' } });
    expect(response.status).toBe(400);
    const json = (await response.json()) as { ok: boolean; errors?: Record<string, string> };
    expect(json.ok).toBe(false);
    expect(json.errors).toBeDefined();
  });

  it('returns explicit 503 when RESEND_API_KEY is unconfigured', async () => {
    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });

    const response = await onRequestPost({ request, env: {} });
    expect(response.status).toBe(503);
    const json = (await response.json()) as { ok: boolean; message: string };
    expect(json.ok).toBe(false);
    expect(json.message.toLowerCase()).toContain('not configured');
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

  it('returns 502 when Resend returns a non-2xx status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'Upstream failure' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const request = new Request('https://riviaglobal.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validBody),
    });

    const response = await onRequestPost({
      request,
      env: { RESEND_API_KEY: 're_live_mock_key' },
    });
    expect(response.status).toBe(502);
    const json = (await response.json()) as { ok: boolean; message: string };
    expect(json.ok).toBe(false);
  });
});
