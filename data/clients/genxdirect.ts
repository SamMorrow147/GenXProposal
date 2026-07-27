import type { Proposal } from "@/types/proposal";

export const genxdirect: Proposal = {
  slug: "genxdirect",
  client: {
    name: "GenXDirect",
    proposalTitle: "WooCommerce Rebuild Proposal",
    poweredBy: "GAC and Clubhaus",
    brandLogo: { src: "/brand/ga-consulting.png", alt: "GA Consulting" },
    partnerLogos: [{ src: "/brand/clubhaus-icon.png", alt: "Clubhaus Agency" }],
    hideNavLogo: true,
    accentColor: "#d9481f",
    accentColorSecondary: "#f2994a",
  },
  team: [
    {
      name: "Mark Fischer Jr.",
      role: "",
      email: "Mark@GAC-MN.com",
      phone: "651 338 2633",
      website: "GAC-MN.com",
      character: "/animations/drawing-guy.gif",
    },
    {
      name: "Sam Morrow",
      role: "",
      email: "Sam@ClubHausAgency.com",
      phone: "320 219 8802",
      website: "ClubHausAgency.com",
      character: "/animations/painting-guy.gif",
    },
    {
      name: "Noah Morrow",
      role: "",
      email: "Noah@ClubHausAgency.com",
      phone: "320 405 4425",
      website: "ClubHausAgency.com",
      character: "/animations/computer-guy.gif",
    },
    {
      name: "Darby Shaw",
      role: "",
      email: "Darby@ClubHausAgency.com",
      phone: "408 603 0916",
      website: "ClubHausAgency.com",
      character: "/animations/social-media-girl.gif",
    },
  ],
  intro: {
    headline: "WooCommerce Rebuild",
    opening:
      "This project is a team effort between GA Consulting and Clubhaus Agency. GAC handles the business and strategy side; Clubhaus designs and builds the website. You get both in one place — people who understand your business and people who can build a store that actually works for it.",
    approach:
      "We keep it simple: figure out how customers actually shop for generator parts, then build a store that gets them to the right product fast. GAC brings the business thinking; Clubhaus brings the design, the WooCommerce build, and the information architecture. The result is a store that's easier to browse, easier for you to maintain, and easier for search engines to index — no guesswork for the people using it.",
    whatToExpect:
      "The pages ahead lay out exactly what we’ll do, how long it’ll take, and what it costs. No surprises and no filler — just a clear plan for moving GenXDirect off BigCommerce and onto a cleaner WooCommerce store, plus the ongoing support to keep it running after launch.",
  },
  brief: {
    overview:
      "GenXDirect sells extended-run fuel tank systems and accessories — primarily the B.E.R.G.S. product line manufactured by IPI Industries — that fit portable generators across more than a dozen brands, including Honda, Yamaha, Generac, Predator, Briggs & Stratton, Kipor, Ryobi, DuroMax, Champion, Powerhorse, and Westinghouse. The current site runs on BigCommerce with 126 total URLs: 43 categories, 48 products, and 19 blog posts, four levels deep.",
    problem:
      "The current site organizes products by building a separate category for nearly every generator model — 43 categories for 48 products, almost a 1-to-1 ratio. That structure breaks down in a few specific ways our full crawl surfaced: duplicate category URLs for the same model (Honda, Kipor, and DuroMax models each have a live twin at a \"-1\" slug), a placeholder slug still in production (Ryobi 2300 Bluetooth sits at /new-category/), three broken footer links (Champion, Powerhorse, Westinghouse all 404 despite their model pages working), and B.E.R.G.S. — which is IPI Industries’ product line name, not a separate brand — living in its own parallel URL tree instead of under the IPI Industries brand where it belongs. On top of that, 19 blog posts exist but aren’t linked from the main navigation at all.",
    solution:
      "We’ll rebuild GenXDirect on WooCommerce using a flat, tag-driven catalog instead of a category-per-model tree. Every product gets a manufacturer (IPI Industries, Attwood, etc.) and a \"Compatible Generator\" attribute listing every brand and model it fits — so a single B.E.R.G.S. fuel system that works on five different generators lives on one product page and simply gets checked for all five, instead of being duplicated or awkwardly filed under just one. Customers pick their generator brand, filter to their exact model, and see every compatible fuel system, cap, and gasket in one list. Under the hood we fix the foundations: one canonical URL per product with redirects from every duplicate, the broken footer links repaired, the placeholder slug replaced, and the blog folded into main navigation.",
    strategyPoints: [
      {
        title: "Tag, Don’t Duplicate",
        description:
          "Compatibility becomes a product attribute, not a folder. One fuel system can be tagged for every generator it fits, eliminating the need for duplicate listings.",
      },
      {
        title: "Brand vs. Product Line",
        description:
          "IPI Industries is the manufacturer; B.E.R.G.S. is their product line name. The rebuild treats them that way — one brand page, no separate B.E.R.G.S. URL tree.",
      },
      {
        title: "One URL, One Redirect",
        description:
          "Every duplicate category gets consolidated to a single canonical URL with a 301 redirect, so search authority isn’t split between two live pages of the same content.",
      },
    ],
  },
  brand: {
    heading: "Site Audit & Flags",
    intro:
      "We crawled and captured every page of genxdirect.com and built a visual sitemap of the full site — 126 URLs, 4 levels deep. These flags shape the rebuild scope.",
    groups: [
      {
        title: "Flags",
        items: [
          {
            title: "Inflated Category Structure",
            description:
              "43 categories for 48 products — nearly every generator model has its own category holding just 1–3 items. The rebuild replaces this with a flat catalog and a “Compatible Generator” filter.",
          },
          {
            title: "Duplicate Category URLs",
            description:
              "Honda EU1000, Honda EU3000, Kipor 1000/2000/2600/770, and DuroMax XP2000i each resolve at two separate live URLs (a “-1” twin). We’ll consolidate each pair to one canonical URL with a redirect.",
          },
          {
            title: "B.E.R.G.S. Filed as Its Own Brand",
            description:
              "B.E.R.G.S. is IPI Industries’ product line name, not a manufacturer — but it currently lives in a separate /b-e-r-g-s/ URL tree, splitting IPI Industries products across two locations. The rebuild folds it into one flat catalog under the correct brand.",
          },
          {
            title: "Placeholder Slug in Production",
            description:
              "The Ryobi 2300 Bluetooth category is still live at the placeholder URL /new-category/. We’ll give it a proper, permanent slug.",
          },
          {
            title: "Broken Footer Links",
            description:
              "Footer links to /champion/, /powerhorse/, and /westinghouse/ all return 404s, even though those brands’ model-level category pages work fine. We’ll fix the footer to point at real pages.",
          },
          {
            title: "Blog Orphaned From Navigation",
            description:
              "19 blog posts exist at /blog/ but aren’t linked anywhere in the main header navigation. The rebuild surfaces the blog in primary nav so that content actually gets found.",
          },
        ],
      },
    ],
    noteLabel: "Visual Sitemap",
    note:
      "The full interactive sitemap — with screenshots of every page, category, and product, crawled July 27, 2026 — documents exactly what exists today and what the rebuild covers.",
    noteLink: {
      label: "Open Interactive Sitemap",
      href: "/sitemap.html",
    },
  },
  website: {
    heading: "Primary Website Pages",
    scopeLabel: "≈126 URLs · 48 Products",
    pages: [
      {
        name: "Home",
        description:
          "A focused homepage leading with the brand grid — shop by generator brand — and the extended-run fuel system story up front.",
      },
      {
        name: "Shop by Brand",
        description:
          "Visual brand hub (Honda, Yamaha, Generac, Predator, Briggs & Stratton, Kipor, Ryobi, and more) that routes into a filtered product view instead of a nested category tree.",
      },
      {
        name: "Brand & Model Pages",
        description:
          "One consistent template per brand, filterable down to the exact generator model — replacing the current patchwork of one-off category pages, including Champion, Powerhorse, and Westinghouse, which get proper pages for the first time.",
        multiPage: true,
      },
      {
        name: "Product Pages (48)",
        description:
          "All 48 existing products migrated into a flat catalog, each tagged with manufacturer and every compatible generator model — so B.E.R.G.S. systems, caps, and gaskets surface correctly wherever they fit.",
        multiPage: true,
      },
      {
        name: "Accessories",
        description:
          "Caps, gaskets, hoses, and conversion kits, cross-linked automatically to every compatible generator model page via the same tagging system.",
      },
      {
        name: "Blog (19 Posts)",
        description:
          "Existing blog content migrated as-is and added to the main navigation, so it finally drives traffic instead of sitting unlinked.",
        multiPage: true,
      },
      {
        name: "About Us",
        description: "Company story, carried over from the existing page.",
      },
      {
        name: "F.A.Q.",
        description: "Frequently asked questions, carried over from the existing page.",
      },
      {
        name: "Contact Us",
        description: "Contact form and phone, with clear links back to the shop.",
      },
      {
        name: "Warranty / Shipping & Returns",
        description: "Policy pages carried over and cleaned up for consistency.",
      },
      {
        name: "Cart & Checkout",
        description: "Streamlined WooCommerce checkout flow, replacing the BigCommerce cart.",
      },
    ],
    note:
      "The site will be rebuilt on WooCommerce with one canonical URL per product, redirects for every duplicate, and a “Compatible Generator” attribute filter replacing the old category-per-model structure.",
  },
  timeline: {
    heading: "Project Timeline & Milestones",
    note:
      "This timeline reflects the Full Catalog Rebuild (Better) package — the recommended path, covering all 48 products. The Core Rebuild (Good) package wraps in roughly 6 weeks at 38–46 hours; Full Catalog + Beefed-Up Design & Content (Best) extends to roughly 10 weeks at 78–92 hours. See Pricing for the full breakdown of all three.",
    phases: [
      {
        title: "Discovery & Kickoff",
        duration: "1 week",
        hours: "4–5 hrs",
        objective:
          "Confirm scope and finalize the new structure using the completed site audit.",
        items: [
          {
            title: "Audit Review",
            description:
              "Walk through the visual sitemap and crawl findings together to confirm what stays, what merges, and what gets redirected.",
          },
          {
            title: "Compatibility Mapping",
            description:
              "Build the master list of which products fit which generator brands and models — the foundation of the new attribute-based catalog.",
          },
          {
            title: "Platform Setup",
            description:
              "Configure WooCommerce, hosting, and the plugins needed for brand tagging and attribute filtering.",
          },
        ],
      },
      {
        title: "Design",
        duration: "1.5 weeks",
        hours: "12–14 hrs",
        objective:
          "A clean, industrial-feeling design built around three repeatable templates instead of one-off category pages.",
        items: [
          {
            title: "Key Templates",
            description:
              "High-fidelity mockups for the homepage, brand hub, brand/model filtered view, and product page template.",
          },
          {
            title: "Responsive Layouts",
            description:
              "Optimized for desktop, tablet, and mobile — customers are often searching for a part number from a phone at the generator.",
          },
          {
            title: "Review & Revisions",
            description: "Design review with your feedback built in.",
          },
        ],
      },
      {
        title: "Content & Structure",
        duration: "1.5 weeks",
        hours: "14–16 hrs",
        objective:
          "Consolidate the category tree, define the compatibility taxonomy, and prep every product for migration.",
        items: [
          {
            title: "Category Consolidation",
            description:
              "Merge duplicate category URLs (Honda, Kipor, DuroMax) and fold B.E.R.G.S. into the IPI Industries brand, with redirects mapped for every retired URL.",
          },
          {
            title: "Compatibility Taxonomy",
            description:
              "Build out the “Compatible Generator” attribute across all 11+ brands so filtering works correctly at launch.",
          },
          {
            title: "Copywriting",
            description:
              "Clear, sales-focused copy for the homepage, brand hub, and product descriptions across the catalog.",
          },
        ],
      },
      {
        title: "Development & E-Commerce",
        duration: "2.5 weeks",
        hours: "22–25 hrs",
        objective:
          "Build the WooCommerce store, migrate the full catalog, and wire up redirects and checkout.",
        items: [
          {
            title: "Site Build",
            description:
              "Convert designs into a fast, responsive WooCommerce store with the brand hub and attribute filtering live.",
          },
          {
            title: "Product Migration",
            description:
              "Migrate all 48 products with pricing, variants, manufacturer tags, and generator compatibility into the new catalog.",
          },
          {
            title: "Redirects & SEO Foundations",
            description:
              "301 redirects for every duplicate/retired URL, corrected footer links, a working XML sitemap, and metadata across the catalog.",
          },
          {
            title: "Blog Migration",
            description: "Migrate all 19 blog posts and add the blog to primary navigation.",
          },
        ],
      },
      {
        title: "Testing & QA",
        duration: "1 week",
        hours: "4–5 hrs",
        objective:
          "Verify everything works — filtering, checkout, and redirects — across devices and browsers.",
        items: [
          {
            title: "Checkout Testing",
            description: "Full order flow testing across products and variants.",
          },
          {
            title: "Redirect Testing",
            description:
              "Confirm every retired/duplicate URL correctly redirects to its new canonical page.",
          },
          {
            title: "Cross-Device Testing",
            description: "Desktop, tablet, and mobile across major browsers.",
          },
        ],
      },
      {
        title: "Launch & Support",
        duration: "1 week",
        hours: "2–3 hrs",
        objective: "Go live and make sure it stays smooth.",
        items: [
          {
            title: "Launch",
            description:
              "DNS cutover, final redirect checks, and go-live with search engines properly notified.",
          },
          {
            title: "Training",
            description:
              "A walkthrough so you can add products, update compatibility tags, and manage content yourself.",
          },
          {
            title: "Post-Launch Monitoring",
            description: "Watch performance and fix anything that surfaces in the first weeks.",
          },
        ],
      },
    ],
    milestones: [
      { label: "Start", date: "Week 1", position: 0 },
      { label: "Design", date: "Week 2", position: 0.15 },
      { label: "Development", date: "Week 4", position: 0.45 },
      { label: "Launch", date: "Week 8", position: 1 },
    ],
    totalDuration: "Approximately 8 weeks",
    totalHours: "58–68 hours",
  },
  pricing: {
    heading: "Pricing Structure",
    intro:
      "Three ways to scope the rebuild depending on how much of the catalog and content you want done at launch — plus a flat $150/month Website Hosting Membership afterward that covers hosting and ongoing care so you never have to think about keeping the site online, secure, or findable.",
    options: [
      {
        label: "Good",
        name: "Core Rebuild",
        description:
          "The essentials — a clean WooCommerce rebuild with your top 5–10 products migrated and tagged for generator compatibility, core pages built, and training videos so your team knows how to run it day one.",
        stats: [
          { label: "Time Est", value: "38–46 hrs" },
          { label: "Duration", value: "≈6 weeks" },
          { label: "Products Migrated", value: "5–10 of 48" },
          { label: "Training Videos", value: "Included" },
          { label: "Cost Per Agency Hr", value: "$125" },
          {
            label: "Cost Est",
            value: "$4,750 – $5,750",
            emphasize: true,
          },
          { label: "50% Down Deposit", value: "$2,625" },
        ],
      },
      {
        label: "Better",
        name: "Full Catalog Rebuild",
        description:
          "The full rebuild — all 48 products migrated and tagged, every duplicate category consolidated with redirects, the blog brought into navigation, and training videos covering day-to-day site management.",
        highlighted: true,
        stats: [
          { label: "Time Est", value: "58–68 hrs" },
          { label: "Duration", value: "≈8 weeks" },
          { label: "Products Migrated", value: "All 48" },
          { label: "Training Videos", value: "Included" },
          { label: "Cost Per Agency Hr", value: "$125" },
          {
            label: "Cost Est",
            value: "$7,250 – $8,500",
            emphasize: true,
          },
          { label: "50% Down Deposit", value: "$3,937.50" },
        ],
      },
      {
        label: "Best",
        name: "Full Catalog + Beefed-Up Design & Content",
        description:
          "Everything in Full Catalog Rebuild, plus extra design polish across every template, deeper copywriting throughout the site, a refreshed blog migration, and an expanded training video library.",
        stats: [
          { label: "Time Est", value: "78–92 hrs" },
          { label: "Duration", value: "≈10 weeks" },
          { label: "Products Migrated", value: "All 48" },
          { label: "Training Videos", value: "Expanded library" },
          { label: "Cost Per Agency Hr", value: "$125" },
          {
            label: "Cost Est",
            value: "$9,750 – $11,500",
            emphasize: true,
          },
          { label: "50% Down Deposit", value: "$5,312.50" },
        ],
      },
      {
        label: "Monthly",
        name: "Website Hosting Membership",
        rate: "$150 / month",
        description:
          "Everything it takes to keep a live WooCommerce store healthy after launch — hosting, protection, SEO, and hands-on care — bundled into one flat monthly membership.",
        recurring: true,
        stats: [
          { label: "Hosting & SSL", value: "Included" },
          { label: "24hr Down Protection", value: "Included" },
          { label: "Uptime Monitoring", value: "Included" },
          { label: "Automated Backups", value: "Included" },
          { label: "Security Updates", value: "Included" },
          { label: "SEO Maintenance", value: "Included" },
          { label: "Domain / DNS Help", value: "Included" },
          { label: "Performance Checkups", value: "Included" },
        ],
      },
    ],
    footnote:
      "Down deposit reflects 50% of median rebuild cost. Membership begins at launch and can be canceled anytime with 30 days’ notice.",
  },
  agreement: {
    heading: "Website Development Agreement",
    preamble:
      "This Website Development Agreement (the “Agreement”) is made effective as of the last date of signature (the “Effective Date”), by and between GenXDirect (the “Client”), and Clubhaus Agency (the “Developer”).",
    terms: [
      {
        title: "Scope of Work",
        body:
          "The Developer shall design, develop, and deploy a fully operational WooCommerce website for the Client’s business, as detailed in the attached project proposal — including catalog consolidation, generator-compatibility filtering, URL redirects, and SEO foundations mutually agreed upon and documented post the project discovery consultations.",
      },
      {
        title: "Project Timeline",
        body:
          "A comprehensive timeline shall be provided by the Developer, listing critical milestones and expected deliverables. The Client commits to timely provision of necessary assets, content, and approvals to adhere to the agreed-upon schedule. Delays on the part of the Client may necessitate adjustments to the timeline with corresponding implications.",
      },
      {
        title: "Payment Terms",
        body:
          "The Client shall remunerate the Developer as per the fee structure detailed in the project proposal. Payment shall adhere to the terms specified within the proposal, which may outline milestone-based payments or a defined payment schedule. Any late payments may incur additional charges and cause project delays.",
      },
      {
        title: "Intellectual Property",
        body:
          "The Developer acknowledges that all materials provided by the Client for the website are owned by the Client or duly licensed. Full ownership of the website’s final design will transfer to the Client upon completion and final payment, excluding any third-party materials or components not owned by the Developer.",
      },
      {
        title: "Confidentiality",
        body:
          "Both parties agree to maintain confidentiality regarding proprietary information exchanged in the project’s course and not to disclose such information without explicit written consent.",
      },
      {
        title: "Revisions & Change Requests",
        body:
          "The Developer will facilitate review sessions for the Client to provide feedback. Requests for additional features or design changes beyond the initial scope may incur extra costs and/or extend the project timeline.",
      },
      {
        title: "Termination",
        body:
          "This Agreement may be terminated by either party in the instance of a significant breach not remedied within the agreed notice period. Written notice of termination must be furnished in accordance with the terms herein.",
      },
      {
        title: "Dispute Resolution",
        body:
          "The parties will endeavor to settle any disputes through amicable negotiations. Should such negotiations fail, legal recourse may be sought in accordance with the laws of the governing jurisdiction.",
      },
    ],
    closing:
      "Upon executing this agreement, both parties affirm their understanding and acceptance of the terms and conditions set forth within. The Client acknowledges that any modifications to the project’s scope or requests for supplementary services may necessitate revisions to both the timeline and the financial terms of the project, subject to written agreement by the involved parties.",
    signatories: [],
  },
};
