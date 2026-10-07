import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import { CONTACT, SITE } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that govern the use of AshvaGrow's website and services.",
  path: "/terms",
});

const SECTIONS = [
  {
    title: "Services",
    body: [
      `${SITE.name} provides digital marketing services (SEO, website development, social media management, Google Business Profile management, digital marketing) and business compliance services (ITR filing, GST registration and filing, CA compliance support) to businesses in India.`,
      "The specific scope, deliverables, timelines, and fees for your engagement are defined in your proposal or service agreement.",
    ],
  },
  {
    title: "Client Responsibilities",
    body: [
      "You agree to provide accurate, complete, and timely information and documents required to deliver the services — including access credentials, business details, and financial records where applicable.",
      "For compliance services, timely submission of documents is essential; government deadlines may be missed if information is delayed, and associated penalties are not our responsibility.",
    ],
  },
  {
    title: "Payments",
    body: [
      "Fees are billed as per your chosen plan or proposal. Annual plans may be paid upfront or by agreed instalments. Government fees, ad spend, domain and hosting charges, and third-party tool subscriptions are payable separately unless stated otherwise.",
    ],
  },
  {
    title: "Results Disclaimer",
    body: [
      "We follow proven, ethical practices, but search rankings, traffic, and lead volumes depend on many external factors (competition, platform algorithms, market conditions). Case-study results shown on this website are illustrative and do not guarantee identical outcomes.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "Upon full payment, deliverables created specifically for you (such as your website and content) belong to you. Our internal tools, processes, and pre-existing materials remain our property.",
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      `To the maximum extent permitted by law, ${SITE.name}'s total liability under any engagement is limited to the fees paid for the service giving rise to the claim.`,
    ],
  },
  {
    title: "Termination",
    body: [
      "Either party may end an engagement with written notice as per the service agreement. Fees for work already performed remain payable.",
    ],
  },
  {
    title: "Contact",
    body: [
      `Questions about these terms? Reach us at ${CONTACT.email} or ${CONTACT.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description="The terms that govern the use of our website and services. Last updated: October 2026."
      />
      <section className="section-padding">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="gradient-border p-7 sm:p-10">
            <p className="leading-relaxed text-muted">
              By using this website or engaging {SITE.name} for services, you agree to the terms
              below. Please read them carefully.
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
