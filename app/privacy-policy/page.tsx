import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import { CONTACT, SITE } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How AshvaGrow collects, uses, and protects your personal information.",
  path: "/privacy-policy",
});

const SECTIONS = [
  {
    title: "Information We Collect",
    body: [
      "When you contact us through our website, phone, WhatsApp, or email, we may collect your name, phone number, email address, business name, and the details of your enquiry.",
      "If you become a client, we may additionally collect business and financial information necessary to deliver services such as ITR filing, GST registration, and CA compliance — always with your knowledge and consent.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use your information to respond to enquiries, provide and improve our services, send service updates and reports, and meet legal or regulatory obligations related to tax and compliance work.",
      "We do not sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    title: "Data Sharing",
    body: [
      "We share information only when required to deliver our services (for example, filing returns with government portals on your behalf), when required by law, or with trusted service providers who are bound by confidentiality obligations.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "We take reasonable technical and organisational measures to protect your information against unauthorised access, loss, or misuse. Sensitive client documents are shared and stored only through secure channels.",
    ],
  },
  {
    title: "Cookies & Analytics",
    body: [
      "Our website may use basic analytics to understand how visitors use the site so we can improve it. These tools collect aggregated, non-identifying information.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "You may request access to, correction of, or deletion of your personal information at any time by contacting us. We will respond within a reasonable timeframe.",
    ],
  },
  {
    title: "Contact Us",
    body: [
      `For any privacy-related questions, contact us at ${CONTACT.email} or ${CONTACT.phone}. ${SITE.name} is based in ${CONTACT.location}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we collect, use, and protect your information. Last updated: October 2026."
      />
      <section className="section-padding">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="gradient-border p-7 sm:p-10">
            <p className="leading-relaxed text-muted">
              {SITE.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your
              privacy. This policy explains what information we collect through{" "}
              {SITE.url.replace("https://", "")} and our services, and how we handle it.
            </p>
            {SECTIONS.map((section) => (
              <div key={section.title} className="mt-8">
                <h2 className="font-display mb-3 text-xl font-bold text-foreground">{section.title}</h2>
                {section.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mb-3 leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
