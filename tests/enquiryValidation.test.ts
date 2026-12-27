import { describe, expect, it } from 'vitest';
import { escapeHtml, validateEnquiry } from '../src/lib/enquiryValidation';

const validPayload = {
  fullName: 'Aarav Mehta',
  companyName: 'Mehta Fine Foods Ltd',
  businessEmail: 'aarav@mehtafoods.example',
  phoneWhatsapp: '+44 20 7946 0192',
  country: 'United Kingdom',
  destinationPort: 'Felixstowe',
  preferredGrade: '7-suta',
  requiredQuantity: 'Initial trial consignment inquiry',
  packagingRequirements: 'Bulk food grade master cartons',
  additionalMessage: 'Please share current harvest availability and sample dispatch process.',
  website: '',
  submittedAfterMs: 3500,
};

describe('validateEnquiry', () => {
  it('accepts a valid 10-field B2B enquiry', () => {
    const result = validateEnquiry(validPayload);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.fullName).toBe('Aarav Mehta');
      expect(result.data.preferredGrade).toBe('7-suta');
      expect(result.data.destinationPort).toBe('Felixstowe');
    }
  });

  it('accepts optional destinationPort as empty string or omitted', () => {
    const result = validateEnquiry({
      ...validPayload,
      destinationPort: '',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.destinationPort).toBe('');
    }
  });

  it('rejects missing required fields and invalid email format', () => {
    const result = validateEnquiry({
      ...validPayload,
      fullName: '   ',
      businessEmail: 'not-an-email',
      preferredGrade: '9-suta',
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

  it('rejects honeypot-filled or impossibly fast bot submissions', () => {
    const honeypotResult = validateEnquiry({
      ...validPayload,
      website: 'https://spam.example',
    });
    expect(honeypotResult.ok).toBe(false);

    const fastResult = validateEnquiry({
      ...validPayload,
      submittedAfterMs: 400,
    });
    expect(fastResult.ok).toBe(false);

    const fastEmptyResult = validateEnquiry({
      fullName: '',
      submittedAfterMs: 100,
    });
    expect(fastEmptyResult.ok).toBe(false);
    if (!fastEmptyResult.ok) {
      expect(fastEmptyResult.errors.fullName).toBe('Full name is required.');
    }
  });

  it('rejects oversized fields and non-object inputs', () => {
    const nonObject = validateEnquiry(null);
    expect(nonObject.ok).toBe(false);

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
