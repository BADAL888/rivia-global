import {
  escapeHtml,
  validateEnquiry,
  type EnquiryPayload,
} from '../../src/lib/enquiryValidation';

export interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOWED_ORIGINS?: string;
}

interface RequestContext {
  request: Request;
  env: Env;
}

const MAX_REQUEST_BYTES = 16 * 1024;
const RESEND_TIMEOUT_MS = 8000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

const GRADE_DISPLAY_NAMES: Record<EnquiryPayload['preferredGrade'], string> = {
  '5-suta': '5 Suta Makhana',
  '6-suta': '6 Suta Makhana',
  '6-plus-suta': '6+ Suta Makhana',
};

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      ...extraHeaders,
    },
  });
}

export function resetRateLimitForTests(): void {
  rateLimitStore.clear();
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) {
    return forwarded;
  }
  return 'unknown';
}

function checkRateLimit(clientKey: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
  if (clientKey === 'unknown') {
    return { allowed: true, retryAfterSec: 0 };
  }

  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const existing = (rateLimitStore.get(clientKey) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(clientKey, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateLimitStore.set(clientKey, existing);

  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        rateLimitStore.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function isAllowedOrigin(originHeader: string, requestUrl: string, extraAllowed?: string): boolean {
  let parsedOrigin: URL;
  let parsedRequest: URL;
  try {
    parsedOrigin = new URL(originHeader);
    parsedRequest = new URL(requestUrl);
  } catch {
    return false;
  }

  if (parsedOrigin.origin === parsedRequest.origin) {
    return true;
  }

  if (extraAllowed) {
    const allowlist = extraAllowed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (allowlist.includes(parsedOrigin.origin)) {
      return true;
    }
  }

  if (
    parsedOrigin.protocol === 'https:' &&
    (parsedOrigin.hostname === 'riviaglobal.com' ||
      parsedOrigin.hostname === 'www.riviaglobal.com' ||
      parsedOrigin.hostname.endsWith('.pages.dev'))
  ) {
    return true;
  }

  if (
    parsedOrigin.protocol === 'http:' &&
    (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1')
  ) {
    return true;
  }

  return false;
}

async function verifyTurnstileToken(
  secretKey: string,
  token: string,
  clientIp: string
): Promise<boolean> {
  if (!token) {
    return false;
  }
  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (clientIp !== 'unknown') {
    body.set('remoteip', clientIp);
  }

  const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    signal:
      typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(5000)
        : undefined,
  });

  if (!verifyResponse.ok) {
    return false;
  }
  const result = (await verifyResponse.json()) as { success?: boolean };
  return result.success === true;
}

export function buildEnquiryEmailHtml(data: EnquiryPayload): string {
  const gradeLabel = GRADE_DISPLAY_NAMES[data.preferredGrade] ?? data.preferredGrade;
  const rows: Array<[string, string]> = [
    ['Full Name', data.fullName],
    ['Company Name', data.companyName],
    ['Business Email', data.businessEmail],
    ['Phone / WhatsApp', data.phoneWhatsapp],
    ['Country', data.country],
    ['Destination Port', data.destinationPort || 'Not specified'],
    ['Preferred Product Grade', gradeLabel],
    ['Required Quantity', data.requiredQuantity],
    ['Packaging Requirements', data.packagingRequirements],
    ['Additional Message', data.additionalMessage],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #d7d2c3;background:#e2dfd0;font-weight:600;color:#282822;width:34%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #d7d2c4;background:#faf7f0;color:#282822;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;padding:24px;background:#f3efe6;color:#282822;">
      <div style="background:#282822;color:#f3efe6;padding:20px 24px;border-bottom:2px solid #7138c8;">
        <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#d8df9c;">Rivia Global Export Desk</p>
        <h1 style="margin:0;font-size:22px;font-weight:600;color:#f3efe6;">New B2B Makhana Export Enquiry</h1>
      </div>
      <div style="background:#faf7f0;padding:20px 24px;border:1px solid #d7d2c3;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `.trim();
}

export async function onRequestPost(context: RequestContext): Promise<Response> {
  const { request, env } = context;

  const secFetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase();
  if (secFetchSite === 'cross-site') {
    return jsonResponse(
      {
        ok: false,
        message: 'Cross-site enquiry submissions are not permitted.',
      },
      403
    );
  }

  const originHeader = request.headers.get('origin')?.trim();
  if (originHeader && !isAllowedOrigin(originHeader, request.url, env.ALLOWED_ORIGINS)) {
    return jsonResponse(
      {
        ok: false,
        message: 'Origin not permitted for enquiry submissions.',
      },
      403
    );
  }

  const contentType = request.headers.get('content-type')?.toLowerCase() ?? '';
  if (!contentType.includes('application/json')) {
    return jsonResponse(
      {
        ok: false,
        message: 'Content-Type must be application/json.',
      },
      415
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: 'Too many enquiry attempts. Please wait a few minutes before trying again.',
      },
      429,
      { 'Retry-After': String(rateLimit.retryAfterSec) }
    );
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_REQUEST_BYTES) {
      return jsonResponse(
        {
          ok: false,
          message: 'Enquiry payload exceeds the maximum allowed size.',
        },
        413
      );
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: 'Unable to read request body.',
      },
      400
    );
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_REQUEST_BYTES) {
    return jsonResponse(
      {
        ok: false,
        message: 'Enquiry payload exceeds the maximum allowed size.',
      },
      413
    );
  }

  if (rawText.trim().length === 0) {
    return jsonResponse(
      {
        ok: false,
        message: 'Enquiry payload is empty.',
      },
      400
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: 'Invalid JSON request payload.',
      },
      400
    );
  }

  const validation = validateEnquiry(rawBody);
  if (!validation.ok) {
    return jsonResponse(
      {
        ok: false,
        message: validation.message,
        errors: validation.errors,
      },
      400
    );
  }

  const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret) {
    const rawRecord = rawBody as Record<string, unknown>;
    const token =
      typeof rawRecord.turnstileToken === 'string'
        ? rawRecord.turnstileToken.trim()
        : typeof rawRecord['cf-turnstile-response'] === 'string'
          ? rawRecord['cf-turnstile-response'].trim()
          : '';
    try {
      const verified = await verifyTurnstileToken(turnstileSecret, token, clientIp);
      if (!verified) {
        return jsonResponse(
          {
            ok: false,
            message: 'Human verification failed. Please retry your submission.',
          },
          403
        );
      }
    } catch {
      return jsonResponse(
        {
          ok: false,
          message: 'Unable to verify anti-bot check right now. Please try again shortly.',
        },
        502
      );
    }
  }

  const toEmail = env.ENQUIRY_TO_EMAIL?.trim() || 'exports@riviaglobal.com';
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        message: `Enquiry email delivery is not configured yet in this environment. Please email ${toEmail} directly.`,
      },
      503
    );
  }

  const fromEmail =
    env.ENQUIRY_FROM_EMAIL?.trim() || 'Rivia Global <noreply@riviaglobal.com>';
  const payload = validation.data;
  const gradeLabel = GRADE_DISPLAY_NAMES[payload.preferredGrade] ?? payload.preferredGrade;

  const subject = `Rivia Global Export Enquiry: ${gradeLabel} from ${payload.companyName}`
    .replace(/[\r\n\u0000-\u001F\u007F]/g, ' ')
    .trim();
  const html = buildEnquiryEmailHtml(payload);

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.businessEmail,
        subject,
        html,
      }),
      signal:
        typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? AbortSignal.timeout(RESEND_TIMEOUT_MS)
          : undefined,
    });

    if (!resendResponse.ok) {
      return jsonResponse(
        {
          ok: false,
          message: `We could not deliver your enquiry through the mail relay at this moment. Please email ${toEmail} directly.`,
        },
        502
      );
    }

    return jsonResponse(
      {
        ok: true,
        message:
          'Thank you. Your export enquiry has been received by the Rivia Global export desk.',
      },
      200
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: `Network error while reaching the mail relay. Please email ${toEmail} directly.`,
      },
      502
    );
  }
}

export async function onRequest(context: RequestContext): Promise<Response> {
  if (context.request.method.toUpperCase() === 'POST') {
    return onRequestPost(context);
  }
  return jsonResponse(
    {
      ok: false,
      message: 'Method not allowed. Use POST.',
    },
    405,
    { Allow: 'POST' }
  );
}
