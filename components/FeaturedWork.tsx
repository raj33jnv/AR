import Link from "next/link";
import Reveal, { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/portfolio-data";

export default function FeaturedWork() {
  const featured = CASE_STUDIES.slice(0, 3);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent-secondary/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow mb-4">Portfolio</span>
              <h2 className="text-display-lg font-display text-foreground">
                Results That Speak
              </h2>
              <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-accent to-accent-secondary" />
            </div>
            <Link href="/portfolio" className="btn-outline shrink-0">
              View All Work
            </Link>
          </div>
        </Reveal>

        <StaggerContainer className="grid gap-6 lg:grid-cols-3">
          {featured.map((study) => (
            <StaggerItem key={study.slug}>
              <Link
                href={`/portfolio/${study.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-primary p-6 text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/30"
              >
                <div className="absolute inset-0 bg-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <span className="mb-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-light">
                    {study.industry}
                  </span>
                  <h3 className="mb-2 text-lg font-bold leading-snug">{study.client}</h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400">{study.summary}</p>
                  <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                    {study.results.slice(0, 2).map((r) => (
                      <div key={r.metric}>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500">{r.metric}</p>
                        <p className="text-sm font-bold text-accent-light">{r.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
