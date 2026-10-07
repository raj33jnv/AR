import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { CONTACT, getEmailComposeUrl } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, GlobeIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Free Consultation",
  description:
    "Call +91 89051 96137, WhatsApp us, or send a message. We reply the same day (Mon–Sat). Free consultation for your business — honest advice, no pressure.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Talk to Us — It's Free"
        description="Call, WhatsApp, or send a message below. We usually reply the same day (Mon–Sat)."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 grid gap-4 sm:grid-cols-3">
              <a href={CONTACT.phoneHref} className="card-hover gradient-border group flex items-center gap-4 p-6">
                <span className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-light to-accent text-white shadow-md shadow-accent/20 transition-transform group-hover:scale-105">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-label text-muted">Call Us</p>
                  <p className="truncate text-lg font-bold text-foreground">{CONTACT.phone}</p>
                </div>
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover gradient-border group flex items-center gap-4 p-6"
              >
                <span className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-md shadow-[#25D366]/25 transition-transform group-hover:scale-105">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-label text-muted">WhatsApp</p>
                  <p className="truncate text-lg font-bold text-foreground">Chat with us</p>
                </div>
              </a>
              <a
                href={getEmailComposeUrl("Enquiry from your website")}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover gradient-border group flex items-center gap-4 p-6"
              >
                <span className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-primary/20 transition-transform group-hover:scale-105 dark:bg-primary-light">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-label text-muted">Email Us</p>
                  <p className="truncate text-lg font-bold text-foreground">{CONTACT.email}</p>
                </div>
              </a>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <h2 className="font-display mb-6 text-2xl font-bold text-foreground">Send Us a Message</h2>
              <ContactForm />
            </Reveal>
            <Reveal className="lg:col-span-2" delay={0.1}>
              <h2 className="font-display mb-6 text-2xl font-bold text-foreground">Business Info</h2>
              <div className="gradient-border space-y-6 p-6">
                <InfoBlock title="Office Location" content={CONTACT.location} icon={<MapPinIcon className="h-5 w-5" />} />
                <InfoBlock title="Service Area" content={CONTACT.serviceArea} icon={<GlobeIcon className="h-5 w-5" />} />
                <InfoBlock title="Business Hours" content={CONTACT.hours} icon={<ClockIcon className="h-5 w-5" />} />
              </div>
              <div className="mesh-bg relative mt-6 overflow-hidden rounded-2xl p-7 text-white">
                <div className="absolute inset-0 grid-pattern" />
                <div className="relative">
                  <h3 className="font-display mb-5 font-bold">What happens next?</h3>
                  <ol className="space-y-4">
                    {[
                      "We review your enquiry within 24 hours",
                      "Schedule a free 30-minute consultation",
                      "Receive a tailored strategy & quote",
                      "Start growing your business",
                    ].map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, content, icon }: { title: string; content: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent-pale text-accent">
        {icon}
      </span>
      <div>
        <p className="text-label text-muted">{title}</p>
        <p className="mt-1 font-semibold text-foreground">{content}</p>
      </div>
    </div>
  );
}
