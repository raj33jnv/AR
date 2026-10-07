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
    headline: "Come Up First When Customers Search on Google",
    description:
      "When someone types 'best salon near me' or 'wholesale cloth market in Ahmedabad', the businesses on top get the calls. SEO is the work that puts your business there — without paying for every click. We do it step by step and show you the progress every month.",
    benefits: [
      {
        title: "Be Visible in Your City",
        description:
          "Come up on top in Google and Google Maps when people in your area search for what you sell.",
      },
      {
        title: "The Right Keywords",
        description:
          "We find the exact words your customers type — and make your business show up for them.",
      },
      {
        title: "A Faster, Better Website",
        description:
          "We fix slow loading, mobile problems, and technical issues that push your site down on Google.",
      },
      {
        title: "Free, Ongoing Customers",
        description:
          "Unlike ads, SEO keeps working — customers keep finding you without paying for every click.",
      },
    ],
    includes: [
      "Full check-up of your current Google presence",
      "Keyword research for your business & city",
      "Website page improvements (titles, content, speed)",
      "Google Maps & local search optimization",
      "Simple monthly report — rankings, visits, calls",
      "A look at what your competitors are doing",
      "Content ideas that bring customers",
    ],
    process: [
      { step: 1, title: "Check", description: "We see where your business stands on Google today." },
      { step: 2, title: "Plan", description: "We pick the keywords and pages that will bring customers." },
      { step: 3, title: "Improve", description: "We fix and improve your website and Google listing." },
      { step: 4, title: "Report", description: "Every month you see what improved, in simple language." },
    ],
    faqs: [
      {
        question: "How long before I see results?",
        answer:
          "Most businesses see clear improvement in 2–3 months. Very competitive keywords can take 4–6 months to reach the top. SEO is slow to start but keeps giving results for years.",
      },
      {
        question: "Do you guarantee the #1 position?",
        answer:
          "No honest agency can guarantee #1 on Google — Google decides that. What we guarantee is proper work, steady improvement, and a clear report every month.",
      },
      {
        question: "My business is small. Is SEO worth it for me?",
        answer:
          "Yes — especially for small businesses. Ranking for searches in your own area is one of the cheapest ways to get regular customers without spending on ads daily.",
      },
    ],
  },
  "website-development": {
    slug: "website-development",
    title: "Website Development",
    headline: "A Website That Brings You Customers, Not Just Compliments",
    description:
      "Today, customers check your website before they call you. We build clean, fast websites that open perfectly on every mobile phone, show what you offer clearly, and make it easy for customers to call or WhatsApp you. Design, development, and maintenance — all handled by us.",
    benefits: [
      {
        title: "Perfect on Mobile",
        description:
          "Most of your customers will open your site on a phone. It will look and work perfectly there.",
      },
      {
        title: "Fast & Google-Ready",
        description:
          "Quick loading and built the way Google likes — so your site can rank well from day one.",
      },
      {
        title: "Easy for You to Update",
        description:
          "Change prices, photos, or offers yourself — no technical knowledge needed. We teach you how.",
      },
      {
        title: "We Maintain It",
        description:
          "Updates, backups, and security are on us. You focus on your business, not on the website.",
      },
    ],
    includes: [
      "Design made for your business (not a copy-paste template)",
      "Up to 10 pages",
      "Call, WhatsApp & enquiry form buttons",
      "Google Analytics — see how many people visit",
      "SSL (the secure lock sign) & hosting setup",
      "Basic SEO setup included",
      "30 days of free support after launch",
    ],
    process: [
      { step: 1, title: "Understand", description: "We learn about your business, customers, and what you want." },
      { step: 2, title: "Design", description: "You see the design first and approve it before we build." },
      { step: 3, title: "Build", description: "We develop the site and test it on all phones and browsers." },
      { step: 4, title: "Launch", description: "Your site goes live. We train you and stay available for help." },
    ],
    faqs: [
      {
        question: "How many days does a website take?",
        answer:
          "A standard business website takes 2–4 weeks. Bigger projects with special features can take 6–8 weeks. We give you a clear timeline before starting.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. We set it up so you can change text, photos, and prices easily — and we give you a short training session on WhatsApp or a call.",
      },
      {
        question: "What about domain and hosting?",
        answer:
          "We help you buy your domain (like yourshop.com) and set up good, affordable hosting in your own name — so everything always belongs to you.",
      },
    ],
  },
  "social-media": {
    slug: "social-media",
    title: "Social Media Management",
    headline: "Stay Active on Instagram & Facebook — Without Lifting a Finger",
    description:
      "Customers trust a business whose Instagram and Facebook look fresh and active. But posting regularly is hard when you're busy running the business. We design the posts, write the captions, post them on time, and reply to comments — you just approve on WhatsApp.",
    benefits: [
      {
        title: "Regular Posting",
        description:
          "Festivals, offers, new stock, behind-the-scenes — your pages stay active every week.",
      },
      {
        title: "A Brand People Remember",
        description:
          "Same colours, same style, professional look — your business starts looking like a brand.",
      },
      {
        title: "More Followers, Real Ones",
        description:
          "We grow your reach with content people in your area actually want to see and share.",
      },
      {
        title: "Enquiries, Not Just Likes",
        description:
          "Every post has a purpose — making people visit, call, or message your business.",
      },
    ],
    includes: [
      "Page setup & professional profile makeover",
      "Monthly content plan (you approve it first)",
      "12–20 designed posts every month",
      "Festival & offer creatives",
      "Replying to comments & messages",
      "Hashtags & trends that fit your business",
      "Simple monthly report — reach, followers, enquiries",
    ],
    process: [
      { step: 1, title: "Review", description: "We study your current pages and your competitors' pages." },
      { step: 2, title: "Plan", description: "We make a monthly content plan and share it for approval." },
      { step: 3, title: "Post", description: "We design, write, and post — consistently, on schedule." },
      { step: 4, title: "Improve", description: "We see what people liked and do more of what works." },
    ],
    faqs: [
      {
        question: "Which platforms do you handle?",
        answer:
          "Instagram, Facebook, and LinkedIn. We'll suggest which ones matter for YOUR business — a boutique needs Instagram, a B2B supplier may need LinkedIn.",
      },
      {
        question: "Who makes the posts and photos?",
        answer:
          "Our team designs every post and writes the captions. You can send us photos from your shop on WhatsApp, and we turn them into professional posts. You approve everything before it goes live.",
      },
      {
        question: "Can you also run paid ads?",
        answer:
          "Yes. Instagram and Facebook ads are available as an add-on or as part of a custom plan — useful for offers, festival sales, and new launches.",
      },
    ],
  },
  "google-business": {
    slug: "google-business",
    title: "Google Business Profile",
    headline: "Be on Google Maps — Where Nearby Customers Are Searching",
    description:
      "When someone searches 'medical store near me' or 'CA in Ahmedabad', Google shows a map with 3 businesses on top. Those 3 get the calls. We set up and manage your Google Business Profile — photos, timings, reviews, offers — so your business earns that spot.",
    benefits: [
      {
        title: "Found by Nearby Customers",
        description:
          "Show up in the top map results when people around you search for what you offer.",
      },
      {
        title: "More & Better Reviews",
        description:
          "We help you get genuine 5-star reviews from happy customers and reply to every review properly.",
      },
      {
        title: "Always Correct Details",
        description:
          "Timings, phone number, address, photos — always updated, so customers never get wrong info.",
      },
      {
        title: "Offers & Updates on Google",
        description:
          "We post your offers and news directly on Google — visible to everyone who finds you.",
      },
    ],
    includes: [
      "New profile creation (or claiming your existing one)",
      "Complete profile setup — every section filled properly",
      "Right business categories & keywords",
      "Professional photo & video uploads",
      "Ready-made replies for customer reviews",
      "4 Google posts every month",
      "Monthly report — searches, calls, direction requests",
    ],
    process: [
      { step: 1, title: "Setup", description: "We create or claim your profile and get it verified." },
      { step: 2, title: "Complete", description: "Every detail, photo, and category filled the right way." },
      { step: 3, title: "Promote", description: "Regular posts and a simple system to collect reviews." },
      { step: 4, title: "Maintain", description: "We keep it updated and show you the results monthly." },
    ],
    faqs: [
      {
        question: "Why does Google Business Profile matter so much?",
        answer:
          "Nearly half of all Google searches are people looking for something nearby. A complete, active profile means your business shows up — with your phone number one tap away. And it's free marketing.",
      },
      {
        question: "Can you remove bad reviews?",
        answer:
          "Genuine reviews can't be removed — by anyone who says otherwise, be careful. What we do: help you earn many more positive reviews and reply to negative ones professionally, which customers notice and respect.",
      },
      {
        question: "How soon will my business show on Maps?",
        answer:
          "Once verified, your profile appears within days. Reaching the top 3 map results takes consistent work over a few weeks to months, depending on competition in your area.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Complete Digital Marketing",
    headline: "Everything Online, Handled by One Team",
    description:
      "Website from one person, posts from another, ads from a third — and nobody talks to each other? We solve that. Our complete plan covers your website, Google ranking, Google Maps, social media, and ads — one team, one plan, one monthly report, one phone number to call.",
    benefits: [
      {
        title: "One Team for Everything",
        description:
          "No more coordinating between a website person, a designer, and an ads agency. We handle it all.",
      },
      {
        title: "Everything Works Together",
        description:
          "Your website, Google listing, and social pages support each other — so every rupee works harder.",
      },
      {
        title: "Start Small, Grow Big",
        description:
          "Begin with what your budget allows and add more as results come in.",
      },
      {
        title: "One Person Who Knows You",
        description:
          "A dedicated manager who understands your business and is one call away.",
      },
    ],
    includes: [
      "Google ranking (SEO) & local search work",
      "Website design & maintenance",
      "Instagram, Facebook & LinkedIn management",
      "Google Maps profile management",
      "Google Ads setup & management",
      "Email/WhatsApp marketing setup",
      "Monthly plan & review call",
      "One simple report for everything",
    ],
    process: [
      { step: 1, title: "Check-Up", description: "We review your entire online presence — the good and the gaps." },
      { step: 2, title: "Roadmap", description: "A 12-month growth plan, in simple words, with priorities." },
      { step: 3, title: "Launch", description: "We get everything running — website, Google, social, ads." },
      { step: 4, title: "Scale", description: "We put more effort into whatever brings you the most customers." },
    ],
    faqs: [
      {
        question: "Is this right for a new business?",
        answer:
          "Yes. For new businesses we set up the basics first — website, Google Maps, social pages — and then grow step by step. You don't need to start with everything at once.",
      },
      {
        question: "How many months should I commit?",
        answer:
          "We suggest at least 3 months. Online growth is like a new shop — footfall builds week by week, not overnight. Most clients see clear results within the first 2–3 months.",
      },
      {
        question: "Can I take just one or two services instead?",
        answer:
          "Of course. Every service is available separately. The complete plan is simply cheaper and easier than buying services one by one.",
      },
    ],
  },
  "itr-filing": {
    slug: "itr-filing",
    title: "ITR Filing Services",
    headline: "ITR Filed Correctly, On Time — Without the Headache",
    description:
      "Salary, freelancing, shop income, rent, shares — whatever you earn, we file your Income Tax Return properly and on time. We check every deduction you can legally claim, so you don't pay even one rupee extra tax. Just share your documents on WhatsApp; we handle the rest.",
    benefits: [
      {
        title: "No Mistakes, No Notices",
        description:
          "An expert checks everything before filing — so you avoid errors that bring income tax notices.",
      },
      {
        title: "Save Every Rupee You Can",
        description:
          "80C, HRA, home loan, insurance — we make sure you claim every deduction you're allowed.",
      },
      {
        title: "Never Miss the Deadline",
        description:
          "We remind you, collect documents early, and file before the due date — no late fees.",
      },
      {
        title: "Help Even After Filing",
        description:
          "E-verification, refund tracking, and help understanding any letter from the tax department.",
      },
    ],
    includes: [
      "Choosing the right ITR form for you (ITR-1/2/3/4)",
      "Checking all income & deductions",
      "Calculating tax the most beneficial way",
      "Preparing & filing your return",
      "E-verification help",
      "Advance tax guidance (if needed)",
      "Help with basic tax department notices",
    ],
    process: [
      { step: 1, title: "Share", description: "Send PAN, Form 16, and income details — WhatsApp works." },
      { step: 2, title: "Check", description: "We verify everything and find every saving you can claim." },
      { step: 3, title: "File", description: "We file your return correctly, well before the deadline." },
      { step: 4, title: "Done", description: "E-verify, get your acknowledgment, and track your refund." },
    ],
    faqs: [
      {
        question: "Who needs to file an ITR?",
        answer:
          "If your yearly income is above the basic limit, you should file. Even below it, filing helps — for loans, visas, credit cards, and claiming TDS refunds. Salaried, freelancers, shop owners, landlords — we file for all.",
      },
      {
        question: "I missed filing last year. Can you help?",
        answer:
          "Yes. In many cases a belated or updated return can still be filed. Share your details and we'll tell you exactly what's possible and what it will cost.",
      },
      {
        question: "What documents do I need to give?",
        answer:
          "Usually just PAN, Aadhaar, Form 16 (if salaried), bank details, and proof of investments or expenses you want to claim. We send you a simple checklist — most clients finish everything on WhatsApp.",
      },
    ],
  },
  "gst-registration": {
    slug: "gst-registration",
    title: "GST Registration & Filing",
    headline: "GST Number, Monthly Returns, Zero Late Fees",
    description:
      "Need a GST number for your new business? Or tired of remembering return dates every month? We handle the complete GST work — registration, monthly/quarterly returns, and reminders — so you never pay a late fee and your input credit never gets stuck.",
    benefits: [
      {
        title: "GST Number, Fast",
        description:
          "We prepare the documents properly the first time, so your GSTIN comes without back-and-forth.",
      },
      {
        title: "Returns Without Errors",
        description:
          "Correct GSTR-1 and GSTR-3B filing — no mismatches, no penalties, no blocked input credit.",
      },
      {
        title: "We Remember the Dates",
        description:
          "You get a reminder before every due date, and we file on time, every time.",
      },
      {
        title: "Straight Answers",
        description:
          "Billing, input credit, e-way bills — ask us anything, get an answer in simple words.",
      },
    ],
    includes: [
      "Complete GST registration (new GSTIN)",
      "Document checklist & preparation",
      "GSTR-1 & GSTR-3B filing every period",
      "Quarterly & annual GST support",
      "Matching your purchase & sales data",
      "Help clearing old pending returns",
      "Changes to your GST profile when needed",
    ],
    process: [
      { step: 1, title: "Check", description: "We confirm if you need GST and which scheme suits you." },
      { step: 2, title: "Register", description: "We prepare documents and get your GST number." },
      { step: 3, title: "File", description: "Your returns go on time, every month or quarter." },
      { step: 4, title: "Relax", description: "We track dates, credits, and notices — you run the business." },
    ],
    faqs: [
      {
        question: "Do I need a GST number?",
        answer:
          "GST is compulsory once your yearly turnover crosses the limit (₹40 lakh for goods, ₹20 lakh for services in most states), or if you sell on platforms like Amazon/Flipkart, or supply to other states. Not sure? Ask us — the check is free.",
      },
      {
        question: "Do you only register, or also file every month?",
        answer:
          "Both. Many clients start with registration and then let us handle their monthly or quarterly returns — so they never have to track due dates again.",
      },
      {
        question: "My old returns are pending. Can you fix it?",
        answer:
          "Yes. We'll check your pending returns, tell you the exact late fees involved, and clear the backlog so your GST number stays active and safe.",
      },
    ],
  },
  "ca-compliance": {
    slug: "ca-compliance",
    title: "Business CA Services",
    headline: "A CA Team for Your Business — On Call, All Year",
    description:
      "Starting a company? Confused between proprietorship, partnership, and Pvt Ltd? Missing TDS and ROC deadlines? Our CA-backed team handles business registrations, bookkeeping, and all the yearly government filings — and explains everything in language you actually understand.",
    benefits: [
      {
        title: "One Team, All Paperwork",
        description:
          "Registrations, filings, bookkeeping, TDS — handled by one team that knows your business.",
      },
      {
        title: "No Missed Deadlines",
        description:
          "We maintain your compliance calendar and file everything on time — no penalties, no surprises.",
      },
      {
        title: "Simple Explanations",
        description:
          "We tell you what's needed and why, in plain words — not in legal language.",
      },
      {
        title: "Grows With You",
        description:
          "From a one-person shop to a Pvt Ltd company — our support grows as your business grows.",
      },
    ],
    includes: [
      "Business registration advice (proprietorship / firm / Pvt Ltd)",
      "Company & LLP yearly filings (ROC)",
      "Bookkeeping & accounts coordination",
      "TDS deduction & return support",
      "Year-end tax planning",
      "All documents organised & tracked",
      "Support for routine government notices",
    ],
    process: [
      { step: 1, title: "Review", description: "We understand your business type and what filings apply to you." },
      { step: 2, title: "Calendar", description: "You get a clear list of every due date for the year." },
      { step: 3, title: "File", description: "We complete each filing on time and keep records safely." },
      { step: 4, title: "Advise", description: "Regular check-ins so your business stays clean and ready to grow." },
    ],
    faqs: [
      {
        question: "Is this only for registered companies?",
        answer:
          "No. We support everyone — sole proprietors, partnerships, LLPs, and Pvt Ltd companies. The filings differ, but the peace of mind is the same.",
      },
      {
        question: "Can you handle my monthly compliance regularly?",
        answer:
          "Yes. Most clients take a yearly support plan — we track every due date, do the filings, and send you a simple status update each month.",
      },
      {
        question: "I'm starting a new business. Can you set everything up?",
        answer:
          "Yes — this is the best time to talk to us. We'll suggest the right business structure for your plans and budget, complete the registrations, and set up GST and accounting from day one.",
      },
    ],
  },
};
