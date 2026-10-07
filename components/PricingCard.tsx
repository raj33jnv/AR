import Link from "next/link";
import { CONTACT, getEmailComposeUrl } from "@/lib/constants";
import { CheckIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

type PricingCardProps = {
  name: string;
  originalPrice?: string;
  price: string;
  period: string;
  discount?: string;
  description: string;
  features: readonly string[];
  highlighted?: boolean;
  custom?: boolean;
  cta: string;
};

const QUOTE_WHATSAPP_HREF = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
  "Hi AshvaGrow! I'd like a quotation for a custom plan for my business."
)}`;

const QUOTE_EMAIL_HREF = getEmailComposeUrl(
  "Custom plan quotation",
  "Hi AshvaGrow!\n\nI'd like a quotation for a custom plan.\n\nMy business: \nServices I need: \nCity: "
);

export default function PricingCard({
  name,
  originalPrice,
  price,
  period,
  discount,
  description,
  features,
  highlighted = false,
  custom = false,
  cta,
}: PricingCardProps) {
  return (
    <div
      className={`card-hover relative flex flex-col overflow-hidden rounded-2xl p-7 ${
        highlighted
          ? "mesh-bg text-white shadow-2xl shadow-primary/40 ring-2 ring-accent-light/50 lg:scale-[1.03]"
          : "gradient-border"
      }`}
    >
      {highlighted && (
        <span className="relative mb-4 inline-block w-fit rounded-full bg-gradient-to-r from-accent-light to-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-accent/30">
          Most Popular
        </span>
      )}

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <h3 className={`font-display text-xl font-bold ${highlighted ? "text-white" : "text-foreground"}`}>
            {name}
          </h3>
          {discount && (
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                highlighted
                  ? "bg-accent-light/20 text-accent-secondary ring-1 ring-accent-light/30"
                  : "bg-accent-pale text-accent"
              }`}
            >
              {discount}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {originalPrice && (
            <span className={`text-lg line-through ${highlighted ? "text-slate-500" : "text-muted/60"}`}>
              {originalPrice}
            </span>
          )}
          <span
            className={`font-display text-4xl font-extrabold tracking-tight ${
              highlighted ? "text-accent-secondary" : "text-foreground"
            }`}
          >
            {price}
          </span>
          {period && (
            <span className={`text-sm ${highlighted ? "text-slate-400" : "text-muted"}`}>{period}</span>
          )}
        </div>

        <p className={`mt-3 text-sm leading-relaxed ${highlighted ? "text-slate-300" : "text-muted"}`}>
          {description}
        </p>
        <p className={`mt-1.5 text-xs font-medium ${highlighted ? "text-accent-secondary/90" : "text-accent"}`}>
          {custom
            ? "Price depends on your requirement"
            : "Yearly plan · pay in instalments if you like"}
        </p>

        <ul className="mt-7 flex-1 space-y-3.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm">
              <span
                className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                  highlighted ? "bg-accent/30 text-accent-secondary" : "bg-accent-pale text-accent"
                }`}
              >
                <CheckIcon className="h-3 w-3" />
              </span>
              <span className={highlighted ? "text-slate-200" : "text-foreground/80"}>{feature}</span>
            </li>
          ))}
        </ul>

        {custom ? (
          <div className="mt-8 space-y-3">
            <a
              href={QUOTE_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp for a Quote
            </a>
            <a
              href={QUOTE_EMAIL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full"
            >
              <MailIcon className="h-4 w-4" />
              Email for a Quote
            </a>
          </div>
        ) : (
          <Link
            href="/contact"
            className={`mt-8 ${highlighted ? "btn-primary w-full" : "btn-outline w-full"}`}
          >
            {cta}
          </Link>
        )}
      </div>
    </div>
  );
}
