import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import { CASE_STUDIES } from "@/lib/portfolio-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Client Results — Real Case Studies from Ahmedabad",
  description:
    "A bike garage ranking #1 on Google Maps, a 4.9★ food outlet, a toy shop parents find first — see what AshvaGrow did for real Ahmedabad businesses.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Work That Speaks for Itself"
        description="Real businesses, real numbers. See what we did for them — and what we can do for you."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.slug}
                href={`/portfolio/${study.slug}`}
                className="group card-hover gradient-border flex flex-col overflow-hidden"
              >
                <div className="h-1.5 bg-gradient-to-r from-accent-light to-accent-secondary" />
                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {study.industry}
                    </span>
                    <span className="text-xs text-muted">{study.city}</span>
                  </div>
                  <h2 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                    {study.title}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{study.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.services.map((s) => (
                      <span key={s} className="rounded-lg bg-surface px-2.5 py-1 text-xs font-medium text-muted">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all group-hover:gap-2">
                    Read case study
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner headline="Want Results Like These?" />
    </>
  );
}
