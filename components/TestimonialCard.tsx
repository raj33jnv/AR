import { StarIcon } from "@/components/icons";

type TestimonialCardProps = {
  quote: string;
  name: string;
  business: string;
  city: string;
};

export default function TestimonialCard({ quote, name, business, city }: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <figure className="card-hover gradient-border group relative flex h-full flex-col overflow-hidden p-8">
      <svg
        className="absolute right-8 top-8 h-12 w-12 text-accent/10"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>

      <div className="mb-5 flex gap-1 text-accent-secondary" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} className="h-4 w-4" />
        ))}
      </div>

      <blockquote className="flex-1 text-base leading-relaxed text-foreground/85">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
        <div className="font-display flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white ring-2 ring-accent-light/60 dark:bg-primary-light">
          {initials}
        </div>
        <div>
          <p className="font-display font-semibold text-foreground">{name}</p>
          <p className="text-body-sm text-muted">
            {business} · {city}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
