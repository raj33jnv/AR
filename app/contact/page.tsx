import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AR Business Solutions for a free consultation. Call, email, or fill out our contact form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Ready to grow your business online? Reach out for a free consultation — we'd love to hear from you."
      />

      <section className="relative -mt-6 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Contact cards */}
          <div className="mb-12 grid gap-4 sm:grid-cols-2">
            <a
              href={CONTACT.phoneHref}
              className="card-hover gradient-border group flex items-center gap-4 p-6"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-md shadow-blue-600/15 transition-transform group-hover:scale-105">
                📞
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Call Us</p>
                <p className="text-xl font-bold text-foreground">{CONTACT.phone}</p>
              </div>
            </a>
            <a
              href={CONTACT.emailHref}
              className="card-hover gradient-border group flex items-center gap-4 p-6"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-md shadow-blue-600/15 transition-transform group-hover:scale-105">
                ✉️
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Email Us</p>
                <p className="text-xl font-bold text-foreground">{CONTACT.email}</p>
              </div>
            </a>
          </div>

          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Send Us a Message</h2>
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Business Info</h2>
              <div className="gradient-border space-y-6 p-6">
                <InfoBlock title="Office Location" content={CONTACT.location} icon="📍" />
                <InfoBlock title="Service Area" content={CONTACT.serviceArea} icon="🌐" />
                <InfoBlock title="Business Hours" content={CONTACT.hours} icon="🕐" />
              </div>
              <div className="mt-6 rounded-2xl bg-primary p-6 text-white">
                <h3 className="mb-4 font-bold">What happens next?</h3>
                <ol className="space-y-3">
                  {[
                    "We review your enquiry within 24 hours",
                    "Schedule a free 30-minute consultation",
                    "Receive a tailored digital strategy proposal",
                    "Start growing your business online",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/30 text-xs font-bold text-accent-light">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, content, icon }: { title: string; content: string; icon: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</p>
        <p className="mt-0.5 font-semibold text-foreground">{content}</p>
      </div>
    </div>
  );
}
