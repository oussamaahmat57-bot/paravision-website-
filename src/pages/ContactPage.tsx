import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  TrendingUp,
  Info,
} from 'lucide-react';
import { ENQUIRY_TYPES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';

const ENQUIRY_META: Record<
  (typeof ENQUIRY_TYPES)[number],
  { icon: React.FC<{ className?: string }>; desc: string }
> = {
  'General Enquiries': {
    icon: MessageSquare,
    desc: 'Questions about ParaVision, media requests, and speaking invitations.',
  },
  'Healthcare Partnerships': {
    icon: Building2,
    desc: 'Hospitals, diagnostic laboratories, and clinical workflow collaborations.',
  },
  'Research Collaborations': {
    icon: FlaskConical,
    desc: 'Universities, parasitology departments, and ethical dataset initiatives.',
  },
  'Technology Partnerships': {
    icon: Cpu,
    desc: 'Edge hardware, microscopy optics, cloud AI, and open-source contributors.',
  },
  'Institutional Collaborations': {
    icon: Landmark,
    desc: 'NGOs, public health agencies, and international innovation programmes.',
  },
  'Investor Enquiries': {
    icon: TrendingUp,
    desc: 'Grant makers, impact funds, and strategic long-term innovation supporters.',
  },
};

interface FormState {
  name: string;
  email: string;
  organisation: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  organisation: '',
  subject: 'General Enquiries',
  message: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please select or enter a subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please share a brief message (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact & Partnerships"
        breadcrumb="Contact"
        title="Partner With ParaVision"
        description="Whether you represent a hospital, research institution, technology partner, or impact organisation, we would be pleased to connect."
      />

      {/* ENQUIRY CATEGORIES */}
      <section className="py-16 bg-surface-muted border-b border-surface-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-navy">Select an Enquiry Category</h2>
            <p className="text-sm text-charcoal-muted mt-1">
              Click any pathway below to pre-select the subject line in the contact form.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENQUIRY_TYPES.map((type) => {
              const meta = ENQUIRY_META[type];
              const Icon = meta.icon;
              const isSelected = form.subject === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, subject: type }));
                    setSubmitted(false);
                    document.getElementById('contact-form-section')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  className={`text-left rounded-card p-5 border transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-navy text-white border-navy shadow-cardHover'
                      : 'bg-white text-charcoal border-surface-border hover:border-medical/40 hover:shadow-card'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-cyanTech/20 text-cyanTech' : 'bg-medical-light text-medical'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      className={`font-display text-sm font-bold ${
                        isSelected ? 'text-white' : 'text-navy'
                      }`}
                    >
                      {type}
                    </h3>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        isSelected ? 'text-slate-300' : 'text-charcoal-muted'
                      }`}
                    >
                      {meta.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM + DETAILS */}
      <section id="contact-form-section" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Info Sidebar */}
            <Reveal className="lg:col-span-4 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-medical">
                  Direct Channels
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mt-1.5">
                  Start a Meaningful Dialogue
                </h2>
                <p className="text-sm text-charcoal-muted leading-relaxed mt-3">
                  Share details about your organisation, research question, or partnership idea.
                  Every message helps shape ParaVision’s path toward accessible diagnostic support.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-surface-muted border border-surface-border p-4 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-medical shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                      Email (Placeholder)
                    </p>
                    <p className="text-sm font-semibold text-navy mt-0.5">
                      [contact@paravision-placeholder.org]
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-surface-muted border border-surface-border p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-medical shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                      Regional Focus
                    </p>
                    <p className="text-sm font-semibold text-navy mt-0.5">
                      Nigeria & Sub-Saharan Africa
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-medical-light/60 border border-medical-soft p-4 flex items-start gap-2.5 text-xs text-navy leading-relaxed">
                <Info className="w-4 h-4 text-medical shrink-0 mt-0.5" />
                <p>
                  <strong>Form Preview Notice:</strong> This static front-end validates and confirms
                  enquiries locally. Connect a backend email endpoint (e.g., Formspree, Resend, or
                  institutional API) before production launch.
                </p>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <div className="rounded-panel bg-white border border-surface-border shadow-card p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="py-10 text-center max-w-md mx-auto space-y-4">
                    <div className="w-16 h-16 rounded-full bg-cyanTech-light text-cyanTech-dark flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy">
                      Enquiry Ready & Recorded Locally
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      Thank you, <strong>{form.name}</strong>. Your{' '}
                      <strong>{form.subject}</strong> message for ParaVision has passed validation.
                      In production, connect an email API endpoint to deliver submissions directly
                      to the ParaVision inbox.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, name: e.target.value }));
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          placeholder="Dr. Adaobi Okonkwo"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical/30 transition-colors ${
                            errors.name ? 'border-red-400 bg-red-50/40' : 'border-surface-border bg-surface-muted/40 focus:bg-white'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, email: e.target.value }));
                            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                          }}
                          placeholder="name@organisation.org"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical/30 transition-colors ${
                            errors.email ? 'border-red-400 bg-red-50/40' : 'border-surface-border bg-surface-muted/40 focus:bg-white'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Organisation / Institution
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={form.organisation}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, organisation: e.target.value }))
                          }
                          placeholder="Hospital, University, or Company"
                          className="w-full rounded-xl border border-surface-border bg-surface-muted/40 focus:bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical/30 transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Subject / Enquiry Type <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, subject: e.target.value }));
                            if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                          }}
                          className="w-full rounded-xl border border-surface-border bg-surface-muted/40 focus:bg-white px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-medical/30 transition-colors"
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.subject && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.subject}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-navy mb-1.5"
                      >
                        Message <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, message: e.target.value }));
                          if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder="Tell us about your interest in ParaVision, potential collaboration, or enquiry..."
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical/30 transition-colors resize-y ${
                          errors.message ? 'border-red-400 bg-red-50/40' : 'border-surface-border bg-surface-muted/40 focus:bg-white'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-charcoal-subtle">
                        Fields marked with <span className="text-red-600">*</span> are required.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-medical text-white text-sm font-semibold hover:bg-medical-hover transition-colors shadow-md shadow-medical/20"
                      >
                        <Send className="w-4 h-4" />
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
