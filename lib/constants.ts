export const SITE = {
  name: "AshvaGrow",
  tagline: "Grow Online. Stay Compliant.",
  description:
    "AshvaGrow helps Indian businesses get more customers from Google, Instagram, and WhatsApp — and takes care of ITR, GST, and CA work too. Website, SEO, Google Maps, social media, and tax filing: everything under one roof.",
  url: "https://ashvagrow.com",
  locale: "en_IN",
} as const;

export const CONTACT = {
  phone: "+91 89051 96137",
  phoneHref: "tel:+918905196137",
  email: "ashvagrow@gmail.com",
  emailHref: "mailto:ashvagrow@gmail.com",
  location: "Ahmedabad, Gujarat, India",
  serviceArea: "Clients across India",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM IST",
  whatsapp: "918905196137",
  whatsappHref: "https://wa.me/918905196137",
} as const;

/**
 * Gmail compose link (opens in a new tab). More reliable than `mailto:` —
 * mailto silently does nothing for visitors without a desktop mail app,
 * while most of our visitors are logged into Gmail in the browser.
 */
export function getEmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: CONTACT.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const MARQUEE_ITEMS = [
  "Google Ranking (SEO)",
  "Website Development",
  "Google Maps Listing",
  "Instagram & Facebook",
  "ITR Filing",
  "GST Registration",
  "GST Returns",
  "CA Services",
  "Online Ads",
  "Business Branding",
  "WhatsApp Marketing",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    slug: "seo",
    title: "SEO Services",
    shortDescription:
      "When customers search on Google for what you sell, your business should come up first. We make that happen.",
    icon: "search",
    href: "/services/seo",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "A clean, fast website that opens perfectly on every phone — and brings you enquiries, not just visits.",
    icon: "globe",
    href: "/services/website-development",
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    shortDescription:
      "We post for you on Instagram and Facebook — regular, good-looking posts that keep your brand active and known.",
    icon: "share",
    href: "/services/social-media",
  },
  {
    slug: "google-business",
    title: "Google Business Profile",
    shortDescription:
      "Show up on Google Maps with photos, timings, and reviews — so nearby customers find you and call you.",
    icon: "map",
    href: "/services/google-business",
  },
  {
    slug: "digital-marketing",
    title: "Complete Digital Marketing",
    shortDescription:
      "SEO, website, social media, and ads — everything together, handled by one team under one monthly plan.",
    icon: "chart",
    href: "/services/digital-marketing",
  },
  {
    slug: "itr-filing",
    title: "ITR Filing Services",
    shortDescription:
      "We file your income tax return correctly and on time — for salaried people, freelancers, and business owners.",
    icon: "file-text",
    href: "/services/itr-filing",
  },
  {
    slug: "gst-registration",
    title: "GST Registration & Filing",
    shortDescription:
      "New GST number, monthly returns, and due-date reminders — no late fees, no tension.",
    icon: "receipt",
    href: "/services/gst-registration",
  },
  {
    slug: "ca-compliance",
    title: "Business CA Services",
    shortDescription:
      "Company registration, bookkeeping, TDS, and yearly filings — a CA team that explains everything in simple words.",
    icon: "briefcase",
    href: "/services/ca-compliance",
  },
] as const;

export const STATS = [
  { value: "50+", label: "Businesses Served" },
  { value: "3x", label: "Growth in Enquiries" },
  { value: "95%", label: "Clients Stay With Us" },
  { value: "8+", label: "Services Under One Roof" },
] as const;

