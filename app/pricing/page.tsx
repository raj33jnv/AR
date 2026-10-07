import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import PricingCard from "@/components/PricingCard";
import FAQ from "@/components/FAQ";
import SectionHeading from "@/components/SectionHeading";
import { PRICING_TIERS, CONTACT, getEmailComposeUrl } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — Plans from ₹11,999/Year",
  description:
    "Clear yearly plans for Indian businesses: Starter ₹11,999, Growth ₹24,999, or a custom plan built around your requirement. Proper bills, instalments available.",
  path: "/pricing",
});

const PRICING_FAQS = [
  {
    question: "Is there any extra setup fee?",
    answer:
      "No. Starter and Growth prices are all-inclusive. If your requirement needs something extra (like a very large website), we'll tell you the exact cost before you pay anything.",
  },
  {
    question: "How does the Custom Plan work?",
    answer:
      "Simple — message us on WhatsApp or email with what you need: which services, your goals, your budget. We'll send you a clear quotation within 24 hours. Asking costs nothing, and there's no pressure.",
  },
  {
    question: "Why are Starter and Growth yearly plans?",
    answer:
      "Because real results on Google take a few months of steady work. A yearly plan keeps the work consistent — and it costs you much less than paying month to month.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Yes, anytime. If you upgrade, you pay only the difference. If you want to come down, the change applies from your next renewal.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "Yes. You can pay every 3 months or every 6 months instead of all at once. Just tell us what suits your budget.",
  },
  {
    question: "How can I pay? Will I get a bill?",
    answer:
      "UPI, bank transfer (NEFT/IMPS), and all major cards. Yes — you get a proper invoice for every payment.",
  },
  {
    question: "Is anything NOT included in these prices?",
    answer:
      "The ad budget you give to Google or Facebook, your domain name (around ₹1,000/year), and any paid tools are separate. We always tell you about any extra cost before it happens — no surprises.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple Plans, Clear Prices"
        description="Yearly packages for every budget. Pay once or in instalments — proper bills, no hidden charges."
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
                custom={tier.custom}
                cta={tier.cta}
              />
            ))}
          </div>

          <div className="mt-14 gradient-border rounded-2xl p-8 text-center sm:p-10">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">Want Something Different?</h2>
            <p className="mt-2 text-muted">
              Every business is different. Tell us what you need and we&apos;ll make a plan that fits your budget.
            </p>
            <p className="mt-4 text-sm text-muted">
              Call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-accent hover:underline">
                {CONTACT.phone}
              </a>{" "}
              or email{" "}
              <a
                href={getEmailComposeUrl("Custom plan quotation")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline"
              >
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
