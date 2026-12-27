import {
  escapeHtml,
  validateEnquiry,
  type EnquiryPayload,
} from '../../src/lib/enquiryValidation';

export interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
}

interface RequestContext {
  request: Request;
  env: Env;
}

const MAX_REQUEST_BYTES = 16 * 1024;
const RESEND_TIMEOUT_MS = 8000;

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
      ...extraHeaders,
    },
  });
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

  const subject = `Rivia Global Export Enquiry: ${gradeLabel} from ${payload.companyName}`;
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