export const DIFFERENTIATORS = [
  {
    icon: "target",
    title: "We Know Local Business",
    description:
      "We understand how Indian customers search and buy — whether you run a shop, clinic, restaurant, or startup.",
  },
  {
    icon: "layers",
    title: "Marketing + CA Work, One Team",
    description:
      "Website, Google, social media, GST, ITR — stop running to five different people. One call does it all.",
  },
  {
    icon: "trending",
    title: "Results You Can See",
    description:
      "A simple report every month: your Google ranking, calls, and enquiries. No confusing charts.",
  },
  {
    icon: "wallet",
    title: "Honest, Budget-Friendly Pricing",
    description:
      "Packages made for small business budgets. Clear prices, proper bills, no hidden charges — ever.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Talk to Us",
    description: "A free call or WhatsApp chat — we understand your business and what you want.",
  },
  {
    step: 2,
    title: "Get a Plan",
    description: "We give you a simple plan: what we'll do, by when, and at what price.",
  },
  {
    step: 3,
    title: "We Do the Work",
    description: "Website, Google, social media, filings — our team handles everything.",
  },
  {
    step: 4,
    title: "You Grow",
    description: "You see progress every month, and we keep improving what works.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "I run a small garage, and there are much bigger names in my area. Still, AshvaGrow made my shop #1 on Google Maps for 'garage near me for bike' — I get 5 to 10 customers from Google every single day.",
    name: "Dhyana Auto & Service Centre",
    business: "Two-Wheeler Garage",
    city: "Ahmedabad",
  },
  {
    quote:
      "Our outlet now ranks first for so many food searches in our area. With a 4.9★ profile and 130+ reviews, a big part of our daily orders comes straight from Google.",
    name: "Frankie Express",
    business: "Fast Food Restaurant",
    city: "Ahmedabad",
  },
  {
    quote:
      "Parents search on Google for toys and kids' cycles and reach our shop directly. AshvaGrow handles our page completely — photos, updates, reviews — we have a 5.0★ rating and the walk-ins keep coming.",
    name: "Hello Kids Toys & Cycle",
    business: "Toys & Cycles Shop",
    city: "Chandkheda, Ahmedabad",
  },
] as const;

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  originalPrice?: string;
  discount?: string;
  description: string;
  features: readonly string[];
  highlighted: boolean;
  /** Custom-quote plan: shows WhatsApp & email buttons instead of a fixed price. */
  custom?: boolean;
  cta: string;
};

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    name: "Starter",
    originalPrice: "₹14,999",
    price: "₹11,999",
    period: "/year",
    discount: "20% OFF",
    description: "For small shops and new businesses taking their first step online.",
    features: [
      "Google Maps listing setup & optimization",
      "Google Business page managed for you",
      "Basic Google ranking work (5 keywords)",
      "Progress report every 3 months",
      "Email & WhatsApp support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    originalPrice: "₹29,999",
    price: "₹24,999",
    period: "/year",
    discount: "17% OFF",
    description: "For businesses that want more enquiries and a stronger online name.",
    features: [
      "Professional website (up to 5 pages)",
      "Advanced Google ranking work (15 keywords)",
      "Google Business page managed for you",
      "360° view of your business location on Google",
      "2 social media pages managed",
      "New posts & content every 2 weeks",
      "Priority support",
    ],
    highlighted: true,
    cta: "Choose Growth",
  },
  {
    name: "Custom Plan",
    price: "Custom",
    period: "",
    description: "Have your own requirement? Tell us what you need — we'll build a plan around it.",
    features: [
      "Pick any services — marketing, website, CA work",
      "Plan and price based on your exact requirement",
      "Full option: SEO, ads, social media & filings together",
      "A dedicated manager for your account",
      "Quotation within 24 hours — no obligation",
    ],
    highlighted: false,
    custom: true,
    cta: "Get a Quote",
  },
] as const;

export const TEAM = [
  {
    name: "Founder & CEO",
    role: "Digital Growth Lead",
    bio: "Helps Indian businesses get more customers online with simple, practical marketing — no jargon, just results.",
  },
  {
    name: "Compliance Lead",
    role: "Tax & CA Services Expert",
    bio: "Takes care of GST, ITR, and company filings so our clients never miss a due date or pay a late fee.",
  },
] as const;

export const VALUES = [
  {
    icon: "trending",
    title: "Results First",
    description: "We measure success in customers, calls, and enquiries — not just likes and followers.",
  },
  {
    icon: "shield",
    title: "Honest & Transparent",
    description: "Clear prices, proper bills, simple reports, and straight advice. No hidden charges.",
  },
  {
    icon: "handshake",
    title: "Long-Term Partnership",
    description: "Most of our clients stay with us year after year — we grow when you grow.",
  },
] as const;

export const SOCIAL_LINKS = [
  { platform: "Instagram", href: "#", label: "Follow AshvaGrow on Instagram" },
  { platform: "Facebook", href: "#", label: "Follow AshvaGrow on Facebook" },
  { platform: "LinkedIn", href: "#", label: "Connect with AshvaGrow on LinkedIn" },
] as const;
