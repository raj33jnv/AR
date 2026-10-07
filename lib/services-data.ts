export type ServiceDetail = {
  slug: string;
  title: string;
  /** <title> tag base — "| AshvaGrow" is appended by the layout template. */
  metaTitle: string;
  metaDescription: string;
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
    metaTitle: "SEO Services in Ahmedabad — Rank Higher on Google",
    metaDescription:
      "Our client's bike garage ranks #1 for 'garage near me for bike' in his area. Honest SEO that brings customers from Google — clear monthly reports, fair prices.",
    headline: "Come Up First When Customers Search on Google",
    description:
      "Type 'best salon near me' or 'wholesale cloth market Ahmedabad' into Google. The shops at the top get the calls; everyone else waits. SEO is the slow, steady work that puts your business up there without paying for every click. One of our clients, a small bike garage, now sits at #1 for 'garage near me for bike' in his area — above garages three times his size. That took a few months of proper work, not tricks. We do the same for you and show the progress in a simple report every month.",
    benefits: [
      {
        title: "Be Visible in Your City",
        description:
          "When people in your area search for what you sell, your name should be the first one they see. That is the whole job, and we measure ourselves on it.",
      },
      {
        title: "The Words Customers Actually Type",
        description:
          "Nobody searches for 'premium culinary experiences'. They search 'thali near me'. We find the real phrases and build your pages around them.",
      },
      {
        title: "A Site Google Can Trust",
        description:
          "Slow loading, broken pages, and messy mobile layouts quietly pull rankings down. We fix all of it.",
      },
      {
        title: "Customers Without a Daily Ad Budget",
        description:
          "Ads stop the moment you stop paying. A page that ranks keeps bringing enquiries month after month, free.",
      },
    ],
    includes: [
      "Full check-up of where your business stands on Google today",
      "Keyword research for your services and your city",
      "Page-by-page improvements — titles, content, speed",
      "Google Maps and local search optimization",
      "A plain-language report every month: rankings, visits, calls",
      "A look at what your top competitors are doing",
      "Content ideas that actually bring customers",
    ],
    process: [
      { step: 1, title: "Check", description: "We see exactly where you stand on Google today — the good and the gaps." },
      { step: 2, title: "Plan", description: "We pick the keywords and pages worth fighting for in your market." },
      { step: 3, title: "Improve", description: "Fixes and new content go live on your website and Google listing." },
      { step: 4, title: "Report", description: "Each month you see what moved, in words, not jargon." },
    ],
    faqs: [
      {
        question: "How long before I see results?",
        answer:
          "Expect visible movement in 2–3 months and strong positions in 4–6 for competitive keywords. SEO is like a shop's reputation — slow to build, but it keeps paying you back for years. Anyone promising page 1 in a week is selling you something else.",
      },
      {
        question: "Do you guarantee the #1 position?",
        answer:
          "No, and please be careful with anyone who does — Google decides rankings, not agencies. What we promise is honest work, steady improvement, and a report you can actually read. Our clients' results speak for the method.",
      },
      {
        question: "My business is small. Is SEO really worth it for me?",
        answer:
          "Small businesses often gain the most. You don't need to beat all of India — just the ten shops near you. Ranking for searches in your own area costs far less than running ads every day, and the customers it brings are already nearby and ready to buy.",
      },
    ],
  },
  "website-development": {
    slug: "website-development",
    title: "Website Development",
    metaTitle: "Website Design & Development in Ahmedabad",
    metaDescription:
      "Fast, mobile-first business websites with call and WhatsApp buttons built in. Designed, built, and maintained by AshvaGrow — typically live in 2–4 weeks.",
    headline: "A Website That Brings You Customers, Not Just Compliments",
    description:
      "Before customers call you, they check you out online. A good website answers their three questions in ten seconds: what do you do, can I trust you, how do I contact you. We build clean, fast sites that open properly on every phone, load before the customer loses patience, and put a call button and a WhatsApp button right where thumbs expect them. You get the design approved before we build, training after we launch, and maintenance so you never have to think about it.",
    benefits: [
      {
        title: "Built for Phones First",
        description:
          "Most of your visitors will arrive on a mobile phone, many on ordinary data connections. Your site will look sharp and load fast for exactly those people.",
      },
      {
        title: "Ready to Rank",
        description:
          "Clean code, proper page titles, quick loading — the technical base Google looks for is built in from day one, not patched on later.",
      },
      {
        title: "You Stay in Control",
        description:
          "Change a price, swap a photo, add an offer — yourself, from your phone if you like. We teach you how in one short session.",
      },
      {
        title: "We Keep It Running",
        description: "Updates, backups, security — our problem, not yours.",
      },
    ],
    includes: [
      "A design made for your business, approved by you before we build",
      "Up to 10 pages",
      "Call, WhatsApp, and enquiry form buttons",
      "Google Analytics, so you can see your visitors",
      "SSL (the padlock sign) and hosting setup in your name",
      "Basic SEO setup included",
      "30 days of free support after launch",
    ],
    process: [
      { step: 1, title: "Understand", description: "A conversation about your business, your customers, and what the site must do." },
      { step: 2, title: "Design", description: "You see and approve the look before a single line is built." },
      { step: 3, title: "Build", description: "We develop it and test on real phones, not just a designer's laptop." },
      { step: 4, title: "Launch", description: "The site goes live, you get trained, and we stay reachable." },
    ],
    faqs: [
      {
        question: "How many days does a website take?",
        answer:
          "A standard business site is usually live in 2–4 weeks. If you need special features — online ordering, booking systems, a big catalogue — plan for 6–8 weeks. You'll get a clear timeline in writing before we start.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes, and we insist you learn — it's your site. Changing text, photos, and prices is about as hard as posting on Instagram. One short training call covers it, and we're on WhatsApp if you ever get stuck.",
      },
      {
        question: "What about the domain and hosting?",
        answer:
          "We help you buy your domain (like yourshop.com) and set up reliable, affordable hosting — registered in your name, paid from your account. The site belongs to you completely, not to us. Plenty of agencies keep these in their own name; we think that's wrong.",
      },
    ],
  },
  "social-media": {
    slug: "social-media",
    title: "Social Media Management",
    metaTitle: "Social Media Management for Indian Businesses",
    metaDescription:
      "We design, write, and post for your Instagram and Facebook — 12 to 20 posts a month, festival creatives, replies handled. You approve everything on WhatsApp.",
    headline: "Stay Active on Instagram & Facebook — Without Lifting a Finger",
    description:
      "Customers judge a business by its Instagram the way they once judged it by its shopfront. Dead page, dead shop — that's the assumption. The trouble is, you have a business to run; designing posts at midnight isn't the plan. So send us photos from your shop on WhatsApp and we'll do the rest: design the creatives, write the captions, post on schedule, and reply to the comments. You approve everything first. Your pages stay alive, and you stay free.",
    benefits: [
      {
        title: "Posting That Never Stops",
        description:
          "New stock, festival wishes, offers, behind-the-scenes — something good goes up every week, without fail.",
      },
      {
        title: "A Look People Remember",
        description:
          "Consistent colours, clean design, your logo where it belongs. Within a month, your page starts looking like a brand, not a bulletin board.",
      },
      {
        title: "Reach in Your Own Area",
        description:
          "Followers from your city who can actually walk in — not random accounts that inflate a number.",
      },
      {
        title: "Posts That Ask for Business",
        description:
          "Every creative has a job: make someone save it, share it, or message you. Likes are nice; enquiries pay rent.",
      },
    ],
    includes: [
      "Page setup and a professional profile makeover",
      "A monthly content plan, approved by you first",
      "12–20 designed posts every month",
      "Festival and offer creatives (Diwali, Holi, year-end — all covered)",
      "Replies to comments and messages",
      "Hashtags and trends that fit your business",
      "A simple monthly report: reach, followers, enquiries",
    ],
    process: [
      { step: 1, title: "Review", description: "We study your pages and your competitors' pages — what's working, what's missing." },
      { step: 2, title: "Plan", description: "A month's content plan lands on your WhatsApp for approval." },
      { step: 3, title: "Post", description: "We design, write, and publish on schedule." },
      { step: 4, title: "Improve", description: "Whatever got the best response, we do more of it." },
    ],
    faqs: [
      {
        question: "Which platforms do you handle?",
        answer:
          "Instagram, Facebook, and LinkedIn. We'll tell you honestly which ones matter for YOUR business — a boutique lives on Instagram, a machine-parts supplier probably needs LinkedIn, and almost nobody needs all five platforms at once.",
      },
      {
        question: "Who makes the posts? I'm not good at photos.",
        answer:
          "Our team designs every post and writes every caption. Phone photos from your shop are enough — send them on WhatsApp and we turn them into professional creatives. Nothing goes live without your approval.",
      },
      {
        question: "Can you also run paid ads?",
        answer:
          "Yes. Instagram and Facebook ads work well for offers, festival sales, and new launches. They're available as an add-on or inside a custom plan — and we'll tell you plainly if we think your budget is better spent elsewhere first.",
      },
    ],
  },
  "google-business": {
    slug: "google-business",
    title: "Google Business Profile",
    metaTitle: "Google Business Profile Management in Ahmedabad",
    metaDescription:
      "Setup and monthly management of your Google Business Profile — photos, posts, reviews. Our clients hold 4.9–5.0★ ratings and top spots on Google Maps.",
    headline: "Be on Google Maps — Where Nearby Customers Are Searching",
    description:
      "Search 'medical store near me' and look at what Google shows first: a map with three businesses. Those three get the calls; the rest are a scroll away. Getting into that top three is a craft, and it's ours. A bike garage we manage ranks #1 in his area for 'garage near me for bike' and gets 5–10 customers a day from the profile alone. A food outlet we handle in Ghatlodiya holds 4.9★ across 130+ reviews and ranks first for food searches around it. Your shop can earn that spot too.",
    benefits: [
      {
        title: "Found by People Nearby",
        description:
          "The customers who matter most are the ones ten minutes away. A strong profile puts you in front of them at the exact moment they're searching.",
      },
      {
        title: "Reviews That Build Themselves",
        description:
          "We set up a simple habit — a link sent after every happy customer — and the stars add up. We also reply to every review, including the rude ones, properly.",
      },
      {
        title: "Details Always Right",
        description:
          "Wrong timings lose customers silently. We keep hours, phone, photos, and address current so nobody arrives at a closed shutter.",
      },
      {
        title: "Your Offers, on Google Itself",
        description:
          "Festival offers and news posted straight to your profile, where every searcher sees them.",
      },
    ],
    includes: [
      "New profile creation, or claiming the one that already exists",
      "Every section filled in properly — most profiles are half empty",
      "The right business categories and keywords",
      "Professional photo and video uploads",
      "Ready replies for customer reviews",
      "4 Google posts every month",
      "A monthly report: searches, calls, direction requests",
    ],
    process: [
      { step: 1, title: "Setup", description: "Create or claim your profile and get it verified with Google." },
      { step: 2, title: "Complete", description: "Photos, categories, services, timings — every field done right." },
      { step: 3, title: "Promote", description: "Regular posts, plus a simple system for collecting genuine reviews." },
      { step: 4, title: "Maintain", description: "We keep it fresh and show you the numbers each month." },
    ],
    faqs: [
      {
        question: "Why does Google Business Profile matter so much?",
        answer:
          "Nearly half of all Google searches are someone looking for a business nearby. The profile is free, your phone number sits one tap away, and for most local shops it brings more customers than any other single channel. Our garage client gets 5–10 a day from it.",
      },
      {
        question: "Can you remove bad reviews?",
        answer:
          "Genuine reviews can't be removed — not by us, not by anyone, whatever they claim on the phone. What actually works: earning enough five-star reviews that one bad one stops mattering, and replying to it calmly, because future customers read your reply more carefully than the complaint.",
      },
      {
        question: "How soon will my business show on Maps?",
        answer:
          "Your profile appears within days of verification. Climbing into the top 3 map results takes consistent work — usually a few weeks to a few months depending on how crowded your area is. Restaurants in a food street take longer than the only hardware store in a society.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Complete Digital Marketing",
    metaTitle: "Digital Marketing Agency in Ahmedabad, India",
    metaDescription:
      "SEO, website, social media, Google Maps, and ads — one team, one plan, one monthly report. Digital marketing built for Indian small businesses.",
    headline: "Everything Online, Handled by One Team",
    description:
      "Here's a story we hear every week: the website came from one freelancer, the posts from a cousin who's 'good at design', the ads from an agency that stopped picking up calls. Nobody talks to anyone, and the owner coordinates it all. We exist to end that. One team runs your website, Google ranking, Maps profile, social media, and ads under a single plan — so every piece supports the others, and you make one phone call, not five.",
    benefits: [
      {
        title: "One Call Does It All",
        description:
          "Website issue, new offer to promote, ad budget question — same team, same number, every time.",
      },
      {
        title: "Channels That Help Each Other",
        description:
          "The blog feeds your Google ranking, the ranking feeds your Maps profile, the profile feeds your reviews. Run separately, these just coexist; run together, they compound.",
      },
      {
        title: "Start Where Your Budget Is",
        description:
          "Nobody needs everything on day one. We sequence the work so each month's results justify the next month's spend.",
      },
      {
        title: "A Manager Who Knows Your Shop",
        description:
          "One dedicated person who remembers your busy season, your margins, and what you tried last year.",
      },
    ],
    includes: [
      "Google ranking (SEO) and local search work",
      "Website design and maintenance",
      "Instagram, Facebook & LinkedIn management",
      "Google Maps profile management",
      "Google Ads setup and management",
      "Email / WhatsApp marketing setup",
      "A monthly plan and review call",
      "One report that covers everything",
    ],
    process: [
      { step: 1, title: "Check-Up", description: "A full review of your online presence — what exists, what's missing, what's broken." },
      { step: 2, title: "Roadmap", description: "A 12-month plan in plain words, with priorities and costs." },
      { step: 3, title: "Launch", description: "Website, Google, social, ads — everything goes live in the right order." },
      { step: 4, title: "Scale", description: "More effort goes wherever the customers are coming from." },
    ],
    faqs: [
      {
        question: "Is this right for a new business?",
        answer:
          "Yes — in fact starting fresh is easier than untangling five vendors later. For new businesses we set up the foundation first (Google profile, basic site, one social channel) and add the rest as revenue grows. You don't pay for everything on day one.",
      },
      {
        question: "How many months should I commit?",
        answer:
          "Give it at least 3 months. Online growth works like a new shop location — footfall builds week by week. Most of our clients see clear movement inside the first quarter, and the ones who stay a year wonder why they waited so long to start.",
      },
      {
        question: "Can I take just one or two services instead?",
        answer:
          "Of course. Every service on this site is available on its own. The combined plan simply costs less than buying pieces separately, and the pieces work better together — but start wherever makes sense for you.",
      },
    ],
  },
  "itr-filing": {
    slug: "itr-filing",
    title: "ITR Filing Services",
    metaTitle: "ITR Filing Services Online — Salaried & Business",
    metaDescription:
      "Expert-checked ITR filing for salaried people, freelancers, and business owners. Share documents on WhatsApp; we file on time and track your refund.",
    headline: "ITR Filed Correctly, On Time — Without the Headache",
    description:
      "Every July, the same scramble: hunting for Form 16, guessing which regime saves more, wondering if that one freelance payment needs declaring. Hand it to us instead. Salary, shop income, freelancing, rent, shares — we check every deduction you're legally entitled to, pick the regime that costs you less, and file well before the deadline. Most clients finish the whole thing over WhatsApp without printing a single page.",
    benefits: [
      {
        title: "No Mistakes, No Notices",
        description:
          "A trained eye checks everything before submission. The boring way to file is also the one that never brings a tax notice home.",
      },
      {
        title: "Every Legal Saving, Claimed",
        description:
          "80C, HRA, home loan interest, medical insurance, NPS — people routinely overpay tax simply because nobody looked. We look.",
      },
      {
        title: "Deadlines Are Our Problem Now",
        description:
          "We remind you, collect documents early, and file on time. Late fees become a thing that happens to other people.",
      },
      {
        title: "Support After Filing Too",
        description:
          "E-verification, refund tracking, and a translator for any letter the department sends you.",
      },
    ],
    includes: [
      "The right ITR form for your situation (ITR-1/2/3/4)",
      "Review of all income and deductions",
      "Old vs new regime — calculated, not guessed",
      "Return prepared and filed",
      "E-verification help",
      "Advance tax guidance if you need it",
      "Help with basic tax department notices",
    ],
    process: [
      { step: 1, title: "Share", description: "PAN, Form 16, income details — WhatsApp them over." },
      { step: 2, title: "Check", description: "We verify everything and find each saving you can claim." },
      { step: 3, title: "File", description: "Your return goes in, correct and early." },
      { step: 4, title: "Done", description: "E-verify, collect the acknowledgment, track the refund." },
    ],
    faqs: [
      {
        question: "Who needs to file an ITR?",
        answer:
          "Anyone whose income crosses the basic exemption limit must file. But even below it, filing is worth it: banks ask for ITRs before approving loans, embassies ask before stamping visas, and it's the only way to get your TDS refunded. We file for salaried people, freelancers, shop owners, landlords — everyone.",
      },
      {
        question: "I missed filing last year. Can you help?",
        answer:
          "Usually, yes — a belated or updated return is possible in many cases. Send us your details and we'll tell you exactly what can still be done, what it costs, and whether any late fee applies. No lecture included.",
      },
      {
        question: "What documents do I need to give?",
        answer:
          "For most people: PAN, Aadhaar, Form 16 (if salaried), bank account details, and proofs of investments you want to claim. We send a short checklist, you send photos on WhatsApp, and that's genuinely the whole process for most clients.",
      },
    ],
  },
  "gst-registration": {
    slug: "gst-registration",
    title: "GST Registration & Filing",
    metaTitle: "GST Registration & Return Filing Services",
    metaDescription:
      "New GSTIN without back-and-forth, GSTR-1 & 3B filed on time, due-date reminders, and pending-return cleanup. GST without late fees or tension.",
    headline: "GST Number, Monthly Returns, Zero Late Fees",
    description:
      "GST has a talent for eating a business owner's evenings — portal logins, return dates, invoice matching, and the quiet fear of a late fee. We take the whole thing off your plate: registration done right the first time, GSTR-1 and 3B filed every period, reminders before every date, and your input credit kept clean. You run the shop; we run the portal.",
    benefits: [
      {
        title: "GSTIN Without the Back-and-Forth",
        description:
          "Applications bounce when documents are half-right. We prepare them properly once, so your number comes through without repeated queries.",
      },
      {
        title: "Returns That Match",
        description:
          "Mismatched filings block input credit and invite notices. Ours reconcile — purchase data against sales, every period.",
      },
      {
        title: "Dates Remembered for You",
        description:
          "A reminder lands before every due date, and the return goes in on time. Simple, boring, and worth a lot.",
      },
      {
        title: "Questions Answered Straight",
        description:
          "Composition or regular? E-way bill needed? Can I claim credit on this? Ask anything — the answer comes in plain words.",
      },
    ],
    includes: [
      "Complete GST registration (new GSTIN)",
      "Document checklist and preparation",
      "GSTR-1 and GSTR-3B filed every period",
      "Quarterly and annual GST support",
      "Purchase–sales reconciliation",
      "Clearing of old pending returns",
      "Amendments to your GST profile when things change",
    ],
    process: [
      { step: 1, title: "Check", description: "Do you even need GST? Which scheme fits? We confirm before anything else." },
      { step: 2, title: "Register", description: "Documents prepared, application filed, GSTIN delivered." },
      { step: 3, title: "File", description: "Returns go in on schedule, month after month." },
      { step: 4, title: "Relax", description: "Dates, credits, and notices tracked by us. Evenings returned to you." },
    ],
    faqs: [
      {
        question: "Do I need a GST number?",
        answer:
          "It becomes compulsory once yearly turnover crosses ₹40 lakh for goods or ₹20 lakh for services (lower in some states) — and immediately if you sell on Amazon, Flipkart, or other platforms, or supply to other states. Not sure where you stand? Ask us; checking costs nothing.",
      },
      {
        question: "Do you only register, or also file every month?",
        answer:
          "Both. Plenty of clients came to us just for registration and stayed for the monthly filing — mostly because they never had to think about a due date again. Take whichever you need.",
      },
      {
        question: "My old returns are pending. Can you fix it?",
        answer:
          "Yes. We'll pull up your account, list exactly what's pending, tell you the real late-fee amount (before you commit to anything), and clear the backlog so your GSTIN stays active. The sooner it's handled, the smaller the damage.",
      },
    ],
  },
  "ca-compliance": {
    slug: "ca-compliance",
    title: "Business CA Services",
    metaTitle: "CA Services for Small Businesses & Startups",
    metaDescription:
      "Business registration, ROC filings, TDS, bookkeeping — a CA-backed team that tracks every due date and explains everything in simple words.",
    headline: "A CA Team for Your Business — On Call, All Year",
    description:
      "Proprietorship or Pvt Ltd? What on earth is an ROC filing? Why did a TDS notice arrive? If running a business has introduced you to a new world of paperwork, you're in the right place. Our CA-backed team registers businesses, keeps the books in order, and files everything the government expects, on time — then explains what was filed and why, in language that doesn't need a law degree.",
    benefits: [
      {
        title: "All the Paperwork, One Team",
        description:
          "Registrations, yearly filings, TDS, bookkeeping — handled together by people who know your business, instead of scattered across offices.",
      },
      {
        title: "A Calendar That Never Forgets",
        description:
          "Every due date for your business type, tracked and filed on schedule. Penalties mostly exist for people without a calendar.",
      },
      {
        title: "Plain-Language Answers",
        description:
          "You'll always know what's being filed, why it's needed, and what it costs. No mystification, no 'sir it is compulsory' without an explanation.",
      },
      {
        title: "Support That Scales With You",
        description:
          "Start as a one-person shop, grow into a Pvt Ltd — the same team carries you through each stage.",
      },
    ],
    includes: [
      "Advice on business structure (proprietorship / firm / LLP / Pvt Ltd)",
      "Company and LLP yearly filings (ROC)",
      "Bookkeeping and accounts coordination",
      "TDS deduction and return support",
      "Year-end tax planning",
      "Documents organised and tracked",
      "Support for routine government notices",
    ],
    process: [
      { step: 1, title: "Review", description: "We map your business type to exactly which filings apply — no more, no less." },
      { step: 2, title: "Calendar", description: "You get a clear list of every due date for the year ahead." },
      { step: 3, title: "File", description: "Each filing completed on time, each record stored safely." },
      { step: 4, title: "Advise", description: "Regular check-ins keep the business clean and ready to grow." },
    ],
    faqs: [
      {
        question: "Is this only for registered companies?",
        answer:
          "Not at all. Proprietors, partnerships, LLPs, Pvt Ltd companies — each has its own set of filings, and we handle all of them. If you're a proprietor, there's often less to do than you fear; we'll tell you honestly what applies and what doesn't.",
      },
      {
        question: "Can you handle my compliance regularly, not just once?",
        answer:
          "That's actually how most clients use us — a yearly support plan where we track every date, do every filing, and send a short status update each month. One less department in your head.",
      },
      {
        question: "I'm starting a new business. Can you set everything up?",
        answer:
          "Yes, and talking to us before registering can save you real money — the right structure depends on your plans, partners, and tax situation, and changing it later is a headache. We'll recommend one, register it, and set up GST and accounting from day one.",
      },
    ],
  },
};
