import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import { SERVICES, CONTACT } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Services: SEO, Websites, Social Media, GST & ITR",
  description:
    "Eight services under one roof — Google ranking (SEO), website development, social media, Google Business Profile, digital marketing, ITR filing, GST, and CA support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything Your Business Needs"
        description="Marketing that brings you customers, and CA services that keep your business tension-free — all from one team, under one roof."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.shortDescription}
                icon={service.icon}
                href={service.href}
              />
            ))}
          </div>

          <div className="mesh-bg relative mt-14 overflow-hidden rounded-2xl p-8 text-center sm:p-10">
            <div className="absolute inset-0 grid-pattern" />
            <h2 className="font-display relative text-xl font-bold text-white sm:text-2xl">
              Not sure which service you need?
            </h2>
            <p className="relative mt-3 text-slate-300">
              Call us at{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-accent-secondary hover:underline">
                {CONTACT.phone}
              </a>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-accent-secondary hover:underline">
                book a free consultation
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
