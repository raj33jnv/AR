import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import { SERVICES, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore AR Business Solutions services: SEO, website development, social media management, Google Business profile management, ITR filing, GST registration, and business CA compliance support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Our Services"
        description="Complete business growth and compliance solutions. From digital marketing to ITR filing, GST registration, and CA support, we handle it all."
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

          <div className="relative mt-14 overflow-hidden rounded-2xl bg-primary p-8 text-center sm:p-10">
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <h2 className="relative text-xl font-bold text-white sm:text-2xl">Not sure which service you need?</h2>
            <p className="relative mt-3 text-slate-300">
              Call us at{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-accent-light hover:underline">
                {CONTACT.phone}
              </a>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-accent-light hover:underline">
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
