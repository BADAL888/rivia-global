export interface FeaturePoint {
  code: string;
  title: string;
  description: string;
}

export interface QualityStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export const HOME_DATA = {
  hero: {
    headline: 'Rooted in India.\nReaching the World.',
    subheadline:
      'Premium Indian Makhana, sourced with care and prepared for global markets.',
    primaryCta: { label: 'Explore Our Products', to: '/products' },
    secondaryCta: { label: 'Request a Quote', to: '/contact' },
    flowers: {
      hanging: {
        src: '/images/flower-hanging.png',
        alt: 'Hanging purple Euryale ferox blossom with dewdrops',
      },
      top: {
        src: '/images/flower-top.png',
        alt: 'Blooming purple Euryale ferox flower overhead view',
      },
      upright: {
        src: '/images/flower-upright.png',
        alt: 'Upright Euryale ferox lotus flower on thorny stem',
      },
      star: {
        src: '/images/flower-star.png',
        alt: 'Symmetrical top blossom of spiky purple Euryale ferox lotus with dewdrops',
      },
      profile: {
        src: '/images/flower-profile.png',
        alt: 'Side profile of purple Euryale ferox lotus flower with thorny green stem',
      },
      bloom: {
        src: '/images/flower-bloom.png',
        alt: 'Three-quarter bloom of purple Euryale ferox lotus covered in morning dew',
      },
    },
    mediaGallery: {
      premium: {
        src: '/images/makhana-premium.png',
        alt: 'Premium Indian Makhana export lot, white kernels in premium packaging',
      },
      bulk: {
        src: '/images/makhana-bulk.png',
        alt: 'Bulk export cartons of Indian Makhana for international distribution',
      },
      retail: {
        src: '/images/makhana-retail.png',
        alt: 'Retail ready Makhana packs for global supermarket shelves',
      },
    },
  },
  intro: {
    eyebrow: 'INDIAN MAKHANA EXPORT',
    title: 'Pure Bihar harvest prepared for international food trade',
    body: 'Rivia Global connects traditional wetland growers in Bihar, India with international importers, food distributors, wholesalers, and snack brands seeking consistent, cleanly graded Euryale ferox kernels.',
  },
  whyChoose: {
    eyebrow: 'WHY RIVIA GLOBAL',
    title: 'Focused sourcing with transparent buyer coordination',
    items: [
      {
        code: '01',
        title: 'Direct Bihar Sourcing',
        description:
          'Procurement grounded in Bihar wetland cultivating regions where Makhana has been harvested and popped for generations.',
      },
      {
        code: '02',
        title: 'Clear Suta Grading',
        description:
          'Dedicated sorting across 5 Suta, 6 Suta, and 6+ Suta profiles so buyers match kernel size cleanly to their product line.',
      },
      {
        code: '03',
        title: 'Hygienic Preparation',
        description:
          'Controlled cleaning, moisture checks, and protective packing handled carefully prior to export dispatch.',
      },
      {
        code: '04',
        title: 'Flexible Commercial Dialogue',
        description:
          'Responsive communication on grade availability, packaging formats, and buyer specific documentation needs.',
      },
    ] satisfies FeaturePoint[],
  },
  heritageStory: {
    eyebrow: 'BIHAR HERITAGE',
    revealText:
      'From the quiet lotus wetlands of Bihar to global pantries, every kernel carries patience, family stewardship, and honest craft.',
    caption:
      'Guided by family agricultural roots and a respectful commitment to the communities who cultivate Euryale ferox.',
    image: '/images/bihar-sourcing.jpg',
    imageAlt: 'Traditional lotus pond wetland landscape in Bihar, India at soft morning light',
  },
  productionGallery: {
    eyebrow: 'OUR PRODUCTION',
    title: 'From Bihar wetlands to freshly popped harvest',
    subtitle:
      'Authentic field and roasting craft in Bihar, where raw Euryale ferox seeds are harvested, sun dried, and hand popped before export grading.',
    items: [
      {
        step: '01',
        stage: 'Pond Seed Harvest',
        title: 'Raw & dried Euryale ferox seeds',
        description:
          'Mature seeds gathered directly from Bihar lotus ponds and prepared for traditional drying prior to roasting.',
        image: '/images/production-seeds.jpg',
        alt: 'Two hands holding raw reddish and dried black Euryale ferox Makhana seeds beside a Bihar lotus pond',
      },
      {
        step: '02',
        stage: 'Traditional Popping',
        title: 'Freshly popped harvest batches',
        description:
          'Skilled roasting transforms dried kernels into crisp, naturally ivory popped Makhana ready for sorting.',
        image: '/images/production-harvest.jpg',
        alt: 'Hand holding freshly popped white Makhana kernels in front of a large Bihar harvest pile',
      },
      {
        step: '03',
        stage: 'Hand Selection',
        title: 'Woven basket lot inspection',
        description:
          'Popped batches are inspected by hand over woven baskets before sieve grading into 5 Suta, 6 Suta, and 6+ Suta lots.',
        image: '/images/production-basket.jpg',
        alt: 'Hand holding popped Makhana kernels over a traditional woven basket filled with freshly popped fox nuts',
      },
    ],
  },
  qualityPreview: {
    eyebrow: 'QUALITY ASSURANCE',
    title: 'Every lot reviewed before it leaves Bihar',
    body: 'Our handling process focuses on clean selection, low debris, sensory freshness, and protective moisture barrier packing tailored to long distance ocean or air transit.',
    ctaLabel: 'Explore Quality Protocol',
    ctaTo: '/quality',
    image: '/images/quality-inspection.jpg',
    imageAlt: 'Hygienic quality sorting and inspection of white popped Makhana kernels',
  },
  exportPreview: {
    eyebrow: 'EXPORT & GLOBAL MARKETS',
    title: 'Structured readiness for international buyers',
    body: 'Whether you import bulk raw kernels for seasoning or source retail ready packs for distribution, we coordinate clearly from initial grade sampling through export paperwork.',
    ctaLabel: 'View Export Capabilities',
    ctaTo: '/markets',
    image: '/images/export-packaging.jpg',
    imageAlt: 'Clean bulk export cartons prepared for international Makhana trade',
  },
  commitmentToCare: {
    eyebrow: 'OUR COMMITMENT TO CARE',
    percentage: '7%',
    percentageLabel: 'OF EARNINGS',
    headline: '7% of Our Earnings Dedicated to Giving Back.',
    body: 'Grounded in gratitude for our heritage and community, Rivia Global dedicates 7% of its earnings toward two causes close to our values.',
    causes: [
      {
        code: '01',
        title: "Children's Welfare",
        description:
          "Supporting children's education, wellbeing, and brighter futures.",
        image: '/images/care-children.jpg',
        alt: 'Young Indian schoolchildren reading notebooks together in a sunlit courtyard classroom',
      },
      {
        code: '02',
        title: 'Cow Welfare',
        description:
          'Supporting cow shelters, nourishment, and compassionate care.',
        image: '/images/care-cows.jpg',
        alt: 'Gentle white Indian cows resting and fed fresh green fodder in a sunlit sanctuary shelter',
      },
    ],
  },
} as const;

