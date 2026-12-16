import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { BUSINESS_INFO, TEAM_MEMBERS } from '../data/raheluData';
import { ResilientImage } from '../components/ResilientImage';

interface ContactPageProps {
  initialService?: string;
  initialProduct?: string;
  initialQuoteOption?: string;
}

const SERVICE_OPTIONS = [
  'Plumbing',
  'Heating',
  'Gas',
  'Sprinkler',
  'Ventilation',
  'New Construction',
  'Renovation',
  'Plumbing Products / Supplies',
  'Other Enquiry',
];

const PROPERTY_TYPES = ['Residential', 'Commercial', 'Industrial'] as const;

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService,
  initialProduct,
  initialQuoteOption,
}) => {
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    initialService && SERVICE_OPTIONS.includes(initialService) ? initialService : 'Plumbing'
  );
  const [propertyType, setPropertyType] = useState<(typeof PROPERTY_TYPES)[number]>('Residential');
  const [projectLocation, setProjectLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState(
    initialProduct
      ? `Product enquiry: ${initialProduct}${initialQuoteOption ? ` (${initialQuoteOption})` : ''}. Please provide availability and pricing.`
      : ''
  );
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    message: string;
    submittedAt: string;
  } | null>(null);

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService)) {
      setServiceRequired(initialService);
    }
    if (initialProduct) {
      setDescription(
        `Product enquiry: ${initialProduct}${initialQuoteOption ? ` (${initialQuoteOption})` : ''}. Please provide availability and pricing.`
      );
    }
  }, [initialService, initialProduct, initialQuoteOption]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Will retry on submit if needed
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});

    // Client-side preflight validation
    const clientErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) clientErrors.fullName = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 10)
      clientErrors.phone = 'Please enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      clientErrors.email = 'Please enter a valid email address.';
    if (projectLocation.trim().length < 2)
      clientErrors.projectLocation = 'Please enter your city or project address.';
    if (description.trim().length < 10)
      clientErrors.description = 'Please describe your project or product request (at least 10 characters).';

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const tokenRes = await fetch('/api/csrf-token');
        const tokenJson = await tokenRes.json();
        token = tokenJson.csrfToken || '';
        setCsrfToken(token);
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          csrfToken: token,
          websiteUrl,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          serviceRequired,
          propertyType,
          projectLocation: projectLocation.trim(),
          preferredDate,
          description: description.trim(),
          quoteOption: initialQuoteOption || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.error || 'Unable to submit your request. Please call 604-597-0004.');
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        message: data.message,
        submittedAt: data.submittedAt,
      });
    } catch {
      setServerError(
        'Network error while submitting your request. Please try again or call 604-597-0004.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F5] text-[#293640]">
      {/* CONTACT HERO */}
      <section className="relative min-h-[48vh] flex items-end pt-32 pb-14 bg-[#0B2239] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.assets.contactHeader}
            alt="Industrial pipe fittings and mechanical assembly"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/86 via-[#0B2239]/44 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#47C9DC] mb-3">
            Surrey Office &amp; Plumbing Supply Showroom
          </p>
          <h1 className="font-display font-black text-white text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.0] tracking-[-0.02em] max-w-3xl mb-5">
            BOOK A SERVICE CALL OR REQUEST AN ESTIMATE.
          </h1>
          <p className="text-base sm:text-lg text-[#EAF4F9] max-w-2xl leading-relaxed">
            Reach our Surrey office directly by phone, email, or the booking form below. A member of our team will confirm timing, pricing, or product availability with you.
          </p>
        </div>
      </section>

      {/* MAIN CONTACT + BOOKING GRID */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: BRANDED CONTACT DIRECTORY & MAP */}
          <div className="lg:col-span-5 space-y-6">
            {/* Large Original Brand Card */}
            <div className="bg-white rounded-2xl border border-[#B6C2CC]/50 p-7 sm:p-8">
              <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#B6C2CC]/40">
                <img
                  src={BUSINESS_INFO.assets.dropEmblem}
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-auto"
                />
                <img
                  src={BUSINESS_INFO.assets.logoBlue}
                  alt="Rahelu Plumbing & Heating Ltd."
                  className="h-11 w-auto object-contain"
                />
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1765B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1765B3] mb-0.5">
                      Showroom &amp; Office Address
                    </p>
                    <p className="font-semibold text-[#15334B]">{BUSINESS_INFO.addressLine1}</p>
                    <p className="text-[#334653]">{BUSINESS_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1765B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1765B3] mb-0.5">
                      Main Office Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.mainPhoneHref}
                      className="font-display font-extrabold text-xl text-[#15334B] hover:text-[#1765B3] tabular-nums transition-colors"
                    >
                      {BUSINESS_INFO.mainPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1765B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1765B3] mb-0.5">
                      Direct Email
                    </p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="font-semibold text-[#15334B] hover:text-[#1765B3] transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Printer className="w-5 h-5 text-[#1765B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1765B3] mb-0.5">
                      Fax
                    </p>
                    <p className="font-semibold text-[#15334B] tabular-nums">{BUSINESS_INFO.fax}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#B6C2CC]/40">
                  <Clock className="w-5 h-5 text-[#1765B3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="w-full">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1765B3] mb-1.5">
                      Office &amp; Showroom Hours
                    </p>
                    <div className="space-y-1 text-sm">
                      {BUSINESS_INFO.hours.map((h) => (
                        <div key={h.day} className="flex justify-between gap-4">
                          <span className="text-[#334653]">{h.day}</span>
                          <span className="font-semibold text-[#15334B] tabular-nums">{h.time}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-[#334653] mt-2 leading-relaxed">
                      {BUSINESS_INFO.afterHoursNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Leadership Cell Contacts */}
            <div className="bg-[#113453] text-white rounded-2xl p-7">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#47C9DC] mb-2">
                Direct Team Numbers
              </p>
              <h2 className="font-display font-extrabold text-xl text-white mb-5">
                Speak directly with Rahelu leadership
              </h2>

              <div className="divide-y divide-white/10">
                {TEAM_MEMBERS.map((m) => (
                  <div key={m.name} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-bold text-base text-white">{m.name}</p>
                      <p className="text-xs text-[#B6C2CC]">{m.role}</p>
                    </div>
                    <a
                      href={m.phoneHref}
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#23B8CA] hover:text-[#113453] text-[#47C9DC] font-bold text-sm tabular-nums transition-colors shrink-0"
                    >
                      {m.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map Location Card */}
            <div className="bg-white rounded-2xl border border-[#B6C2CC]/50 overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#EAF4F9]">
                <iframe
                  title="Rahelu Plumbing & Heating Ltd. Location Map"
                  src="https://www.google.com/maps?q=8299+129+Street+Surrey+BC+V3W+0A6&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4 bg-white">
                <span className="text-xs font-medium text-[#334653]">
                  Unit #111 - 8299 129 Street, Surrey, BC
                </span>
                <a
                  href="https://maps.google.com/?q=8299+129+Street+Surrey+BC+V3W+0A6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1765B3] hover:text-[#113453] whitespace-nowrap"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SERVICE & QUOTE BOOKING FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#B6C2CC]/50 p-7 sm:p-10 shadow-[0_20px_50px_rgba(17,52,83,0.06)]">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1765B3] mb-2">
                  Service &amp; Supply Estimate Form
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#15334B] mb-2">
                  Tell us about your project or plumbing supply request
                </h2>
                <p className="text-sm text-[#334653]">
                  Submit your details below. Our Surrey team will review your request and follow up directly to confirm service timing or supply availability.
                </p>
              </div>

              {receipt ? (
                <div className="rounded-2xl bg-[#EAF4F9] border border-[#23B8CA]/50 p-8 space-y-4">
                  <div className="flex items-center gap-3 text-[#113453]">
                    <CheckCircle2 className="w-7 h-7 text-[#1765B3] shrink-0" aria-hidden="true" />
                    <h3 className="font-display font-extrabold text-2xl">
                      Enquiry Received
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#15334B] leading-relaxed">
                    {receipt.message}
                  </p>
                  <div className="pt-4 border-t border-[#B6C2CC]/60 text-xs text-[#334653] space-y-1">
                    <p>
                      Reference ID:{' '}
                      <span className="font-mono font-semibold text-[#113453]">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <p>
                      Need immediate assistance? Call our Surrey office at{' '}
                      <a
                        href={BUSINESS_INFO.mainPhoneHref}
                        className="font-bold text-[#1765B3] tabular-nums"
                      >
                        {BUSINESS_INFO.mainPhone}
                      </a>
                      .
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setDescription('');
                      }}
                      className="px-5 py-2.5 rounded-lg bg-[#1765B3] text-white font-display font-bold text-xs tracking-wide cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="websiteUrl">Website</label>
                    <input
                      id="websiteUrl"
                      name="websiteUrl"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                    />
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="604-555-0199"
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] tabular-nums focus:outline-none focus:border-[#1765B3]"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Service or Supply Needed *
                      </label>
                      <select
                        id="serviceRequired"
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.serviceRequired && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.serviceRequired}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Property Type Segmented Selector */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2">
                      Property Type *
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {PROPERTY_TYPES.map((type) => {
                        const active = propertyType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setPropertyType(type)}
                            className={`py-3 px-3 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#113453] text-white'
                                : 'bg-[#F0F3F5] text-[#15334B] hover:bg-[#EAF4F9]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        required
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        placeholder="e.g., Surrey / Delta / Langley"
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                      />
                      {fieldErrors.projectLocation && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-xs font-bold uppercase tracking-wider text-[#15334B] mb-2"
                    >
                      Project or Product Description *
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the plumbing, heating, gas, sprinkler, ventilation work, or specific fixture SKUs you need quoted..."
                      className="w-full px-4 py-3 rounded-lg border border-[#B6C2CC] bg-white text-sm text-[#15334B] focus:outline-none focus:border-[#1765B3]"
                    />
                    {fieldErrors.description && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#334653] max-w-xs">
                      The Rahelu team will follow up directly to confirm service timing or product availability.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#1765B3] hover:bg-[#113453] disabled:opacity-60 text-white font-display font-extrabold text-sm tracking-wide transition-colors cursor-pointer shrink-0 group"
                    >
                      <span>{submitting ? 'SENDING REQUEST...' : 'REQUEST MY SERVICE CALL'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
