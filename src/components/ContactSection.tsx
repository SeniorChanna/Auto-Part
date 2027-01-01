import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { formatPrice, type ProductItem } from '../data/catalog';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

interface ContactSectionProps {
  inquiryProduct: ProductItem | null;
  onClearInquiryProduct: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactSection({ inquiryProduct, onClearInquiryProduct }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (inquiryProduct) {
      setForm((prev) => ({
        ...prev,
        message: `Hello, I would like to inquire about "${inquiryProduct.name}" (SKU: ${inquiryProduct.sku}, Part #: ${inquiryProduct.partNumber}, Demo Price: ${formatPrice(inquiryProduct.priceUsd)}). Please confirm availability and quotation.`,
      }));
      setSubmitted(false);
      setError(null);
    }
  }, [inquiryProduct]);

  const defaultWhatsAppMessage = inquiryProduct
    ? `Hello ${SITE_CONFIG.businessName}, I am inquiring about ${inquiryProduct.name} (SKU: ${inquiryProduct.sku}, Part #: ${inquiryProduct.partNumber}).`
    : `Hello ${SITE_CONFIG.businessName}, I would like to inquire about automotive spare parts availability.`;

  const whatsappUrl = buildWhatsAppUrl(defaultWhatsAppMessage);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please include a message or part inquiry.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', phone: '', message: '' });
    setSubmitted(false);
    setError(null);
    onClearInquiryProduct();
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Business Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-orange-600">Contact Us</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Request Pricing &amp; Availability
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share your vehicle details, part name, or SKU number. Our team responds to retail and
              wholesale inquiries through phone, WhatsApp, or this form.
            </p>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900">Head Office</dt>
                  <dd className="mt-0.5 text-slate-600">{SITE_CONFIG.headOfficeCity}</dd>
                  <dd className="mt-0.5 text-slate-500">{SITE_CONFIG.contact.address}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900">Phone</dt>
                  <dd className="mt-0.5 font-mono text-slate-600">{SITE_CONFIG.contact.phone}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900">WhatsApp</dt>
                  <dd className="mt-0.5 font-mono text-slate-600">{SITE_CONFIG.contact.whatsapp}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900">Email</dt>
                  <dd className="mt-0.5 text-slate-600">{SITE_CONFIG.contact.email}</dd>
                </div>
              </div>
            </dl>

            {/* WhatsApp Inquiry Action */}
            <div className="mt-8">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#16A34A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Inquire on WhatsApp
                </a>
              ) : (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setWhatsappNotice((v) => !v)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#16A34A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] sm:w-auto cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp Inquiry
                  </button>
                  {whatsappNotice && (
                    <p className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                      Add your real WhatsApp number in{' '}
                      <code className="font-mono text-slate-800">src/data/siteConfig.ts</code> (
                      <code className="font-mono text-slate-800">whatsappDigits</code>) to launch
                      live WhatsApp chat directly. In the meantime, you can use the inquiry form.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tell us which spare parts you need and we will follow up with availability and
                pricing.
              </p>

              {inquiryProduct && !submitted && (
                <div className="mt-5 flex items-center justify-between gap-3 rounded-md border border-orange-200 bg-orange-50 px-4 py-3 text-sm">
                  <p className="text-slate-800">
                    Inquiring about:{' '}
                    <strong className="font-semibold">{inquiryProduct.name}</strong>{' '}
                    <span className="font-mono text-xs text-slate-600">
                      ({inquiryProduct.sku})
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={onClearInquiryProduct}
                    className="shrink-0 text-xs font-semibold text-orange-700 underline underline-offset-2 hover:text-orange-900 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              {submitted ? (
                <div className="mt-6 rounded-md border border-emerald-200 bg-white p-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-emerald-600"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h4 className="mt-3 font-display text-lg font-semibold text-slate-900">
                    Inquiry Recorded (Demo Preview)
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you, <strong className="text-slate-900">{form.name}</strong>. Your inquiry
                    has been validated in this catalog preview. Connect your email service or
                    WhatsApp number to receive live customer messages.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-[#0B1220] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#162238] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Full Name <span className="text-orange-600">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Email Address <span className="text-orange-600">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Optional contact number"
                      className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Message / Part Details <span className="text-orange-600">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Include vehicle make/model/year, part name, or SKU number..."
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-600 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-500 cursor-pointer"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Submit Inquiry
                    </button>
                    <p className="text-xs text-slate-500">
                      Catalog inquiry only — no online payment required.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