export const ABOUT_DATA = {
  hero: {
    eyebrow: 'ABOUT RIVIA GLOBAL',
    title: 'Grounded in Bihar heritage. Built for global trade.',
    subtitle:
      'An agricultural export enterprise shaped by family respect for Indian lotus seed cultivation and clear commercial reliability.',
  },
  ourStory: {
    eyebrow: 'OUR STORY',
    title: 'Bringing authentic Indian Makhana to discerning international tables',
    paragraphs: [
      'Rivia Global began with a straightforward purpose: to represent Indian Makhana in international markets with honesty, clean grading, and dependable communication.',
      'Across global retail and food manufacturing, demand for plant based, popped lotus seed snacks continues to expand. Yet international buyers often face fragmented sourcing and inconsistent grading. Rivia Global bridges that gap directly from Bihar.',
    ],
  },
  legacy: {
    eyebrow: 'FAMILY ROOTS',
    title: "Inspired by a grandfather's enduring stewardship",
    paragraphs: [
      'Our appreciation for agricultural integrity traces back to our grandfather, whose quiet respect for soil, seasonal patience, and fair dealing shaped how our family views trade.',
      'Rather than treating harvest produce as an anonymous commodity, that legacy guides us to honour both the growers who labour in wetland ponds and the international buyers who trust our word.',
    ],
    image: '/images/bihar-sourcing.jpg',
    imageAlt: 'Calm Bihar lotus wetlands reflecting family agricultural heritage',
  },
  biharRoots: {
    eyebrow: 'ROOTS IN BIHAR',
    title: 'Sourced where Makhana craft belongs',
    body: 'Bihar stands at the heart of Indian Makhana cultivation. Growing and popping Euryale ferox demands patient wetland harvesting, sun drying, and skilled roasting. Working close to this region keeps our sorting aligned with authentic harvest conditions.',
  },
  philosophy: {
    eyebrow: 'BUSINESS PHILOSOPHY',
    title: 'Clarity over exaggeration',
    items: [
      {
        code: '01',
        title: 'Honest Specification',
        description:
          'We describe every grade realistically and confirm exact lot availability before any order commitment.',
      },
      {
        code: '02',
        title: 'Consistent Selection',
        description:
          'Uniform size grading and visual cleaning protect your brand reputation on arrival.',
      },
      {
        code: '03',
        title: 'Long Term Alignment',
        description:
          'We focus on steady, transparent buyer relationships built one consignment at a time.',
      },
    ] satisfies FeaturePoint[],
  },
  missionVision: {
    missionTitle: 'Our Mission',
    missionBody:
      'To supply cleanly graded, hygienically packed Indian Makhana from Bihar with responsive service and transparent specification for international food businesses.',
    visionTitle: 'Our Vision',
    visionBody:
      'To stand as a trusted global ambassador for Bihar Makhana, connecting rural wetland harvests with modern snack makers and retail shelves worldwide.',
  },
  commitment: {
    eyebrow: 'COMMITMENT TO BUYERS',
    title: 'What every partner can expect from our export desk',
    points: [
      'Prompt, direct communication on grade availability and sample coordination',
      'Transparent discussion of packaging formats and private labelling feasibility',
      'Dedicated attention to moisture protection and clean export presentation',
      'Organized coordination on commercial invoices, packing lists, and buyer requested export paperwork',
    ],
  },
} as const;

