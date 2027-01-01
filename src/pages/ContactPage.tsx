import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CONTACT_DATA } from '../data/pages';
import { MAKHANA_GRADES, normalizeGradeParam } from '../data/products';
import { SITE_CONFIG } from '../data/site';
import {
  validateEnquiry,
  type ValidationErrorMap,
} from '../lib/enquiryValidation';
import { useGsapReveal } from '../lib/gsap';
import { applyPageSeo } from '../lib/seo';

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneWhatsapp: string;
  country: string;
  destinationPort: string;
  preferredGrade: string;
  requiredQuantity: string;
  packagingRequirements: string;
  additionalMessage: string;
  website: string;
}

function createInitialFormState(preferredGrade: string): FormState {
  return {
    fullName: '',
    companyName: '',
    businessEmail: '',
    phoneWhatsapp: '',
    country: '',
    destinationPort: '',
    preferredGrade,
    requiredQuantity: '',
    packagingRequirements: '',
    additionalMessage: '',
    website: '',
  };
}

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const [searchParams] = useSearchParams();
  const initialGrade = normalizeGradeParam(searchParams.get('grade'));

  const [form, setForm] = useState<FormState>(() =>
    createInitialFormState(initialGrade)
  );
  const [errors, setErrors] = useState<ValidationErrorMap>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  useGsapReveal(pageRef);

  useEffect(() => {
    applyPageSeo({
      title: `Contact Us & Request a Quote | ${SITE_CONFIG.brandName}`,
      description:
        'Contact Rivia Global for B2B Indian Makhana export quotations, 5 Suta, 6 Suta, and 6+ Suta grade availability, and bulk packaging coordination.',
      path: '/contact',
    });
  }, []);

  useEffect(() => {
    const paramGrade = normalizeGradeParam(searchParams.get('grade'));
    setForm((prev) => ({
      ...prev,
      preferredGrade: paramGrade,
    }));
  }, [searchParams]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationErrorMap]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof ValidationErrorMap];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') {
      return;
    }
    setServerMessage('');

    const payload = {
      ...form,
      submittedAfterMs: Date.now() - mountedAtRef.current,
    };

    const validation = validateEnquiry(payload);
    if (!validation.ok) {
      setErrors(validation.errors);
      setStatus('error');
      setServerMessage(validation.message);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const validated = validation.data;
      const formSubmitPayload = {
        fullName: validated.fullName,
        companyName: validated.companyName,
        businessEmail: validated.businessEmail,
        email: validated.businessEmail,
        phoneWhatsapp: validated.phoneWhatsapp,
        country: validated.country,
        destinationPort: validated.destinationPort,
        preferredGrade: validated.preferredGrade,
        requiredQuantity: validated.requiredQuantity,
        packagingRequirements: validated.packagingRequirements,
        additionalMessage: validated.additionalMessage,
        _subject: 'New export enquiry',
        _template: 'table',
      };

      const response = await fetch('https://formsubmit.co/ajax/exports@riviaglobal.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formSubmitPayload),
      });

      let responseData: { success?: string | boolean; message?: string } = {};
      try {
        responseData = (await response.json()) as {
          success?: string | boolean;
          message?: string;
        };
      } catch {
        responseData = {};
      }

      if (!response.ok || responseData.success !== 'true') {
        setStatus('error');
        setServerMessage(
          'Unable to send your enquiry right now. Please email exports@riviaglobal.com directly.'
        );
        return;
      }

      setStatus('success');
      setServerMessage(
        responseData.message ||
          'Thank you. Your export enquiry has been received by the Rivia Global export desk.'
      );
      setForm(createInitialFormState(initialGrade));
      mountedAtRef.current = Date.now();
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error while submitting your enquiry. Please email exports@riviaglobal.com directly.'
      );
    }
  };

  const inputBaseClass =
    'mt-2 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-ink transition-colors duration-300 placeholder:text-ink/45 focus:border-violet sm:text-sm';

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow={CONTACT_DATA.hero.eyebrow}
        title={CONTACT_DATA.hero.title}
        subtitle={CONTACT_DATA.hero.subtitle}
        floralLayout="contact"
      />

      <section className="bg-sand py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          {/* Direct Export Desk Panel */}
          <aside data-reveal className="rounded-xl border border-ink/20 bg-stone p-8 text-ink">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              DIRECT EXPORT DESK
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">
              {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">
              {SITE_CONFIG.footerIntro}
            </p>

            <dl className="mt-8 space-y-5 border-t border-ink/15 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-violet">
                    Business Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-ink transition-colors duration-300 hover:text-violet"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-violet">
                    Origin
                  </dt>
                  <dd className="mt-1 text-ink/90">{SITE_CONFIG.origin}</dd>
                </div>
              </div>

              {SITE_CONFIG.whatsapp.enabled && (
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-violet">
                      {SITE_CONFIG.whatsapp.label}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={SITE_CONFIG.whatsapp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink transition-colors duration-300 hover:text-violet"
                      >
                        {SITE_CONFIG.whatsapp.number}
                      </a>
                      <span className="block text-xs text-ink/70">India · Direct WhatsApp</span>
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="mt-8 rounded-lg border border-ink/20 bg-ink p-5 text-sand">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sage">
                PRIVATE LABELLING
              </p>
              <p className="mt-2 text-xs leading-relaxed text-sand/90">
                {SITE_CONFIG.privateLabeling.note}
              </p>
            </div>
          </aside>

          {/* 10-Field B2B Enquiry Form */}
          <div data-reveal className="rounded-xl border border-ink/20 bg-card p-6 text-ink sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
              BUYER QUOTATION FORM
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
              Submit your trade requirements
            </h2>
            <p className="mt-2 text-sm text-ink/80">
              Complete the specification fields below so our team can respond accurately.
            </p>

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex items-start gap-3 rounded-lg border border-violet bg-stone p-4 text-sm text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Enquiry Submitted</p>
                  <p className="mt-1 text-ink/90">{serverMessage}</p>
                </div>
              </div>
            )}

            {status === 'error' && serverMessage && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-lg border border-violet bg-stone p-4 text-sm text-ink"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Submission Notice</p>
                  <p className="mt-1 text-ink/90">{serverMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              {/* Honeypot field hidden from human visitors */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-ink">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={`${inputBaseClass} ${
                      errors.fullName ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs font-medium text-violet">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-ink">
                    Company Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.companyName)}
                    aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                    value={form.companyName}
                    onChange={(e) => updateField('companyName', e.target.value)}
                    placeholder="Registered business name"
                    className={`${inputBaseClass} ${
                      errors.companyName ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.companyName && (
                    <p id="companyName-error" className="mt-1.5 text-xs font-medium text-violet">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessEmail" className="block text-sm font-medium text-ink">
                    Business Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="businessEmail"
                    name="businessEmail"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.businessEmail)}
                    aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
                    value={form.businessEmail}
                    onChange={(e) => updateField('businessEmail', e.target.value)}
                    placeholder="procurement@company.com"
                    className={`${inputBaseClass} ${
                      errors.businessEmail ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.businessEmail && (
                    <p id="businessEmail-error" className="mt-1.5 text-xs font-medium text-violet">{errors.businessEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phoneWhatsapp" className="block text-sm font-medium text-ink">
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="phoneWhatsapp"
                    name="phoneWhatsapp"
                    type="tel"
                    required
                    aria-invalid={Boolean(errors.phoneWhatsapp)}
                    aria-describedby={errors.phoneWhatsapp ? 'phoneWhatsapp-error' : undefined}
                    value={form.phoneWhatsapp}
                    onChange={(e) => updateField('phoneWhatsapp', e.target.value)}
                    placeholder="+44 20 7946 0192"
                    className={`${inputBaseClass} ${
                      errors.phoneWhatsapp ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.phoneWhatsapp && (
                    <p id="phoneWhatsapp-error" className="mt-1.5 text-xs font-medium text-violet">{errors.phoneWhatsapp}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-ink">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'country-error' : undefined}
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    placeholder="Importing country"
                    className={`${inputBaseClass} ${
                      errors.country ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.country && (
                    <p id="country-error" className="mt-1.5 text-xs font-medium text-violet">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="destinationPort"
                    className="block text-sm font-medium text-ink"
                  >
                    Destination Port (optional)
                  </label>
                  <input
                    id="destinationPort"
                    name="destinationPort"
                    type="text"
                    aria-invalid={Boolean(errors.destinationPort)}
                    aria-describedby={errors.destinationPort ? 'destinationPort-error' : undefined}
                    value={form.destinationPort}
                    onChange={(e) => updateField('destinationPort', e.target.value)}
                    placeholder="Sea or air port of arrival"
                    className={`${inputBaseClass} ${
                      errors.destinationPort ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.destinationPort && (
                    <p id="destinationPort-error" className="mt-1.5 text-xs font-medium text-violet">
                      {errors.destinationPort}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredGrade"
                    className="block text-sm font-medium text-ink"
                  >
                    Preferred Product Grade <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="preferredGrade"
                    name="preferredGrade"
                    required
                    aria-invalid={Boolean(errors.preferredGrade)}
                    aria-describedby={errors.preferredGrade ? 'preferredGrade-error' : undefined}
                    value={form.preferredGrade}
                    onChange={(e) => updateField('preferredGrade', e.target.value)}
                    className={`${inputBaseClass} ${
                      errors.preferredGrade ? 'border-violet' : 'border-ink/25'
                    }`}
                  >
                    <option value="">Select a Makhana grade</option>
                    {MAKHANA_GRADES.map((grade) => (
                      <option key={grade.id} value={grade.id}>
                        {grade.name}
                      </option>
                    ))}
                  </select>
                  {errors.preferredGrade && (
                    <p id="preferredGrade-error" className="mt-1.5 text-xs font-medium text-violet">
                      {errors.preferredGrade}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="requiredQuantity"
                    className="block text-sm font-medium text-ink"
                  >
                    Required Quantity <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="requiredQuantity"
                    name="requiredQuantity"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.requiredQuantity)}
                    aria-describedby={errors.requiredQuantity ? 'requiredQuantity-error' : undefined}
                    value={form.requiredQuantity}
                    onChange={(e) => updateField('requiredQuantity', e.target.value)}
                    placeholder="Estimated volume or sample request"
                    className={`${inputBaseClass} ${
                      errors.requiredQuantity ? 'border-violet' : 'border-ink/25'
                    }`}
                  />
                  {errors.requiredQuantity && (
                    <p id="requiredQuantity-error" className="mt-1.5 text-xs font-medium text-violet">
                      {errors.requiredQuantity}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="packagingRequirements"
                  className="block text-sm font-medium text-ink"
                >
                  Packaging Requirements <span aria-hidden="true">*</span>
                </label>
                <input
                  id="packagingRequirements"
                  name="packagingRequirements"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.packagingRequirements)}
                  aria-describedby={
                    errors.packagingRequirements ? 'packagingRequirements-error' : undefined
                  }
                  value={form.packagingRequirements}
                  onChange={(e) => updateField('packagingRequirements', e.target.value)}
                  placeholder="Bulk master cartons, inner liner weight, or custom packing enquiry"
                  className={`${inputBaseClass} ${
                    errors.packagingRequirements ? 'border-violet' : 'border-ink/25'
                  }`}
                />
                {errors.packagingRequirements && (
                  <p id="packagingRequirements-error" className="mt-1.5 text-xs font-medium text-violet">
                    {errors.packagingRequirements}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="additionalMessage"
                  className="block text-sm font-medium text-ink"
                >
                  Additional Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="additionalMessage"
                  name="additionalMessage"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.additionalMessage)}
                  aria-describedby={errors.additionalMessage ? 'additionalMessage-error' : undefined}
                  value={form.additionalMessage}
                  onChange={(e) => updateField('additionalMessage', e.target.value)}
                  placeholder="Share target delivery timeline, documentation needs, or questions"
                  className={`${inputBaseClass} ${
                    errors.additionalMessage ? 'border-violet' : 'border-ink/25'
                  }`}
                />
                {errors.additionalMessage && (
                  <p id="additionalMessage-error" className="mt-1.5 text-xs font-medium text-violet">
                    {errors.additionalMessage}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink/80">
                  By submitting this form, you agree to our handling of business enquiry details as described in our{' '}
                  <Link
                    to="/privacy"
                    className="font-medium text-violet underline underline-offset-4 hover:text-ink"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sand transition-colors duration-300 hover:bg-violet hover:text-white active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'SEND ENQUIRY'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
