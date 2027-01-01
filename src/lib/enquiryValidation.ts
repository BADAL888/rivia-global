export type ProductGradeCode = '5-suta' | '6-suta' | '6-plus-suta';

export interface EnquiryPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneWhatsapp: string;
  country: string;
  destinationPort: string;
  preferredGrade: ProductGradeCode;
  requiredQuantity: string;
  packagingRequirements: string;
  additionalMessage: string;
}

export interface EnquiryInput extends Partial<Record<keyof EnquiryPayload, unknown>> {
  website?: unknown;
  submittedAfterMs?: unknown;
}

export type ValidationErrorMap = Partial<Record<keyof EnquiryPayload | 'form', string>>;

export type ValidationResult =
  | { ok: true; data: EnquiryPayload }
  | { ok: false; errors: ValidationErrorMap; message: string };

export const VALID_PRODUCT_GRADES: readonly ProductGradeCode[] = [
  '5-suta',
  '6-suta',
  '6-plus-suta',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MAX_LENGTHS: Record<keyof EnquiryPayload, number> = {
  fullName: 120,
  companyName: 160,
  businessEmail: 200,
  phoneWhatsapp: 60,
  country: 100,
  destinationPort: 140,
  preferredGrade: 20,
  requiredQuantity: 160,
  packagingRequirements: 300,
  additionalMessage: 3000,
};

function cleanSingleLine(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanMultiline(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim();
}

function isGradeCode(value: string): value is ProductGradeCode {
  return (VALID_PRODUCT_GRADES as readonly string[]).includes(value);
}

export function validateEnquiry(input: unknown): ValidationResult {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return {
      ok: false,
      errors: { form: 'Please submit a valid enquiry payload.' },
      message: 'Please submit a valid enquiry payload.',
    };
  }

  const raw = input as EnquiryInput;

  const honeypot = cleanSingleLine(raw.website);
  if (honeypot.length > 0) {
    return {
      ok: false,
      errors: { form: 'Unable to process this submission.' },
      message: 'Unable to process this submission.',
    };
  }

  const errors: ValidationErrorMap = {};

  const fullName = cleanSingleLine(raw.fullName);
  const companyName = cleanSingleLine(raw.companyName);
  const businessEmail = cleanSingleLine(raw.businessEmail);
  const phoneWhatsapp = cleanSingleLine(raw.phoneWhatsapp);
  const country = cleanSingleLine(raw.country);
  const destinationPort = cleanSingleLine(raw.destinationPort);
  const preferredGradeRaw = cleanSingleLine(raw.preferredGrade).toLowerCase();
  const requiredQuantity = cleanSingleLine(raw.requiredQuantity);
  const packagingRequirements = cleanSingleLine(raw.packagingRequirements);
  const additionalMessage = cleanMultiline(raw.additionalMessage);

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length > MAX_LENGTHS.fullName) {
    errors.fullName = `Full name must be ${MAX_LENGTHS.fullName} characters or fewer.`;
  }

  if (!companyName) {
    errors.companyName = 'Company name is required.';
  } else if (companyName.length > MAX_LENGTHS.companyName) {
    errors.companyName = `Company name must be ${MAX_LENGTHS.companyName} characters or fewer.`;
  }

  if (!businessEmail) {
    errors.businessEmail = 'Business email is required.';
  } else if (businessEmail.length > MAX_LENGTHS.businessEmail) {
    errors.businessEmail = `Business email must be ${MAX_LENGTHS.businessEmail} characters or fewer.`;
  } else if (!EMAIL_REGEX.test(businessEmail)) {
    errors.businessEmail = 'Please enter a valid business email address.';
  }

  if (!phoneWhatsapp) {
    errors.phoneWhatsapp = 'Phone or WhatsApp number is required.';
  } else if (phoneWhatsapp.length > MAX_LENGTHS.phoneWhatsapp) {
    errors.phoneWhatsapp = `Phone or WhatsApp must be ${MAX_LENGTHS.phoneWhatsapp} characters or fewer.`;
  }

  if (!country) {
    errors.country = 'Country is required.';
  } else if (country.length > MAX_LENGTHS.country) {
    errors.country = `Country must be ${MAX_LENGTHS.country} characters or fewer.`;
  }

  if (destinationPort.length > MAX_LENGTHS.destinationPort) {
    errors.destinationPort = `Destination port must be ${MAX_LENGTHS.destinationPort} characters or fewer.`;
  }

  if (!isGradeCode(preferredGradeRaw)) {
    errors.preferredGrade = 'Please select 5 Suta, 6 Suta, or 6+ Suta Makhana.';
  }

  if (!requiredQuantity) {
    errors.requiredQuantity = 'Required quantity details are required.';
  } else if (requiredQuantity.length > MAX_LENGTHS.requiredQuantity) {
    errors.requiredQuantity = `Required quantity must be ${MAX_LENGTHS.requiredQuantity} characters or fewer.`;
  }

  if (!packagingRequirements) {
    errors.packagingRequirements = 'Packaging requirements are required.';
  } else if (packagingRequirements.length > MAX_LENGTHS.packagingRequirements) {
    errors.packagingRequirements = `Packaging requirements must be ${MAX_LENGTHS.packagingRequirements} characters or fewer.`;
  }

  if (!additionalMessage) {
    errors.additionalMessage = 'Please include a brief note on your requirement.';
  } else if (additionalMessage.length > MAX_LENGTHS.additionalMessage) {
    errors.additionalMessage = `Message must be ${MAX_LENGTHS.additionalMessage} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
      message: 'Please review the highlighted fields and try again.',
    };
  }

  if (typeof raw.submittedAfterMs === 'number') {
    if (!Number.isFinite(raw.submittedAfterMs) || raw.submittedAfterMs < 1200) {
      return {
        ok: false,
        errors: { form: 'Please take a moment to review your enquiry before submitting.' },
        message: 'Please take a moment to review your enquiry before submitting.',
      };
    }
  }

  return {
    ok: true,
    data: {
      fullName,
      companyName,
      businessEmail,
      phoneWhatsapp,
      country,
      destinationPort,
      preferredGrade: preferredGradeRaw as ProductGradeCode,
      requiredQuantity,
      packagingRequirements,
      additionalMessage,
    },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