export const QUALITY_DATA = {
  hero: {
    eyebrow: 'QUALITY ASSURANCE',
    title: 'Disciplined care from pond harvest to export seal',
    subtitle:
      'A transparent, six stage handling workflow designed to protect crunch, colour, and cleanliness across international transit.',
  },
  intro: {
    title: 'Quality built into selection and packing',
    body: 'Popped Makhana absorbs ambient humidity easily if mishandled. Our process concentrates on careful sourcing, visual and sieve sorting, hygienic handling, moisture vigilance, and protective packaging with disciplined attention to clean selection and transit readiness.',
    image: '/images/quality-inspection.jpg',
    imageAlt: 'Quality inspection of natural white Makhana kernels on stainless table',
  },
  stages: [
    {
      step: '01',
      title: 'Quality Focused Sourcing & Selection',
      summary: 'Selecting clean raw popped batches directly from Bihar growing belts.',
      detail:
        'Each procured lot is reviewed for clean natural ivory colour, sound popping expansion, and minimal burnt or undersized kernels prior to grading.',
    },
    {
      step: '02',
      title: 'Processing & Hygienic Handling',
      summary: 'Clean sorting across 5 Suta, 6 Suta, and 6+ Suta profiles.',
      detail:
        'Kernels are sieved and hand inspected in hygienic handling zones to separate dark husk fragments, broken bits, and foreign matter.',
    },
    {
      step: '03',
      title: 'Moisture & Product Quality Monitoring',
      summary: 'Maintaining crisp texture before sealing.',
      detail:
        'Popped kernels are checked for tactile crispness and moisture readiness prior to sealing so batches retain crunch through transit.',
    },
    {
      step: '04',
      title: 'Packaging Standards',
      summary: 'Protective food grade barrier packing.',
      detail:
        'Sorted lots are sealed inside moisture barrier inner liners and sturdy master cartons tailored for container or air cargo handling.',
    },
    {
      step: '05',
      title: 'Product Consistency',
      summary: 'Batch aligned grading for repeat orders.',
      detail:
        'Representative lot checks help maintain uniform kernel appearance across shipments for snack manufacturers and retail packers.',
    },
    {
      step: '06',
      title: 'Documentation & Buyer Coordination',
      summary: 'Clear pre dispatch records and specification alignment.',
      detail:
        'Every shipment is supported with commercial documentation aligned to the importing buyer and destination authority requirements.',
    },
  ] satisfies QualityStage[],
} as const;

