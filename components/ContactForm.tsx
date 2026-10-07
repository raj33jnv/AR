"use client";

import { useState, FormEvent } from "react";
import { SERVICES, CONTACT, getEmailComposeUrl } from "@/lib/constants";
import { MailIcon, WhatsAppIcon } from "@/components/icons";

type Mode = "whatsapp" | "email";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState<Mode | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: FormData) {
    const newErrors: Record<string, string> = {};
    if (!form.get("name")) newErrors.name = "Please enter your name";
    const phone = (form.get("phone") as string) || "";
    if (!phone) newErrors.phone = "Please enter your phone number";
    else if (!/^[+\d][\d\s-]{8,14}$/.test(phone.trim())) newErrors.phone = "Enter a valid phone number";
    const email = (form.get("email") as string) || "";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Enter a valid email address";
    if (!form.get("message")) newErrors.message = "Tell us a little about what you need";
    return newErrors;
  }

  function buildMessage(form: FormData) {
    return [
      `Hi AshvaGrow! I'd like a free consultation.`,
      ``,
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      form.get("email") ? `Email: ${form.get("email")}` : "",
      form.get("business") ? `Business: ${form.get("business")}` : "",
      form.get("service") ? `Service: ${form.get("service")}` : "",
      ``,
      `${form.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSubmit(mode: Mode) {
    return (e: FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      const formEl = (e.currentTarget as HTMLElement).closest("form");
      if (!formEl) return;
      const form = new FormData(formEl as HTMLFormElement);
      const validationErrors = validate(form);

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      const text = buildMessage(form);

      if (mode === "whatsapp") {
        window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else {
        window.open(getEmailComposeUrl(`Enquiry from ${form.get("name")}`, text), "_blank", "noopener");
      }
      setSubmitted(mode);
    };
  }

  if (submitted) {
    return (
      <div className="gradient-border rounded-2xl p-10 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent-pale text-accent">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-display text-xl font-bold text-foreground">Thank you for reaching out!</p>
        <p className="mt-2 text-sm text-muted">
          {submitted === "whatsapp"
            ? "WhatsApp should open with your message ready to send. We reply within a few business hours."
            : "Gmail should open in a new tab with your message ready to send. We'll get back to you within 24 hours."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="btn-outline mt-6 !px-5 !py-2.5 text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-all focus:border-accent-light focus:outline-none focus:ring-2 focus:ring-accent-light/25 ${
      errors[field] ? "border-red-400" : "border-border"
    }`;

  return (
    <form onSubmit={handleSubmit("whatsapp")} className="gradient-border space-y-5 p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required name="name" autoComplete="name" error={errors.name} className={inputClass("name")} placeholder="Your name" />
        <Field label="Phone Number" required name="phone" type="tel" autoComplete="tel" error={errors.phone} className={inputClass("phone")} placeholder="+91 98XXX XXXXX" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email Address" name="email" type="email" autoComplete="email" error={errors.email} className={inputClass("email")} placeholder="you@example.com" />
        <Field label="Business Name" name="business" autoComplete="organization" className={inputClass("business")} placeholder="Your business (optional)" />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-foreground">
          Service Interest
        </label>
        <select id="service" name="service" className={inputClass("service")} defaultValue="">
          <option value="">Select a service (optional)</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-foreground">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={inputClass("message")}
          placeholder="Tell us about your business and how we can help..."
        />
        {errors.message && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button type="submit" className="btn-primary flex-1 sm:flex-none">
          <WhatsAppIcon className="h-4 w-4" />
          Send via WhatsApp
        </button>
        <button type="button" onClick={handleSubmit("email")} className="btn-outline flex-1 sm:flex-none">
          <MailIcon className="h-4 w-4" />
          Send via Email
        </button>
      </div>
      <p className="text-xs text-muted">
        We usually reply within a few hours (Mon–Sat). Your details stay private — see our{" "}
        <a href="/privacy-policy" className="font-medium text-accent hover:underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  className,
  required = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  className: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={className}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
