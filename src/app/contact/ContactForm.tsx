'use client';

import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, ArrowUpRight, ChevronDown } from 'lucide-react';

const inquiryOptions = [
  'General Inquiry',
  'Business & Enterprise Solutions',
  'Technology Partnerships',
  'Research & Development',
  'Product Inquiries',
  'Careers & Opportunities',
  'Other',
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organisation: '',
    subject: '',
    inquiryType: inquiryOptions[0],
    message: '',
  });

  // Preselect the inquiry type when arriving from a Services page button (/contact?service=...).
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('service');
    if (!wanted) return;
    const w = wanted.toLowerCase();
    if (w.includes('research')) {
      setFormData((prev) => ({ ...prev, inquiryType: 'Research & Development' }));
    } else if (w.includes('ready-to-deploy') || w.includes('product')) {
      setFormData((prev) => ({ ...prev, inquiryType: 'Product Inquiries' }));
    } else {
      const match = inquiryOptions.find((o) => {
        const l = o.toLowerCase();
        return l === w || w.startsWith(l) || l.startsWith(w);
      });
      setFormData((prev) => ({
        ...prev,
        inquiryType: match ?? 'Business & Enterprise Solutions',
      }));
    }
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  type FieldName = 'fullName' | 'email' | 'subject' | 'message';
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in errors) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check every required field, show each error under its field, focus the first one.
    const next: Partial<Record<FieldName, string>> = {};
    if (!formData.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      next.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please enter a message with at least 10 characters.';
    }
    setErrors(next);
    const firstInvalid = (['fullName', 'email', 'subject', 'message'] as FieldName[]).find((f) => next[f]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  if (submitted) {
    const whatsappText = encodeURIComponent(
      `Hello TechVerge Africa! I just submitted an inquiry on your website:\n\n*Name:* ${formData.fullName}\n*Email:* ${formData.email}\n*Organisation:* ${formData.organisation || 'N/A'}\n*Subject:* ${formData.subject}\n*Inquiry Type:* ${formData.inquiryType}\n*Message:* ${formData.message}`
    );

    return (
      <div className="p-8 sm:p-10 rounded-card bg-surface-0 border border-line text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-action-primary text-white flex items-center justify-center mx-auto">
          <CheckCircle2 strokeWidth={1.75} size={32} />
        </div>
        <div className="space-y-2">
          <h3 className="text-h3">
            Thank you, {formData.fullName}.
          </h3>
          <p className="text-base text-ink-muted max-w-md mx-auto leading-relaxed">
            Your message has been sent successfully. Our team has received your details and will get back to you within 24 hours.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`https://wa.me/233591507448?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-button bg-action-primary hover:bg-action-hover text-white font-bold text-xs transition-colors"
          >
            <span>Message via WhatsApp (+233 59 150 7448)</span>
            <ArrowUpRight strokeWidth={1.75} size={14} />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({
                fullName: '',
                email: '',
                organisation: '',
                subject: '',
                inquiryType: inquiryOptions[0],
                message: '',
              });
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-button bg-surface-1 hover:bg-surface-2 text-ink font-semibold text-xs border border-line transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const labelCls = 'block text-sm font-semibold text-ink mb-1.5';
  const inputCls =
    'w-full min-h-12 px-4 py-3 rounded-input bg-surface-1 border border-line text-ink placeholder:text-ink-muted/70 text-base focus:outline-none focus:border-action-primary focus:ring-2 focus:ring-action-primary/20 transition-[border-color,box-shadow] duration-150';
  const fieldCls = (invalid: boolean) =>
    invalid ? `${inputCls} border-[#C02626] focus:border-[#C02626] focus:ring-[#C02626]/20` : inputCls;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Row 1: Full Name & Email Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Full Name <span className="text-action-primary">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Kwame Mensah"
            className={fieldCls(!!errors.fullName)}
          />
          <FieldError id="fullName-error" message={errors.fullName} />
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Email Address <span className="text-action-primary">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            value={formData.email}
            onChange={handleChange}
            placeholder="kwame@example.com"
            className={fieldCls(!!errors.email)}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      {/* Row 2: Organisation (Optional) & Inquiry Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="organisation" className={labelCls}>
            Organisation <span className="text-ink-muted font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            id="organisation"
            name="organisation"
            autoComplete="organization"
            value={formData.organisation}
            onChange={handleChange}
            placeholder="e.g. Mensah Enterprises"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="inquiryType" className={labelCls}>
            Inquiry Type
          </label>
          <div className="relative">
            <select
              id="inquiryType"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className={`${inputCls} appearance-none pr-10 cursor-pointer`}
            >
              {inquiryOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-ink-muted">
              <ChevronDown strokeWidth={1.75} size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Subject */}
      <div>
        <label htmlFor="subject" className={labelCls}>
          Subject <span className="text-action-primary">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          aria-required="true"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          value={formData.subject}
          onChange={handleChange}
          placeholder="How can we help?"
          className={fieldCls(!!errors.subject)}
        />
        <FieldError id="subject-error" message={errors.subject} />
      </div>

      {/* Row 4: Message */}
      <div>
        <label htmlFor="message" className={labelCls}>
          Message <span className="text-action-primary">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project, challenge, or collaboration idea..."
          className={`${fieldCls(!!errors.message)} resize-y`}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      {/* Submit Button */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-button bg-action-primary hover:bg-action-hover active:scale-[0.98] min-h-12 text-white font-bold text-sm transition-[background-color,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-primary disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Sending...</span>
          ) : (
            <>
              <span>Send Message</span>
              <Send strokeWidth={1.75} size={15} />
            </>
          )}
        </button>

        <p className="text-sm text-ink-muted font-normal">
          We respect your privacy &middot; Response within 24 hours
        </p>
      </div>
    </form>
  );
}

/** Error shown directly under its field and announced to screen readers. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B42318]">
      <AlertCircle strokeWidth={1.75} size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
