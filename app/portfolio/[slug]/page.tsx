import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { CASE_STUDIES, getCaseStudy } from "@/lib/portfolio-data";
import { getBreadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.client} — Case Study`,
    description: study.summary,
    path: `/portfolio/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Portfolio", path: "/portfolio" },
          { name: study.client, path: `/portfolio/${slug}` },
        ])}
      />
      <PageHeader eyebrow={study.industry} title={study.title} description={study.summary} />

      <section className="section-padding">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Portfolio", href: "/portfolio" }, { label: study.client }]} />

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              <div className="gradient-border p-7">
                <h2 className="mb-4 text-xl font-bold text-foreground">The Challenge</h2>
                <p className="leading-relaxed text-muted">{study.challenge}</p>
              </div>
              <div className="gradient-border p-7">
                <h2 className="mb-4 text-xl font-bold text-foreground">Our Solution</h2>
                <p className="leading-relaxed text-muted">{study.solution}</p>
              </div>
            </div>

            <div className="gradient-border h-fit p-7">
              <h3 className="mb-5 text-lg font-bold text-foreground">Results</h3>
              <div className="space-y-5">
                {study.results.map((r) => (
                  <div key={r.metric} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{r.metric}</p>
                    <p className="mt-1 text-2xl font-extrabold text-accent">{r.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Services Used</p>
                <div className="flex flex-wrap gap-2">
                  {study.services.map((s) => (
                    <span key={s} className="rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <Link href="/portfolio" className="btn-outline">
              ← Back to Portfolio
            </Link>
          </div>
        </div>
      </section>

      <CTABanner headline="Ready for Similar Results?" />
    </>
  );
}
