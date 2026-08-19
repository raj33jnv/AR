import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import PricingCard from "@/components/PricingCard";
import FAQ from "@/components/FAQ";
import SectionHeading from "@/components/SectionHeading";
import { PRICING_TIERS, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Annual digital marketing packages for Indian businesses. Starter, Growth, and Premium yearly plans for SEO, websites, and social media.",
};

const PRICING_FAQS = [
  {
    question: "Are there any setup fees?",
    answer:
      "Starter and Growth plans have no setup fees. Premium plans may include a one-time setup fee for custom website development, which we'll discuss during consultation.",
  },
  {
    question: "What is the minimum contract period?",
    answer:
      "All plans are billed annually on a 12-month contract. This gives enough time to implement strategies and see meaningful SEO and marketing results.",
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer:
      "Yes. You can change your plan at any time. Upgrades take effect immediately with a prorated adjustment; downgrades apply from your next annual renewal.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "Yes. We offer quarterly or half-yearly payment options for annual plans. Contact us to discuss a payment schedule that works for your business.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, bank transfer, and all major credit/debit cards. Invoices are provided for all payments.",
  },
  {
    question: "What's not included in these packages?",
    answer:
      "Ad spend (Google Ads, Facebook Ads budget), domain registration, premium stock photos, and third-party tool subscriptions are not included. We'll clearly outline any additional costs upfront.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple, Transparent Pricing"
        description="Annual packages designed for Indian businesses at every stage. Pay once per year — no hidden fees."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <PricingCard
                key={tier.name}
                name={tier.name}
                originalPrice={tier.originalPrice}
                price={tier.price}
                period={tier.period}
                discount={tier.discount}
                description={tier.description}
                features={tier.features}
                highlighted={tier.highlighted}
                cta={tier.cta}
              />
            ))}
          </div>

          <div className="mt-14 gradient-border rounded-2xl p-8 text-center sm:p-10">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">Need a Custom Solution?</h2>
            <p className="mt-2 text-muted">
              Every business is unique. Contact us for a tailored quote based on your specific needs.
            </p>
            <p className="mt-4 text-sm text-muted">
              Call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-accent hover:underline">
                {CONTACT.phone}
              </a>{" "}
              or email{" "}
              <a href={CONTACT.emailHref} className="font-semibold text-accent hover:underline">
                {CONTACT.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding dot-pattern bg-surface/60">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading eyebrow="FAQ" title="Pricing FAQ" />
          <FAQ items={PRICING_FAQS} />
        </div>
      </section>

      <CTABanner
        headline="Start with a Free Consultation"
        subtext="Not sure which plan is right? We'll help you choose the perfect package for your business."
      />
    </>
  );
}
