import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
  eyebrow?: string;
  dark?: boolean;
};

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  eyebrow,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <span
          className={`eyebrow mb-4 ${centered ? "mx-auto" : ""} block w-fit ${
            dark ? "eyebrow-light" : ""
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-display-lg ${dark ? "text-white" : "text-foreground"}`}>{title}</h2>
      <div
        className={`mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-accent-light to-accent-secondary ${
          centered ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`text-lead mt-5 ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"} ${
            dark ? "text-slate-400" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <section className="hero-offset mesh-bg relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {eyebrow && <span className="eyebrow eyebrow-light mb-5">{eyebrow}</span>}
        <h1 className="text-display-lg max-w-3xl text-white">{title}</h1>
        <p className="text-lead mt-5 max-w-2xl text-slate-300">{description}</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-sm" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-muted/60">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="font-medium text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-foreground">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