export const MARKETS_DATA = {
  hero: {
    eyebrow: 'EXPORT & GLOBAL MARKETS',
    title: 'Prepared for international importers, wholesalers, and food brands',
    subtitle:
      'Flexible bulk supply coordination, buyer specified packaging, and responsive export desk communication from Bihar, India.',
  },
  intro: {
    title: 'Serving diverse commercial buyers worldwide',
    body: 'Whether you manufacture flavoured snacks, distribute bulk dry foods, or curate retail private labels, Rivia Global structures supply discussions around your exact grade, packing format, and port requirements.',
    image: '/images/export-packaging.jpg',
    imageAlt: 'Export ready cartons stacked cleanly for international dispatch',
  },
  capabilities: [
    {
      code: '01',
      title: 'Bulk Supply Capabilities',
      description:
        'Prepared shipments for importers, wholesalers, and snack processors across 5 Suta, 6 Suta, and 6+ Suta grades, subject to harvest availability.',
    },
    {
      code: '02',
      title: 'Packaging Options',
      description:
        'Food grade bulk poly lined export cartons and custom inner pack weights discussed directly against your distribution workflow.',
    },
    {
      code: '03',
      title: 'Buyer Specific Specifications',
      description:
        'Grade selection, packing unit weight, carton labelling, and palletization preferences reviewed collaboratively prior to confirmation.',
    },
    {
      code: '04',
      title: 'Export Documentation & Coordination',
      description:
        'Organized support for commercial invoices, packing lists, certificates of origin, and destination specific compliance paperwork requested by the buyer.',
    },
  ] satisfies FeaturePoint[],
  aspirations: {
    eyebrow: 'GLOBAL OUTLOOK',
    title: 'Growing thoughtfully across international snack markets',
    body: 'Rivia Global welcomes enquiries from established food importers as well as emerging specialty brands introducing Indian Makhana to new consumers. Share your destination port and volume expectations so our export desk can respond with practical options.',
  },
} as const;

export const CONTACT_DATA = {
  hero: {
    eyebrow: 'CONTACT US',
    title: 'Start a direct export conversation',
    subtitle:
      'Share your preferred Makhana grade, destination port, and packaging needs. Our export desk responds directly with availability and next steps.',
  },
} as const;

export const PRIVACY_DATA = {
  hero: {
    eyebrow: 'PRIVACY POLICY',
    title: 'How Rivia Global handles buyer enquiry information',
    subtitle:
      'Transparent handling of business contact details submitted through our export enquiry desk.',
  },
  sections: [
    {
      heading: 'Information We Collect',
      body: 'When you submit an export enquiry on Rivia Global, we collect the business contact details and order requirement fields you voluntarily provide, including your name, company name, business email, phone or WhatsApp contact, country, optional destination port, preferred Makhana grade, quantity notes, packaging preferences, and message.',
    },
    {
      heading: 'How We Use Your Information',
      body: 'Submitted details are used solely to review your commercial enquiry, respond regarding grade availability, coordinate sample or specification discussions, and prepare export quotations.',
    },
    {
      heading: 'Data Sharing & Retention',
      body: 'Rivia Global does not sell or rent buyer contact details to third party marketers. Enquiry emails are transmitted through our configured transactional email provider (Resend) via our Cloudflare Pages API solely to deliver your request to our export desk at exports@riviaglobal.com.',
    },
    {
      heading: 'Contact Regarding Your Data',
      body: 'To request updates or deletion of enquiry records you have submitted, email our export desk directly at exports@riviaglobal.com.',
    },
  ],
} as const;
