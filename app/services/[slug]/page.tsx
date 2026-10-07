import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import SectionHeading from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { getServiceSchema, getFAQSchema, getBreadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { CONTACT, getEmailComposeUrl } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

const SLUGS = [
  "seo",
  "website-development",
  "social-media",
  "google-business",
  "digital-marketing",
  "itr-filing",
  "gst-registration",
  "ca-compliance",
] as const;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug];
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          getServiceSchema(service.title, service.description),
          getFAQSchema(service.faqs),
          getBreadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${slug}` },
          ]),
        ]}
      />
      <Hero
        headline={service.headline}
        subtext={service.description}
        compact
        primaryCta={{ label: "Get Started", href: "/contact" }}
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.title }]} />

          <SectionHeading
            eyebrow="Benefits"
            title="Key Benefits"
            subtitle="Why businesses choose our service."
            centered={false}
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {service.benefits.map((b) => (
              <div key={b.title} className="card-hover gradient-border p-6">
                <h3 className="mb-2 font-bold text-foreground">{b.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding dot-pattern bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Included" title="What's Included" subtitle="Everything you get with this service." />
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl bg-card p-4 text-sm shadow-sm"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                  ✓
                </span>
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Process" title="Our Process" subtitle="How we deliver results." />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div key={step.step} className="text-center">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-light text-lg font-extrabold text-white shadow-lg shadow-accent/25">
                  {step.step}
                </span>
                <h3 className="mb-1 font-bold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/60">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <FAQ items={service.faqs} />
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="text-muted">
            Questions? Call{" "}
            <a href={CONTACT.phoneHref} className="font-semibold text-accent hover:underline">
              {CONTACT.phone}
            </a>{" "}
            or email{" "}
            <a
              href={getEmailComposeUrl(`Enquiry: ${service.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent hover:underline"
            >
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>

      <CTABanner headline={`Ready for ${service.title}?`} />
    </>
  );
}
