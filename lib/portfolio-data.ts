export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  city: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  services: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "spice-garden-restaurant",
    title: "Spice Garden Restaurant — Local SEO Success",
    client: "Spice Garden Restaurant",
    industry: "Restaurant & Hospitality",
    city: "Pune",
    summary:
      "Helped a local restaurant dominate Google Maps and increase walk-in customers by 40%.",
    challenge:
      "Spice Garden had great food but zero online visibility. They weren't appearing on Google Maps or local search, losing customers to competitors with stronger digital presence.",
    solution:
      "We optimized their Google Business Profile, implemented local SEO targeting 'best restaurant in Pune' keywords, and managed their Instagram with food photography and daily specials.",
    results: [
      { metric: "Google Maps Ranking", value: "#1 in local pack" },
      { metric: "Walk-in Increase", value: "+40% in 3 months" },
      { metric: "Website Traffic", value: "+250%" },
      { metric: "Instagram Followers", value: "+1,200" },
    ],
    services: ["Local SEO", "Google Business Profile", "Social Media"],
  },
  {
    slug: "sharma-dental-clinic",
    title: "Sharma Dental Clinic — Website & Lead Generation",
    client: "Sharma Dental Clinic",
    industry: "Healthcare",
    city: "Mumbai",
    summary:
      "Built a professional website and digital presence generating 15–20 weekly enquiries.",
    challenge:
      "Dr. Sharma's clinic relied entirely on word-of-mouth. They had no website, no social media, and were missing out on patients searching online for dental services.",
    solution:
      "We designed a clean, trust-building website with online appointment booking, set up local SEO for dental keywords, and created educational social media content.",
    results: [
      { metric: "Weekly Enquiries", value: "15–20 via website" },
      { metric: "Google Rankings", value: "Page 1 for 8 keywords" },
      { metric: "Online Reviews", value: "45+ Google reviews" },
      { metric: "Social Engagement", value: "+320%" },
    ],
    services: ["Website Development", "SEO", "Social Media"],
  },
  {
    slug: "kumar-electronics",
    title: "Kumar Electronics — E-commerce Visibility",
    client: "Kumar Electronics",
    industry: "Retail & Electronics",
    city: "Delhi",
    summary:
      "Boosted online visibility for a retail electronics store competing with big brands.",
    challenge:
      "Kumar Electronics was a well-established local store but losing sales to online retailers. They needed digital presence to showcase products and drive foot traffic.",
    solution:
      "We created a product-focused website, optimized for local electronics searches, managed Google Business with product posts, and ran targeted social campaigns for festival sales.",
    results: [
      { metric: "Online Visibility", value: "+180%" },
      { metric: "Store Foot Traffic", value: "+35%" },
      { metric: "Social Media Reach", value: "50K+ monthly" },
      { metric: "Revenue Growth", value: "+28% YoY" },
    ],
    services: ["Website Development", "SEO", "Digital Marketing"],
  },
  {
    slug: "reddy-boutique",
    title: "Reddy Boutique — Fashion Brand on Social Media",
    client: "Reddy Boutique",
    industry: "Fashion & Retail",
    city: "Hyderabad",
    summary:
      "Transformed a boutique's social media into a lead-generating brand with strong local SEO.",
    challenge:
      "Reddy Boutique had beautiful products but inconsistent social media and no Google presence. Customers couldn't find them online or see their latest collections.",
    solution:
      "We built a visually stunning Instagram presence, created a simple catalog website, optimized Google Business, and implemented local SEO for fashion-related searches.",
    results: [
      { metric: "Instagram Followers", value: "0 to 3,500 in 4 months" },
      { metric: "Google Ranking", value: "Page 1 for 5 keywords" },
      { metric: "Online Orders", value: "+60%" },
      { metric: "Brand Awareness", value: "Top 3 local boutique" },
    ],
    services: ["Social Media", "Website Development", "SEO"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
