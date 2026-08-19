export const SITE = {
  name: "AR Business Solutions",
  tagline: "Grow Your Business Online",
  description:
    "AR Business Solutions helps local Indian businesses grow with SEO, website development, social media management, Google Business profiles, ITR filing, GST registration, and complete digital + CA compliance support.",
  url: "https://arbusinessolutions.in",
  locale: "en_IN",
} as const;

export const CONTACT = {
  phone: "+91 89051 96137",
  phoneHref: "tel:+918905196137",
  email: "hello@arbusinessolutions.in",
  emailHref: "mailto:hello@arbusinessolutions.in",
  location: "Ahmedabad, India",
  serviceArea: "Serving local businesses across India",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM IST",
  whatsapp: "918905196137",
  whatsappHref: "https://wa.me/918905196137",
} as const;

export const MARQUEE_ITEMS = [
  "SEO Optimization",
  "Website Development",
  "Google Business",
  "Social Media",
  "ITR Filing",
  "GST Registration",
  "CA Compliance",
  "Local SEO",
  "Digital Marketing",
  "Content Strategy",
  "Brand Growth",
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
      "Rank higher on Google with proven local and organic SEO strategies tailored for Indian businesses.",
    icon: "search",
    href: "/services/seo",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "Professional, mobile-friendly websites designed to convert visitors into customers.",
    icon: "globe",
    href: "/services/website-development",
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    shortDescription:
      "Build your brand presence on Instagram, Facebook, and LinkedIn with engaging content.",
    icon: "share",
    href: "/services/social-media",
  },
  {
    slug: "google-business",
    title: "Google Business Profile",
    shortDescription:
      "Get found on Google Maps and local search with optimized business profiles and reviews.",
    icon: "map",
    href: "/services/google-business",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Suite",
    shortDescription:
      "End-to-end digital solutions — from strategy to execution — for complete online growth.",
    icon: "chart",
    href: "/services/digital-marketing",
  },
  {
    slug: "itr-filing",
    title: "ITR Filing Services",
    shortDescription:
      "Accurate and timely income tax return filing for salaried professionals, freelancers, and business owners.",
    icon: "file-text",
    href: "/services/itr-filing",
  },
  {
    slug: "gst-registration",
    title: "GST Registration & Filing",
    shortDescription:
      "Hassle-free GST registration, return filing, and compliance support for new and growing businesses.",
    icon: "receipt",
    href: "/services/gst-registration",
  },
  {
    slug: "ca-compliance",
    title: "Business CA Compliance",
    shortDescription:
      "End-to-end CA support for business registrations, ROC filings, bookkeeping, and statutory compliance.",
    icon: "briefcase",
    href: "/services/ca-compliance",
  },
] as const;

export const STATS = [
  { value: "50+", label: "Businesses Served" },
  { value: "3x", label: "Avg. Traffic Growth" },
  { value: "95%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
] as const;

export const DIFFERENTIATORS = [
  {
    title: "Local Focus",
    description:
      "We understand the Indian market and help local businesses compete effectively online.",
  },
  {
    title: "End-to-End Digital",
    description:
      "From SEO to social media to websites — one partner for all your digital needs.",
  },
  {
    title: "Measurable Results",
    description:
      "Track rankings, traffic, and leads with transparent monthly reports.",
  },
  {
    title: "Affordable Packages",
    description:
      "Flexible pricing designed for small and growing businesses across India.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Discover",
    description: "We learn about your business, goals, and target audience.",
  },
  {
    step: 2,
    title: "Strategy",
    description: "We create a tailored digital plan with clear milestones.",
  },
  {
    step: 3,
    title: "Execute",
    description: "Our team implements SEO, content, and campaigns.",
  },
  {
    step: 4,
    title: "Grow",
    description: "We optimize continuously and scale what works.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "AR Business Solutions helped our restaurant rank #1 on Google Maps in Pune. Our walk-in customers increased by 40% in just 3 months.",
    name: "Rajesh Patel",
    business: "Spice Garden Restaurant",
    city: "Pune",
  },
  {
    quote:
      "They built our website and manage our social media. We now get 15–20 enquiries every week through our online presence.",
    name: "Priya Sharma",
    business: "Sharma Dental Clinic",
    city: "Mumbai",
  },
  {
    quote:
      "Professional, affordable, and results-driven. Our retail store's online visibility improved dramatically after working with AR.",
    name: "Amit Kumar",
    business: "Kumar Electronics",
    city: "Delhi",
  },
  {
    quote:
      "The team set up our Google Business profile and handled our SEO. We went from page 3 to page 1 for our main keywords.",
    name: "Sneha Reddy",
    business: "Reddy Boutique",
    city: "Hyderabad",
  },
] as const;

export const PRICING_TIERS = [
  {
    name: "Starter",
    originalPrice: "₹12,999",
    price: "₹9,999",
    period: "/year",
    discount: "23% OFF",
    description: "Perfect for small local businesses getting started online.",
    features: [
      "Google Business Profile setup & optimization",
      "Basic local SEO (5 keywords)",
      "1 social media platform management",
      "Quarterly performance reports",
      "Email support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    originalPrice: "₹26,999",
    price: "₹19,999",
    period: "/year",
    discount: "26% OFF",
    description: "For growing businesses ready to scale their digital presence.",
    features: [
      "Professional website (up to 5 pages)",
      "Advanced SEO (15 keywords)",
      "2 social media platforms",
      "Google Business Profile management",
      "Bi-weekly content creation",
      "Priority support",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    name: "Premium",
    originalPrice: "₹39,999",
    price: "₹29,999",
    period: "/year",
    discount: "25% OFF",
    description: "Complete digital presence with full-service marketing.",
    features: [
      "Custom website with CMS",
      "Full SEO suite (30+ keywords)",
      "All social media platforms",
      "Google Ads support",
      "Weekly content & campaigns",
      "Dedicated account manager",
      "Quarterly strategy calls",
    ],
    highlighted: false,
    cta: "Contact Us",
  },
] as const;

export const TEAM = [
  {
    name: "Founder & CEO",
    role: "Digital Strategy Lead",
    bio: "Passionate about helping local Indian businesses thrive in the digital age with practical, results-focused solutions.",
  },
  {
    name: "Digital Strategist",
    role: "SEO & Marketing Expert",
    bio: "Specializes in local SEO, Google Business optimization, and data-driven marketing campaigns for SMBs.",
  },
] as const;

export const VALUES = [
  {
    title: "Results-Driven",
    description: "Every strategy is built around measurable outcomes — rankings, traffic, and leads.",
  },
  {
    title: "Transparent",
    description: "Clear reporting, honest communication, and no hidden fees.",
  },
  {
    title: "Local Partnership",
    description: "We treat your business like our own and grow alongside you.",
  },
] as const;

export const SOCIAL_LINKS = [
  { platform: "Instagram", href: "#", label: "Instagram" },
  { platform: "Facebook", href: "#", label: "Facebook" },
  { platform: "LinkedIn", href: "#", label: "LinkedIn" },
] as const;
