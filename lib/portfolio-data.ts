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
    slug: "dhyana-auto-service-centre",
    title: "Dhyana Auto & Service Centre — #1 Bike Garage on Google Maps",
    client: "Dhyana Auto & Service Centre",
    industry: "Two-Wheeler Repair",
    city: "Ahmedabad",
    summary:
      "A small one-shop garage that now ranks #1 for 'garage near me for bike' — ahead of much bigger names in the same area — and gets 5–10 customers from Google every day.",
    challenge:
      "Dhyana Auto is a small garage, and the same area has big, well-known service centres that dominated Google. Riders searching for a bike garage nearby never saw the shop — business depended entirely on people passing by.",
    solution:
      "We set up and fully optimized their Google Business Profile: the right categories and service keywords, photos of the shop and the work, correct timings (open 24 hours), regular updates, and a simple system to collect genuine reviews from happy customers — with every review answered.",
    results: [
      { metric: "Google Maps ranking", value: "#1 for 'garage near me for bike'" },
      { metric: "Customers from Google", value: "5–10 every day" },
      { metric: "Rating", value: "5.0★ with 18 reviews" },
      { metric: "Competition", value: "Ranks above much bigger garages" },
    ],
    services: ["Google Business Profile", "Local SEO"],
  },
  {
    slug: "frankie-express",
    title: "Frankie Express — Ghatlodiya's First Choice on Google",
    client: "Frankie Express",
    industry: "Fast Food Restaurant",
    city: "Ghatlodiya, Ahmedabad",
    summary:
      "A fast-food outlet in Ghatlodiya that ranks first for many food searches across its area, with a 4.9★ profile that brings customers every day.",
    challenge:
      "Frankie Express serves great food, but in a crowded food market being one more shop on the road isn't enough. Nearby customers searching for frankies and fast food on Google simply weren't finding them.",
    solution:
      "Complete Google Business Profile management: mouth-watering photos, menu and price range on the profile, keywords for the dishes people actually search, regular offer posts, and steady review collection — with a reply to every customer.",
    results: [
      { metric: "Rating", value: "4.9★ with 130+ reviews" },
      { metric: "Area keywords", value: "#1 rank for many food searches" },
      { metric: "Orders & walk-ins", value: "Daily customers from Google" },
      { metric: "Profile", value: "Full menu, photos & online ordering" },
    ],
    services: ["Google Business Profile", "Local SEO"],
  },
  {
    slug: "hello-kids-toy-shop",
    title: "Hello Kids Toys & Cycle — The Shop Parents Find First in Chandkheda",
    client: "Hello Kids Toys & Cycle",
    industry: "Toys & Cycles Store",
    city: "Chandkheda, Ahmedabad",
    summary:
      "A neighbourhood toys and kids' cycle shop in Chandkheda that parents now discover on Google — a perfect 5.0★ profile and steady walk-ins, without spending on ads.",
    challenge:
      "Hello Kids competes with malls and online stores. Parents in Chandkheda were searching Google for toy shops and kids' cycles, but the store barely appeared and had nothing online to show its collection.",
    solution:
      "We built and manage their Google Business Profile: photos of the shop and collection, the right categories for both toys and cycles, correct timings and phone number one tap away, updates for new arrivals and festive seasons, and genuine customer reviews.",
    results: [
      { metric: "Rating", value: "5.0★ — every review five stars" },
      { metric: "Local visibility", value: "Found for toy & cycle searches in Chandkheda" },
      { metric: "Walk-ins", value: "Parents discovering the shop daily" },
      { metric: "Profile", value: "Complete — photos, timings & one-tap call" },
    ],
    services: ["Google Business Profile", "Local SEO"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
