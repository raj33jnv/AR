import Link from "next/link";
import Reveal, { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";
import { CASE_STUDIES } from "@/lib/portfolio-data";

export default function FeaturedWork() {
  const featured = CASE_STUDIES.slice(0, 3);

  return (
    <section className="section-padding relative overflow-hidden bg-surface/70">
      <div className="absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/8 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow mb-4">Portfolio</span>
              <h2 className="text-display-lg text-foreground">Results That Speak</h2>
              <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-accent-light to-accent-secondary" />
            </div>
            <Link href="/portfolio" className="btn-outline shrink-0">
              View All Work
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <StaggerContainer className="grid gap-6 lg:grid-cols-3">
          {featured.map((study) => (
            <StaggerItem key={study.slug}>
              <Link
                href={`/portfolio/${study.slug}`}
                className="mesh-bg group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 text-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/40"
              >
                <div className="absolute inset-0 bg-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <span className="mb-4 inline-block w-fit rounded-full bg-accent-light/15 px-3 py-1 text-xs font-semibold text-accent-secondary ring-1 ring-accent-light/25">
                    {study.industry}
                  </span>
                  <h3 className="font-display mb-2 text-lg font-bold leading-snug">{study.client}</h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400">{study.summary}</p>
                  <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                    {study.results.slice(0, 2).map((r) => (
                      <div key={r.metric}>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500">{r.metric}</p>
                        <p className="mt-0.5 text-sm font-bold text-accent-secondary">{r.value}</p>
                      </div>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-light transition-all group-hover:gap-3">
                    Read case study
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
