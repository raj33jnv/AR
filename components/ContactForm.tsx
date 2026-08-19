"use client";

import { useState, FormEvent } from "react";
import { SERVICES, CONTACT } from "@/lib/constants";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: FormData) {
    const newErrors: Record<string, string> = {};
    if (!form.get("name")) newErrors.name = "Name is required";
    if (!form.get("phone")) newErrors.phone = "Phone is required";
    if (!form.get("email")) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.get("email") as string)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.get("message")) newErrors.message = "Message is required";
    return newErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const subject = encodeURIComponent(`Enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nPhone: ${form.get("phone")}\nEmail: ${form.get("email")}\nBusiness: ${form.get("business")}\nService: ${form.get("service")}\n\nMessage:\n${form.get("message")}`
    );
    const mailtoUrl = `${CONTACT.emailHref}?subject=${subject}&body=${body}`;
    window.open(mailtoUrl, "_self");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="gradient-border rounded-2xl p-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-3xl">
          ✓
        </div>
        <p className="text-xl font-bold text-foreground">Thank you for reaching out!</p>
        <p className="mt-2 text-sm text-muted">Your email client should open shortly. We&apos;ll get back to you within 24 hours.</p>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-card px-4 py-3 text-sm text-foreground transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 ${
      errors[field] ? "border-red-400" : "border-border"
    }`;

  return (
    <form onSubmit={handleSubmit} className="gradient-border space-y-5 p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" name="name" error={errors.name} className={inputClass("name")} />
        <Field label="Phone Number *" name="phone" type="tel" error={errors.phone} className={inputClass("phone")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email Address *" name="email" type="email" error={errors.email} className={inputClass("email")} />
        <Field label="Business Name" name="business" className={inputClass("business")} />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-foreground">
          Service Interest
        </label>
        <select
          id="service"
          name="service"
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          <option value="">Select a service</option>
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
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={inputClass("message")}
          placeholder="Tell us about your business and how we can help..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  className: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label}
      </label>
      <input id={name} name={name} type={type} className={className} />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
