import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

type HeroProps = {
  headline: string;
  subtext: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  compact?: boolean;
};

export default function Hero({
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  compact = false,
}: HeroProps) {
  return (
    <section className="hero-offset mesh-bg relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent/15 blur-[90px]" />

      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          compact ? "py-14 sm:py-16" : "py-16 sm:py-24"
        }`}
      >
        <div className="max-w-3xl">
          <h1 className={`text-white ${compact ? "text-display-lg" : "text-display-xl"}`}>
            {headline}
          </h1>
          <p className="text-lead mt-5 text-slate-300">{subtext}</p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary">
                  {primaryCta.label}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
}
