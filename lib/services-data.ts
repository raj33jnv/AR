export type ServiceDetail = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  benefits: { title: string; description: string }[];
  includes: string[];
  process: { step: number; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  seo: {
    slug: "seo",
    title: "SEO Services",
    headline: "Rank Higher on Google & Drive Organic Traffic",
    description:
      "Our SEO services help local Indian businesses appear at the top of Google search results. From keyword research to on-page optimization and link building, we deliver sustainable organic growth.",
    benefits: [
      {
        title: "Local SEO Expertise",
        description:
          "Dominate local search results and Google Maps for your city and neighborhood.",
      },
      {
        title: "Keyword Rankings",
        description:
          "Target high-intent keywords your customers are searching for right now.",
      },
      {
        title: "Technical SEO",
        description:
          "Fix site speed, mobile usability, and crawl issues that hurt rankings.",
      },
      {
        title: "Content Strategy",
        description:
          "SEO-optimized blog posts and landing pages that attract and convert.",
      },
    ],
    includes: [
      "Comprehensive SEO audit",
      "Keyword research & mapping",
      "On-page optimization",
      "Local SEO & Google Maps optimization",
      "Monthly ranking & traffic reports",
      "Competitor analysis",
      "Content recommendations",
    ],
    process: [
      { step: 1, title: "Audit", description: "Analyze your current SEO performance and competitors." },
      { step: 2, title: "Strategy", description: "Build a keyword and content plan for your market." },
      { step: 3, title: "Optimize", description: "Implement on-page, technical, and local SEO fixes." },
      { step: 4, title: "Monitor", description: "Track rankings and refine strategy monthly." },
    ],
    faqs: [
      {
        question: "How long until I see SEO results?",
        answer:
          "Most clients see noticeable improvements in 2–3 months. Competitive keywords may take 4–6 months for top rankings.",
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No ethical SEO agency guarantees #1 rankings. We focus on sustainable growth and transparent reporting.",
      },
      {
        question: "Is SEO suitable for small local businesses?",
        answer:
          "Absolutely. Local SEO is one of the most cost-effective ways for small businesses to get found online.",
      },
    ],
  },
  "website-development": {
    slug: "website-development",
    title: "Website Development",
    headline: "Professional Websites That Convert Visitors into Customers",
    description:
      "We design and build fast, mobile-friendly websites tailored for Indian businesses. From simple landing pages to full business sites with CMS — we handle design, development, and maintenance.",
    benefits: [
      {
        title: "Mobile-First Design",
        description: "Over 80% of Indian users browse on mobile — your site will look perfect on every device.",
      },
      {
        title: "Fast & SEO-Ready",
        description: "Built with performance and search engine visibility in mind from day one.",
      },
      {
        title: "Easy to Update",
        description: "Manage your content without technical knowledge using intuitive CMS options.",
      },
      {
        title: "Ongoing Support",
        description: "We handle updates, backups, and security so you can focus on your business.",
      },
    ],
    includes: [
      "Custom responsive design",
      "Up to 10 pages",
      "Contact forms & lead capture",
      "Google Analytics setup",
      "SSL certificate & hosting guidance",
      "Basic SEO setup",
      "30-day post-launch support",
    ],
    process: [
      { step: 1, title: "Discovery", description: "Understand your brand, goals, and target audience." },
      { step: 2, title: "Design", description: "Create wireframes and visual mockups for approval." },
      { step: 3, title: "Develop", description: "Build, test, and optimize your website." },
      { step: 4, title: "Launch", description: "Go live with training and ongoing support." },
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer: "A standard business website takes 2–4 weeks. Complex projects may take 6–8 weeks.",
      },
      {
        question: "Can I update the website myself?",
        answer: "Yes. We provide CMS access and a quick training session so you can update content easily.",
      },
      {
        question: "Do you provide hosting?",
        answer: "We guide you to reliable, affordable hosting options and handle the setup for you.",
      },
    ],
  },
  "social-media": {
    slug: "social-media",
    title: "Social Media Management",
    headline: "Build Your Brand & Engage Customers on Social Media",
    description:
      "We manage your social media presence on Instagram, Facebook, and LinkedIn — creating content, posting consistently, and engaging with your audience to build brand loyalty and drive leads.",
    benefits: [
      {
        title: "Consistent Posting",
        description: "Regular, on-brand content that keeps your audience engaged and informed.",
      },
      {
        title: "Brand Building",
        description: "Develop a cohesive visual identity and voice across all platforms.",
      },
      {
        title: "Audience Growth",
        description: "Strategies to grow followers and reach more potential customers.",
      },
      {
        title: "Lead Generation",
        description: "Social content designed to drive enquiries and website visits.",
      },
    ],
    includes: [
      "Platform setup & optimization",
      "Content calendar (monthly)",
      "12–20 posts per month",
      "Graphic design for posts",
      "Community engagement",
      "Hashtag & trend research",
      "Monthly analytics report",
    ],
    process: [
      { step: 1, title: "Brand Audit", description: "Review your current social presence and competitors." },
      { step: 2, title: "Strategy", description: "Define content pillars, posting schedule, and goals." },
      { step: 3, title: "Create", description: "Design and write engaging posts and stories." },
      { step: 4, title: "Engage", description: "Monitor, respond, and optimize based on performance." },
    ],
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer: "Instagram, Facebook, and LinkedIn. We recommend platforms based on your target audience.",
      },
      {
        question: "Do you create the content?",
        answer: "Yes. We handle copywriting, graphic design, and scheduling. You approve before posting.",
      },
      {
        question: "Can you run paid social ads?",
        answer: "Yes, paid social is available in our Premium package or as an add-on service.",
      },
    ],
  },
  "google-business": {
    slug: "google-business",
    title: "Google Business Profile",
    headline: "Get Found on Google Maps & Local Search",
    description:
      "We set up, optimize, and manage your Google Business Profile so local customers find you when searching on Google Maps and local search results.",
    benefits: [
      {
        title: "Local Visibility",
        description: "Appear in the local pack when customers search for your services nearby.",
      },
      {
        title: "Review Management",
        description: "Strategies to earn more positive reviews and respond professionally.",
      },
      {
        title: "Accurate Information",
        description: "Ensure your hours, location, and contact details are always up to date.",
      },
      {
        title: "Posts & Updates",
        description: "Regular Google posts to promote offers, events, and news.",
      },
    ],
    includes: [
      "Profile creation or claim",
      "Complete profile optimization",
      "Category & keyword optimization",
      "Photo & video uploads",
      "Review response templates",
      "Google Posts (4/month)",
      "Monthly insights report",
    ],
    process: [
      { step: 1, title: "Setup", description: "Create or claim your Google Business Profile." },
      { step: 2, title: "Optimize", description: "Fill every field, add photos, and set categories." },
      { step: 3, title: "Promote", description: "Post updates and encourage customer reviews." },
      { step: 4, title: "Maintain", description: "Keep information current and monitor performance." },
    ],
    faqs: [
      {
        question: "Why is Google Business Profile important?",
        answer:
          "46% of all Google searches have local intent. A optimized profile puts you in front of nearby customers.",
      },
      {
        question: "Can you remove bad reviews?",
        answer:
          "We cannot remove legitimate reviews, but we help you earn more positive ones and respond professionally.",
      },
      {
        question: "How quickly will I appear on Maps?",
        answer: "Once verified, your profile can appear within days. Rankings improve with optimization over time.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital Marketing Suite",
    headline: "Complete Digital Solutions for Business Growth",
    description:
      "Our full digital marketing suite combines SEO, website development, social media, Google Business, and paid advertising into one cohesive strategy — solving all your online business challenges.",
    benefits: [
      {
        title: "One Partner",
        description: "No need to juggle multiple agencies — we handle everything digital.",
      },
      {
        title: "Integrated Strategy",
        description: "All channels work together for maximum impact and ROI.",
      },
      {
        title: "Scalable Plans",
        description: "Start small and scale up as your business grows.",
      },
      {
        title: "Dedicated Support",
        description: "A single point of contact who knows your business inside out.",
      },
    ],
    includes: [
      "Full SEO & local search optimization",
      "Website design & maintenance",
      "Social media management (all platforms)",
      "Google Business Profile management",
      "Google Ads campaign setup",
      "Email marketing setup",
      "Monthly strategy & review calls",
      "Comprehensive analytics dashboard",
    ],
    process: [
      { step: 1, title: "Assessment", description: "Full digital audit of your current online presence." },
      { step: 2, title: "Roadmap", description: "12-month digital growth plan with priorities." },
      { step: 3, title: "Execute", description: "Launch all channels with coordinated campaigns." },
      { step: 4, title: "Scale", description: "Double down on what works and expand reach." },
    ],
    faqs: [
      {
        question: "Is this suitable for new businesses?",
        answer:
          "Yes. We tailor the suite to your stage — whether you're launching or scaling an established business.",
      },
      {
        question: "What's the minimum commitment?",
        answer: "We recommend a 3-month minimum to see meaningful results across channels.",
      },
      {
        question: "Can I pick individual services instead?",
        answer: "Absolutely. Each service is available standalone. The suite is for businesses wanting everything.",
      },
    ],
  },
  "itr-filing": {
    slug: "itr-filing",
    title: "ITR Filing Services",
    headline: "Stress-Free Income Tax Return Filing with Expert Guidance",
    description:
      "We help salaried professionals, freelancers, and business owners file accurate ITR on time. From document review to deduction checks and final filing, our team ensures smooth, compliant submissions.",
    benefits: [
      {
        title: "Accurate Filing",
        description: "Minimize errors and notices with expert review before submission.",
      },
      {
        title: "Maximum Eligible Deductions",
        description: "Claim deductions and exemptions you are legally entitled to.",
      },
      {
        title: "On-Time Compliance",
        description: "Never miss deadlines with timely reminders and filing support.",
      },
      {
        title: "Post-Filing Assistance",
        description: "Support for verification, intimation checks, and basic notice handling.",
      },
    ],
    includes: [
      "ITR type selection (ITR-1/2/3/4 guidance)",
      "Income and deduction review",
      "Tax computation and optimization",
      "Return preparation and filing",
      "E-verification assistance",
      "Advance tax/self-assessment tax guidance",
      "Basic notice response support",
    ],
    process: [
      { step: 1, title: "Collect", description: "Gather PAN, AIS, Form 16/26AS, and income records." },
      { step: 2, title: "Review", description: "Verify income heads, deductions, and tax liability." },
      { step: 3, title: "File", description: "Prepare and submit your ITR accurately before deadline." },
      { step: 4, title: "Confirm", description: "Complete e-verification and share filing acknowledgment." },
    ],
    faqs: [
      {
        question: "Who should file an ITR?",
        answer:
          "Salaried individuals, freelancers, business owners, and anyone with taxable income or specific compliance requirements should file ITR.",
      },
      {
        question: "Can you help if I missed last year's filing?",
        answer:
          "Yes, we assist with belated or updated returns based on the latest applicable income tax rules.",
      },
      {
        question: "Do you support freelancers and consultants?",
        answer:
          "Absolutely. We handle ITR filing for freelancers, consultants, and professionals with business or professional income.",
      },
    ],
  },
  "gst-registration": {
    slug: "gst-registration",
    title: "GST Registration & Filing",
    headline: "Complete GST Setup and Return Filing for Your Business",
    description:
      "From new GST registration to monthly or quarterly return filing, we handle the full compliance workflow so you can run your business confidently without tax-related confusion.",
    benefits: [
      {
        title: "Quick Registration",
        description: "Get GSTIN with proper documentation and application support.",
      },
      {
        title: "Error-Free Returns",
        description: "Accurate GSTR filing reduces penalties and mismatch issues.",
      },
      {
        title: "Compliance Tracking",
        description: "Never miss due dates with planned filing schedules and reminders.",
      },
      {
        title: "Practical Support",
        description: "Get clear advice on invoicing, input credit, and GST basics.",
      },
    ],
    includes: [
      "GST registration application support",
      "Document checklist and validation",
      "GSTR-1 and GSTR-3B filing",
      "Quarterly/annual GST compliance support",
      "Basic reconciliation guidance",
      "Late filing and penalty minimization guidance",
      "GST profile amendment support",
    ],
    process: [
      { step: 1, title: "Assess", description: "Check GST applicability and business category." },
      { step: 2, title: "Register", description: "Prepare documents and submit GST application." },
      { step: 3, title: "File", description: "Prepare and submit periodic GST returns on schedule." },
      { step: 4, title: "Maintain", description: "Track compliance, amendments, and annual requirements." },
    ],
    faqs: [
      {
        question: "When is GST registration mandatory?",
        answer:
          "GST registration is mandatory when turnover crosses threshold limits or for specific business types like interstate supply and e-commerce sellers.",
      },
      {
        question: "Do you only do registration or monthly filing too?",
        answer:
          "We provide both. You can start with GST registration and continue with monthly or quarterly return filing support.",
      },
      {
        question: "Can you handle pending GST filings?",
        answer:
          "Yes, we can help clear pending returns and guide you on applicable late fees and compliance recovery steps.",
      },
    ],
  },
  "ca-compliance": {
    slug: "ca-compliance",
    title: "Business CA Compliance",
    headline: "Reliable CA Support for End-to-End Business Compliance",
    description:
      "We provide practical CA-backed support for business registrations, statutory filings, bookkeeping coordination, and routine compliance tasks so your business remains legally and financially organized.",
    benefits: [
      {
        title: "Single Compliance Partner",
        description: "Get one team for recurring CA and statutory business tasks.",
      },
      {
        title: "Reduced Risk",
        description: "Stay compliant with due-date tracking and documentation discipline.",
      },
      {
        title: "Business Clarity",
        description: "Understand your compliance obligations in simple language.",
      },
      {
        title: "Scalable Support",
        description: "Services adapt as your business grows from startup to expansion.",
      },
    ],
    includes: [
      "Business registration guidance (proprietorship/firm/company basics)",
      "ROC and annual filing support (as applicable)",
      "Basic bookkeeping and compliance coordination",
      "TDS/TCS compliance guidance",
      "Year-end compliance planning",
      "Documentation and statutory checklist management",
      "Liaison support for routine compliance matters",
    ],
    process: [
      { step: 1, title: "Evaluate", description: "Review business structure and compliance obligations." },
      { step: 2, title: "Plan", description: "Create a filing calendar and documentation workflow." },
      { step: 3, title: "Execute", description: "Complete periodic filings and statutory tasks on time." },
      { step: 4, title: "Review", description: "Monitor compliance status and improve financial discipline." },
    ],
    faqs: [
      {
        question: "Is this only for companies?",
        answer:
          "No. We support proprietors, partnerships, LLPs, and private limited companies based on applicable compliance requirements.",
      },
      {
        question: "Can you help with ongoing monthly compliance?",
        answer:
          "Yes, we offer recurring support plans for regular filings, tracking, and documentation follow-ups.",
      },
      {
        question: "Do you assist with startup registrations too?",
        answer:
          "Yes, we guide new businesses on registration choices and initial compliance setup.",
      },
    ],
  },
};
