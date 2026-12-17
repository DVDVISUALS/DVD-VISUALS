/* =====================================================================
   DVD VISUALS — SITE CONTENT & SETTINGS
   ---------------------------------------------------------------------
   This is the ONE file you edit to change pricing, packages, services,
   FAQs, portfolio projects, contact details and booking links.
   Rules of thumb:
     • Keep the quotes "" around text.
     • Keep the commas between items.
     • Image/video paths are relative to the site root, e.g.
       "assets/img/work/my-project-cover.jpg"
   After editing, open the site locally or push to GitHub to see changes.
   ===================================================================== */

window.DVD = {

  /* ---------------------------------------------------------------
     GLOBAL SETTINGS
     --------------------------------------------------------------- */
  settings: {
    // PREVIEW MODE
    // true  = shows placeholder projects and services still awaiting your
    //         approval (with a small "Pending approval" tag).
    // false = LAUNCH MODE: hides every placeholder project and every service
    //         where approved is false. Set to false before going live.
    previewMode: true,

    // Full public URL of the site (no trailing slash). Used for SEO tags.
    siteUrl: "https://dvdvisuals.github.io/DVD-VISUALS",
  },

  /* ---------------------------------------------------------------
     BRAND & CONTACT
     --------------------------------------------------------------- */
  brand: {
    name: "DVD VISUALS",
    tagline: "Cinematic content studio",
    location: "Saint Paul, Minnesota",
    serviceArea: "Twin Cities + remote clients",
    email: "",                 // e.g. "hello@dvdvisuals.com" — leave "" to hide
    phone: "",                 // e.g. "(651) 555-0100" — leave "" to hide
    instagramHandle: "@dvd.visuals95",
    instagramUrl: "https://instagram.com/dvd.visuals95",
    otherSocials: [
      // { label: "TikTok", url: "https://tiktok.com/@yourhandle" },
      // { label: "YouTube", url: "https://youtube.com/@yourchannel" },
    ],
  },

  /* ---------------------------------------------------------------
     CONTACT FORM
     Pick ONE provider and paste your key / endpoint.
       Web3Forms (free): get an access key at web3forms.com, paste it in
         web3formsKey. That key is designed to be public — it is safe here.
       Formspree: create a form at formspree.io and paste the full endpoint,
         e.g. "https://formspree.io/f/abcdwxyz"
     Until one is filled in, the form will NOT pretend to send. It tells
     visitors to DM on Instagram instead.
     --------------------------------------------------------------- */
  form: {
    provider: "web3forms",     // "web3forms" or "formspree"
    web3formsKey: "",          // paste your Web3Forms access key here
    formspreeEndpoint: "",     // or paste your Formspree endpoint here
    subjectLine: "New project inquiry — DVD VISUALS website",
  },

  /* ---------------------------------------------------------------
     BOOKING (consultation calls)
     Paste a Calendly (or Cal.com, TidyCal…) link to embed the scheduler.
     Leave "" to show an "ask for a call" fallback instead.
     --------------------------------------------------------------- */
  booking: {
    url: "",                   // e.g. "https://calendly.com/dvdvisuals/intro-call"
    label: "Book a 20-minute intro call",
    note: "A short call to talk through your brand, what you need and whether a package or a one-time project fits better.",
  },

  /* ---------------------------------------------------------------
     MEDIA
     Put files in assets/video and assets/img, then point to them here.
     Leave "" to use the built-in animated placeholder.
     --------------------------------------------------------------- */
  media: {
    heroVideo: "",             // e.g. "assets/video/hero-loop.mp4"  (muted loop, < 8 MB)
    heroPoster: "",            // e.g. "assets/img/hero-poster.jpg"
    showreel: "",              // e.g. "assets/video/showreel.mp4" or a YouTube/Vimeo embed URL
    founderPortrait: "",       // e.g. "assets/img/about/founder.jpg"
    behindTheScenes: [],       // e.g. ["assets/img/about/bts-1.jpg", "assets/img/about/bts-2.jpg"]
  },

  /* ---------------------------------------------------------------
     FOUNDER (About page)
     Only write what is true. Leave "" to show a labeled placeholder.
     --------------------------------------------------------------- */
  founder: {
    name: "David (DVD)",       // your name as you want it shown
    role: "Founder & Creative Director",
    bio: "I'm David, but most people know me as DVD. I'm a videographer, photographer and music producer based in the Twin Cities, and DVD VISUALS is where I make content for brands and artists: commercial ads, UGC, product photography, music videos and AI-driven visuals. Every project starts with a concept and a storyboard, because I want the work to make people feel something, not just look nice.", // 2–4 sentences, first person
  },

  /* ---------------------------------------------------------------
     SERVICES
     approved: false = shown only in preview mode with a "Pending approval"
     tag. Change to true once you confirm you offer it.
     slug must match a folder in /services/ (e.g. services/music-videos/).
     --------------------------------------------------------------- */
  services: [
    {
      slug: "cinematic-video-advertising",
      approved: true,
      title: "Cinematic Video Advertising",
      short: "Short-form ads with a film-grade look, built around a hook and a feeling.",
      description: "Ads designed to stop the scroll and stay with people. Every spot starts with a concept and a storyboard, so the edit has a reason behind every cut — not just nice footage stitched together.",
      deliverables: ["10–15 sec video ads", "Vertical 9:16 or horizontal 16:9", "Hook-first ad concepts", "Export-ready files for social and paid placements"],
      image: "",
    },
    {
      slug: "social-media-content",
      approved: true,
      title: "Social Media Content Production",
      short: "A steady monthly supply of on-brand videos and images, ready to post.",
      description: "Consistent, ready-to-post content produced every month to the same creative direction, so your feed looks like one brand instead of a collection of one-offs. You post it, you own it.",
      deliverables: ["Monthly video ads", "Ready-to-post product images", "Content delivered in an organized folder", "Monthly packages from $350"],
      image: "",
    },
    {
      slug: "product-photography",
      approved: true,
      title: "Product Photography & Imagery",
      short: "High-resolution product images styled to sell, not just to document.",
      description: "Product imagery with intention — lighting, framing and mood chosen to match how your brand should feel. Built for listings, ads and social.",
      deliverables: ["High-resolution product images", "Social-ready crops", "Merch & apparel ad imagery", "Styled scenes or clean backgrounds"],
      image: "",
    },
    {
      slug: "brand-identity-design",
      approved: true,
      title: "Brand Identity & Creative Design",
      short: "Logos and brand graphics that give your content a consistent signature.",
      description: "Custom logos and brand graphics delivered as vector files, ready to use across your content, merch and storefront.",
      deliverables: ["Custom logos (vector)", "Brand graphics", "Full logo & graphics suite (Full Slate)", "Files ready for print and screen"],
      image: "",
    },
    {
      slug: "music-videos",
      approved: true,
      title: "Music Video Production",
      short: "Visual stories for artists — concept, shoot direction and edit.",
      description: "Music videos built from the song outward: a visual concept that matches the track's mood, a storyboard, and an edit timed to the music.",
      deliverables: ["Concept & storyboard", "Production", "Edit & color", "Vertical cut-downs for promo"],
      image: "",
    },
    {
      slug: "vfx-motion-graphics",
      approved: false,
      title: "Visual Effects & Motion Graphics",
      short: "Animated type, logo reveals and effects that lift an edit.",
      description: "Motion graphics and visual effects that add polish and energy — animated titles, logo reveals, product callouts and composited shots.",
      deliverables: ["Logo animations", "Kinetic typography", "Product callouts", "Compositing & clean-up"],
      image: "",
    },
    {
      slug: "photography",
      approved: true,
      title: "Photography",
      short: "Brand, lifestyle and portrait photography beyond the product shot.",
      description: "Photography for personal brands and businesses — lifestyle, portrait and behind-the-brand images shot with the same cinematic eye as the video work.",
      deliverables: ["Brand & lifestyle images", "Portraits", "Edited high-resolution files"],
      image: "",
    },
    {
      slug: "ai-assisted-production",
      approved: true,
      title: "AI-Assisted Creative Production",
      short: "Modern tools used to speed up concepting and expand what's possible.",
      description: "AI tools used as part of the production toolkit — for concept exploration, mood boards, AI-generated scenes and video, background extension and clean-up — always directed, curated and finished by a human eye.",
      deliverables: ["Concept & mood exploration", "AI-generated scenes & video", "Background extension", "Clean-up & upscaling"],
      image: "",
    },
  ],

  /* ---------------------------------------------------------------
     MONTHLY CONTENT PACKAGES
     id is used in links (contact/?package=monthly-kit). Don't change ids
     unless you also update links you've shared.
     --------------------------------------------------------------- */
  packages: [
    {
      id: "drop",
      tier: "Starter",
      name: "Drop",
      price: 350,
      cadence: "per month",
      featured: false,
      summary: "One polished ad and a set of product images every month.",
      items: [
        "<strong>1 video ad</strong> — 10–15 sec, vertical (9:16) or horizontal (16:9)",
        "<strong>5 product images</strong> — ready to post",
        "<strong>1 custom logo or brand graphic</strong> — vector file (your logo in month one, brand graphics after)",
        "1 round of revisions",
        "Skips the mood board and storyboard — straight from brand intake to production",
        "Delivered within 5 business days",
      ],
      bonus: "1 merch/clothing ad image for your brand",
    },
    {
      id: "monthly-kit",
      tier: "Core",
      name: "Monthly Kit",
      price: 600,
      cadence: "per month",
      featured: true,
      summary: "Double the output, plus a mood board and a creative brief.",
      items: [
        "<strong>2 video ads</strong> — 10–15 sec, vertical (9:16) or horizontal (16:9)",
        "<strong>10 product images</strong> — ready to post",
        "<strong>2 custom logos or brand graphics</strong> — vector files (logos in month one, brand graphics after)",
        "2 rounds of revisions",
        "Delivered within 5 business days",
        "48-hr turnaround on revision requests",
      ],
      bonus: "1 merch/clothing ad image + 1 bonus 10–15 sec video ad for your brand",
    },
    {
      id: "full-slate",
      tier: "Pro",
      name: "Full Slate",
      price: 1100,
      cadence: "per month",
      featured: false,
      summary: "The full production slate with storyboards and a content calendar.",
      items: [
        "<strong>4 video ads</strong> — 10–15 sec, vertical (9:16) or horizontal (16:9)",
        "<strong>20 product images</strong> — ready to post",
        "<strong>Full logo & brand graphics suite</strong> — vector files",
        "Unlimited revisions within the approved storyboard, during your billing cycle",
        "Priority delivery — within 3 business days",
        "24-hr turnaround on revision requests",
        "Ad creative variations on request",
      ],
      bonus: "Full merch/clothing package: images + video ad for your brand",
    },
  ],
  imageNote: "Not your taste? Ask for a redo — it counts toward your revision rounds.",

  // Comparison table rows: [label, Drop, Monthly Kit, Full Slate]
  // Use true for ✓ and false for —
  comparison: [
    ["Video ads", "1 × 10–15 sec", "2 × 10–15 sec", "4 × 10–15 sec"],
    ["Product images", "5", "10", "20"],
    ["Custom logo / brand graphic", "1 vector file", "2 vector files", "Full suite"],
    ["Brand questionnaire", true, true, true],
    ["Mood board", false, true, true],
    ["Storyboard / creative brief", false, "1-page brief", "Full visual storyboard"],
    ["Ad creative directions", "1 concept", "2 concepts", "3 concepts + hooks"],
    ["On-screen captions (subtitles)", false, true, true],
    ["Content calendar guide", false, false, true],
    ["Format", "9:16 or 16:9", "9:16 or 16:9", "9:16 or 16:9"],
    ["Revisions", "1 round", "2 rounds + 48-hr turnaround", "Unlimited + 24-hr turnaround"],
    ["Delivery", "5 business days", "5 business days", "Priority — 3 business days"],
  ],

  terms: {
    included: "Video ads are edited and export-ready in vertical (9:16) or horizontal (16:9). Images are high-resolution. Monthly Kit and Full Slate videos include on-screen captions. You receive full usage rights to delivered content upon full payment.",
    notIncluded: "Writing the text for your posts, account management, posting, paid ad setup, or ongoing strategy calls (the free intro call is separate). Content is produced with cinematic creative direction from @dvd.visuals95.",
    billing: "Monthly retainer, billed at the start of each cycle. The first month requires a 50% deposit to begin, with the balance due on delivery. No minimum term — cancel anytime before your next cycle is billed.",
  },

  /* ---------------------------------------------------------------
     PROCESS (5 steps)
     --------------------------------------------------------------- */
  process: [
    { title: "Brand & Style Intake", body: "You fill out a brand questionnaire — your customer, the feeling you want to leave, your competitors and your vision." },
    { title: "Mood Board & Creative Direction", body: "A visual direction deck — colors, references, aesthetic tone — built before a single frame is made. (Monthly Kit and Full Slate.)" },
    { title: "Storyboarding & Concept Development", body: "Every ad mapped scene by scene: the hook, the story arc, the visual style. You approve before production. (Monthly Kit gets a 1-page brief, Full Slate a full storyboard.)" },
    { title: "Production & Post-Production", body: "Video ads, product images and brand graphics are produced, edited and finished to the approved direction." },
    { title: "Final Delivery", body: "Everything lands in a ready-to-use folder. The files are yours — post when and where you want." },
  ],

  /* ---------------------------------------------------------------
     PORTFOLIO PROJECTS
     placeholder: true = demo entry, hidden when previewMode is false.
     To add a real project, copy one block, set placeholder: false, and
     fill it in. slug becomes the link: work/project/?p=your-slug
     video can be an .mp4 path or a YouTube/Vimeo embed URL.
     --------------------------------------------------------------- */
  projects: [
    {
      slug: "placeholder-product-launch",
      placeholder: true,
      title: "Product Launch Spot",
      client: "Client name",
      category: "Video Advertising",
      year: "",
      cover: "",
      previewVideo: "",
      overview: "Replace with a 2–3 sentence summary of the brief: who the brand is and what the content needed to do.",
      direction: "Replace with the creative direction — mood, references, why you chose this look.",
      approach: "Replace with how it was produced — shoot setup, edit approach, color, sound.",
      deliverables: ["Replace — e.g. 2 × 15 sec vertical ads", "Replace — e.g. 10 product images"],
      video: "",
      gallery: [],
      bts: [],
    },
    {
      slug: "placeholder-apparel-drop",
      placeholder: true,
      title: "Apparel Drop Campaign",
      client: "Client name",
      category: "Product Imagery",
      year: "",
      cover: "",
      previewVideo: "",
      overview: "Replace with the project summary.",
      direction: "Replace with the creative direction.",
      approach: "Replace with the production approach.",
      deliverables: ["Replace with real deliverables"],
      video: "",
      gallery: [],
      bts: [],
    },
    {
      slug: "placeholder-brand-identity",
      placeholder: true,
      title: "Brand Mark & Graphics",
      client: "Client name",
      category: "Brand Identity",
      year: "",
      cover: "",
      previewVideo: "",
      overview: "Replace with the project summary.",
      direction: "Replace with the creative direction.",
      approach: "Replace with the production approach.",
      deliverables: ["Replace with real deliverables"],
      video: "",
      gallery: [],
      bts: [],
    },
    {
      slug: "placeholder-social-series",
      placeholder: true,
      title: "Monthly Social Series",
      client: "Client name",
      category: "Social Content",
      year: "",
      cover: "",
      previewVideo: "",
      overview: "Replace with the project summary.",
      direction: "Replace with the creative direction.",
      approach: "Replace with the production approach.",
      deliverables: ["Replace with real deliverables"],
      video: "",
      gallery: [],
      bts: [],
    },
  ],

  /* ---------------------------------------------------------------
     INDUSTRIES (types of businesses that could benefit — NOT past clients)
     --------------------------------------------------------------- */
  industries: [
    "Restaurants & food brands", "Health & fitness", "Fashion & apparel",
    "E-commerce", "Musicians & artists", "Local businesses",
    "Personal brands", "Product-based businesses", "Entrepreneurs & startups",
  ],

  /* ---------------------------------------------------------------
     FAQ
     --------------------------------------------------------------- */
  faqs: [
    { q: "What types of businesses do you work with?", a: "Mostly small and growing brands that sell something people can see — products, apparel, food, services with a personality. If you need content that makes people feel something about your brand, it's probably a fit." },
    { q: "Do you work with clients outside Minnesota?", a: "Yes. DVD VISUALS is based in Saint Paul and works across the Twin Cities, and also takes on remote clients." },
    { q: "How much does a project cost?", a: "Monthly content packages start at $350/month (Drop), with Monthly Kit at $600/month and Full Slate at $1,100/month. One-time projects are quoted based on scope — send an inquiry with your budget range and I'll come back with options." },
    { q: "How long does production take?", a: "Drop and Monthly Kit deliveries land within 5 business days. Full Slate gets priority delivery within 3 business days. Revision requests are turned around in 48 hours on Monthly Kit and 24 hours on Full Slate." },
    { q: "What happens after I submit an inquiry?", a: "I review what you sent and reply to talk through your brand and goals. If it's a fit, you'll get a brand questionnaire to start the intake process. On Monthly Kit and Full Slate, a mood board and storyboard come next, before anything is produced." },
    { q: "Can I hire you for a one-time project?", a: "Yes. Choose \"One-time project\" on the inquiry form and describe what you need." },
    { q: "Do you offer monthly content packages?", a: "Yes — three tiers: Drop, Monthly Kit and Full Slate. They're billed as a monthly retainer at the start of each cycle, and the first month requires a 50% deposit to begin, with the balance due on delivery." },
    { q: "Do I own the finished content?", a: "Yes. You receive full usage rights to the delivered content once it's paid in full. Post it when and where you want." },
    { q: "Is there a minimum commitment?", a: "No. Packages are month to month. Cancel anytime before your next cycle is billed." },
    { q: "Can I provide my own footage?", a: "Yes. Send what you have and I can edit, color and build ads from it, or mix it with new shots and images. Mention it in your inquiry." },
    { q: "Do you manage social media accounts?", a: "No. Account management, posting and paid ad setup aren't included. You get ready-to-post files and you stay in control of your accounts." },
    { q: "Can you create content remotely?", a: "Yes, remote clients are welcome. The intake, mood board and storyboard steps all work remotely." },
    { q: "How do revisions work?", a: "Drop includes 1 round of revisions and Monthly Kit includes 2 rounds with a 48-hour turnaround. Full Slate includes unlimited revisions within the approved storyboard during your billing cycle, with a 24-hour turnaround." },
  ],

  /* ---------------------------------------------------------------
     FORM OPTIONS
     --------------------------------------------------------------- */
  budgets: ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000+", "Not sure yet"],
  timelines: ["As soon as possible", "Within 2 weeks", "Within a month", "1–3 months", "Flexible"],
  referralSources: ["Instagram", "TikTok", "Google search", "Referral / word of mouth", "Saw your work somewhere", "Other"],
};
