import { describe, expect, it } from 'vitest';
import { escapeHtml, validateEnquiry } from '../src/lib/enquiryValidation';

const validPayload = {
  fullName: 'Aarav Mehta',
  companyName: 'Mehta Fine Foods Ltd',
  businessEmail: 'aarav@mehtafoods.example',
  phoneWhatsapp: '+44 20 7946 0192',
  country: 'United Kingdom',
  destinationPort: 'Felixstowe',
  preferredGrade: '6-suta',
  requiredQuantity: 'Initial trial consignment inquiry',
  packagingRequirements: 'Bulk food grade master cartons',
  additionalMessage: 'Please share current harvest availability and sample dispatch process.',
  website: '',
  submittedAfterMs: 3500,
};

describe('validateEnquiry', () => {
  it('accepts valid 10-field B2B enquiry including 6-plus-suta', () => {
    const result = validateEnquiry(validPayload);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.fullName).toBe('Aarav Mehta');
      expect(result.data.preferredGrade).toBe('6-suta');
      expect(result.data.destinationPort).toBe('Felixstowe');
    }

    const plusResult = validateEnquiry({
      ...validPayload,
      preferredGrade: '6-plus-suta',
    });
    expect(plusResult.ok).toBe(true);
    if (plusResult.ok) {
      expect(plusResult.data.preferredGrade).toBe('6-plus-suta');
    }
  });

  it('accepts optional destinationPort as empty string or omitted', () => {
    const emptyPort = validateEnquiry({
      ...validPayload,
      destinationPort: '',
    });
    expect(emptyPort.ok).toBe(true);
    if (emptyPort.ok) {
      expect(emptyPort.data.destinationPort).toBe('');
    }

    const { destinationPort: _omitted, ...withoutPort } = validPayload;
    const omittedPort = validateEnquiry(withoutPort);
    expect(omittedPort.ok).toBe(true);
    if (omittedPort.ok) {
      expect(omittedPort.data.destinationPort).toBe('');
    }
  });

  it('strips newlines and control chars from single-line fields while keeping multiline notes', () => {
    const result = validateEnquiry({
      ...validPayload,
      companyName: 'Acme\r\nFoods\tLtd',
      additionalMessage: 'Line one\r\nLine two',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.companyName).toBe('Acme Foods Ltd');
      expect(result.data.additionalMessage).toBe('Line one\nLine two');
    }
  });

  it('rejects missing required fields, removed grades, and invalid email format', () => {
    const result = validateEnquiry({
      ...validPayload,
      fullName: '   ',
      businessEmail: 'not-an-email',
      preferredGrade: '7-suta',
      additionalMessage: '',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.fullName).toBeDefined();
      expect(result.errors.businessEmail).toBeDefined();
      expect(result.errors.preferredGrade).toBeDefined();
      expect(result.errors.additionalMessage).toBeDefined();
    }
  });

  it('rejects honeypot-filled, whitespace-only honeypot handling, and timing boundary submissions', () => {
    const honeypotResult = validateEnquiry({
      ...validPayload,
      website: 'https://spam.example',
    });
    expect(honeypotResult.ok).toBe(false);

    const whitespaceHoneypot = validateEnquiry({
      ...validPayload,
      website: '   ',
    });
    expect(whitespaceHoneypot.ok).toBe(true);

    expect(validateEnquiry({ ...validPayload, submittedAfterMs: 1199 }).ok).toBe(false);
    expect(validateEnquiry({ ...validPayload, submittedAfterMs: Number.NaN }).ok).toBe(false);
    expect(validateEnquiry({ ...validPayload, submittedAfterMs: 1200 }).ok).toBe(true);

    const fastEmptyResult = validateEnquiry({
      fullName: '',
      submittedAfterMs: 100,
    });
    expect(fastEmptyResult.ok).toBe(false);
    if (!fastEmptyResult.ok) {
      expect(fastEmptyResult.errors.fullName).toBe('Full name is required.');
    }
  });

  it('rejects oversized fields, arrays, and non-object inputs', () => {
    expect(validateEnquiry(null).ok).toBe(false);
    expect(validateEnquiry(['a', 'b']).ok).toBe(false);

    const oversized = validateEnquiry({
      ...validPayload,
      additionalMessage: 'a'.repeat(3001),
    });
    expect(oversized.ok).toBe(false);
    if (!oversized.ok) {
      expect(oversized.errors.additionalMessage).toBeDefined();
    }
  });
});

describe('escapeHtml', () => {
  it('escapes HTML special characters safely', () => {
    const raw = `<script>alert("xss")</script> & 'single'`;
    expect(escapeHtml(raw)).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;single&#39;'
    );
  });
});
