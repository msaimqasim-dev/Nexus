/**
 * Homepage design-preview content.
 * All copy is provisional until Nexus supplies finalised information.
 * No imagery below represents a Nexus listing, development or project.
 * Pexels photographs use the Pexels License (https://www.pexels.com/license/).
 * The subdivision photograph uses the Pixabay Content License (https://pixabay.com/service/license-summary/).
 */

export type ImageAsset = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  licenseUrl?: string;
  position?: string;
};

const photo = (file: string, id: number, alt: string, credit: string, position?: string): ImageAsset => ({
  src: `/images/${file}.webp`,
  alt,
  credit: `${credit} / Pexels`,
  sourceUrl: `https://www.pexels.com/photo/${id}/`,
  ...(position ? { position } : {}),
});

export const images = {
  hero: photo("hero-villa", 7031594, "Modern villa with a central entrance, green lawn and low front fence", "Max Vakhtbovych", "50% 51%"),
  about: photo("about-facade", 23947751, "Dark contemporary house facade with tall grid windows", "Mohib Ijaz", "50% 47%"),
  typoSolutions: photo("inline-residential", 7937283, "Aerial view of a residential neighbourhood beside a winding waterway", "Pavel Danilyuk"),
  typoProperties: photo("inline-aerial", 6875496, "Aerial perspective of a planned residential neighbourhood", "Quang Nguyen Vinh"),
  showcase: [
    {
      src: "/images/plots-aerial.webp",
      alt: "Cleared rural building lots divided by erosion-control fencing",
      credit: "16081684 / Pixabay",
      sourceUrl: "https://pixabay.com/photos/subdivision-lots-5216093/",
      licenseUrl: "https://pixabay.com/service/license-summary/",
      position: "50% 50%",
    },
    photo("villas-garden", 8134845, "Modern house with a paved driveway and landscaped garden", "Max Vakhtbovych", "50% 50%"),
    photo("apartments-facade", 31656146, "Apartment block with stacked balconies and orange accents", "SHOX ART", "50% 46%"),
    photo("commercial-plaza", 33956380, "Shopping centre with a glass clock tower and paved plaza", "女子 正真", "50% 50%"),
  ],
  services: [
    photo("service-sales", 8292816, "A woman gestures towards the entrance during a property viewing", "RDNE Stock project", "50% 30%"),
    photo("service-investment", 7641870, "A real estate agent discusses floor plans with a client", "Alena Darmel", "50% 38%"),
    photo("service-advisory", 8292839, "People working through figures with a calculator at a table", "RDNE Stock project"),
    photo("service-partnerships", 5921653, "Two colleagues reviewing large plans at a table", "RDNE Stock project", "50% 38%"),
  ],
  perspectives: [
    photo("listing-apartments", 29174530, "Contemporary apartment facade with deep balconies and neutral cladding", "SHOX ART", "49% 52%"),
    photo("listing-villas", 8134821, "Modern family home with a wide entrance and landscaped grounds", "Max Vakhtbovych", "50% 52%"),
    photo("listing-commercial", 5463564, "Warm-toned modern commercial building and glass facade", "Brett Sayles", "50% 48%"),
  ],
  split: [
    photo("split-exterior", 14686150, "Modern home with dark cladding and broad windows behind a garden hedge", "Iryna Varanovich", "50% 52%"),
    photo("split-interior", 34277650, "Double-height living room with tall windows and warm neutral seating", "Alef Morais", "50% 50%"),
  ],
  audience: [
    photo("audience-buyers", 31737859, "Illuminated home surrounded by landscaped greenery", "Sharath G.", "50% 50%"),
    photo("audience-investors", 7679480, "Brick commercial building photographed in evening light", "incusion", "50% 55%"),
    photo("audience-developers", 6615036, "Architectural plans and scale studies on a design desk", "Tima Miroshnichenko", "50% 50%"),
  ],
  values: [
    photo("why-clarity", 7642020, "Two people sitting together and reviewing documents", "Alena Darmel"),
    photo("why-informed", 7642113, "A person pointing to details on an architectural floor plan", "Alena Darmel"),
    photo("why-relationships", 7937691, "A house key being handed from one person to another", "Pavel Danilyuk"),
  ],
  footer: photo("footer-villa", 30781823, "Illuminated modern villa and swimming pool at twilight", "aksinfo7 universe", "50% 50%"),
};

export const site = {
  name: "Nexus Real Estate Partner",
  shortName: "Nexus",
  descriptor: "REAL ESTATE PARTNER",
  slogan: "Building Futures, Securing Legacies.",
  location: "Multan, Pakistan",
  description:
    "Nexus Real Estate Partner offers property sales, marketing and advice for buyers and investors in Multan. Building Futures, Securing Legacies.",
  nav: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Properties", href: "#properties" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#consultation" },
  ],
  navCta: { label: "Book a Consultation", href: "#consultation" },
};

export const hero = {
  eyebrow: "YOUR REAL ESTATE PARTNER IN MULTAN",
  lines: ["Building Futures,", "Securing Legacies."],
  description:
    "Explore homes, plots and commercial property in Multan, whether you're buying for yourself or investing.",
  primaryCta: { label: "Explore Properties", href: "#properties" },
  secondaryCta: { label: "Book a Consultation", href: "#consultation" },
  categories: [
    { title: "Residential", detail: "Plots & Homes", href: "#properties" },
    { title: "Commercial", detail: "Business Spaces", href: "#properties" },
    { title: "Investment", detail: "Property Opportunities", href: "#services" },
  ],
  note: "From a first home to a place for your business, start by getting to know your options.",
};

export const about = {
  eyebrow: "ABOUT NEXUS",
  title: "Your Partner in Every Property Decision.",
  text: "We're a real estate team based in Multan. We work with buyers, investors and developers who want to understand their options, prepare a property for sale or plan a project launch.",
  button: { label: "Our Approach", href: "#why-nexus" },
};

export const typoSolutions = {
  lines: [
    { text: "REAL ESTATE" },
    { text: "OPPORTUNITIES", imageAfter: true },
    { text: "BUILT AROUND YOU" },
  ],
  mobileText: "Compare plots, homes, apartments and business spaces.",
};

export const showcase = [
  {
    title: "Residential Plots",
    text: "Look at where the plot is, how you reach it and how the neighbourhood is developing.",
    cta: "Start a conversation",
    href: "#consultation",
  },
  {
    title: "Villas & Homes",
    text: "Compare ready homes and homes still being built by layout, price and neighbourhood.",
    cta: "Start a conversation",
    href: "#consultation",
  },
  {
    title: "Apartments",
    text: "Check the apartment layout, the condition of the building and what's within easy reach.",
    cta: "Start a conversation",
    href: "#consultation",
  },
  {
    title: "Commercial Properties",
    text: "Consider how easy it is for customers to find and reach a shop, office or other business space.",
    cta: "Start a conversation",
    href: "#consultation",
  },
];

/** Retained for a future inner page (not rendered on the homepage). */
export const statement =
  "Real estate is more than property. It’s about the future you build and the legacy you leave behind.";

export const services = {
  eyebrow: "WHAT WE DO",
  title: "Real Estate Solutions for Every Ambition.",
  link: { label: "Let's Talk", href: "#consultation" },
  cardCta: "Enquire Now",
  items: [
    {
      title: "Property Sales & Marketing",
      label: "01 / SALES",
      text: "If you're selling a home or commercial space, we can discuss how to present it to potential buyers.",
    },
    {
      title: "Property Consultancy",
      label: "02 / CONSULTANCY",
      text: "Talk through your options and the questions worth asking before you buy or sell a property.",
    },
    {
      title: "Investment Guidance",
      label: "03 / INVESTMENT",
      text: "Discuss your budget, preferred areas and how long you plan to hold a property before investing.",
    },
    {
      title: "Project Marketing",
      label: "04 / DEVELOPERS",
      text: "For developers preparing a launch, we can discuss who the project is for and how to introduce it.",
    },
  ],
};

/** Retained for a future inner page (not rendered on the homepage). */
export const typoProperties = {
  lines: [
    { text: "EXPLORE", imageAfter: true },
    { text: "PROPERTY" },
    { text: "POSSIBILITIES" },
  ],
  mobileText: "A starting point for the property conversation ahead.",
};

/** Retained for a future inner page. Editorial categories only — photography is illustrative, not inventory. */
export const perspectives = [
  {
    id: "apartments",
    number: "01",
    category: "APARTMENTS",
    title: "Contemporary Apartment Living",
    description:
      "An urban way of living, shaped by the details that matter every day — considered spaces, useful amenities and a location that fits your routine.",
    details: [
      { label: "PROPERTY TYPE", value: "Residential" },
      { label: "EXPLORE", value: "Apartment living" },
      { label: "CONSIDER", value: "Layout & location" },
      { label: "PERSPECTIVE", value: "Everyday ease" },
    ],
    button: { label: "Enquire Now", href: "#consultation" },
  },
  {
    id: "homes-plots",
    number: "02",
    category: "HOMES & PLOTS",
    title: "Premium Homes & Residential Plots",
    description:
      "From a place to put down roots to the freedom to build, explore residential possibilities around the way you want to live.",
    details: [
      { label: "PROPERTY TYPE", value: "Residential" },
      { label: "EXPLORE", value: "Homes & plots" },
      { label: "CONSIDER", value: "Space & setting" },
      { label: "PERSPECTIVE", value: "Future living" },
    ],
    button: { label: "Enquire Now", href: "#consultation" },
  },
  {
    id: "commercial",
    number: "03",
    category: "COMMERCIAL",
    title: "Commercial & Business Spaces",
    description:
      "Think beyond square footage. Explore the role that access, visibility and the right surroundings play in a business space.",
    details: [
      { label: "PROPERTY TYPE", value: "Commercial" },
      { label: "EXPLORE", value: "Retail & offices" },
      { label: "CONSIDER", value: "Access & visibility" },
      { label: "PERSPECTIVE", value: "Business needs" },
    ],
    button: { label: "Enquire Now", href: "#consultation" },
  },
];

export const consultation = {
  eyebrow: "START THE CONVERSATION",
  title: "Your Next Property Decision Starts Here.",
  description:
    "Tell us what you have in mind and ask us about buying, selling, investing or launching a project.",
  previewNote: "This is a preview. The form does not send or save enquiries.",
  previewNotice: "This is a design preview. The form did not send your enquiry or save the details you entered.",
  interests: ["Buying a home", "Selling a property", "Residential plots", "Commercial property", "Property investment", "Project marketing", "Something else"],
  /** FAQ content retained for a future inner page (see components/sections/Faq.tsx). */
  faqs: [
    {
      question: "How should I begin my property search?",
      answer:
        "Start with what matters most to you: your purpose, preferred area, budget range and timing. These details make it easier to compare the property types that could fit your plans.",
    },
    {
      question: "What should I consider before investing in property?",
      answer:
        "Think about your investment horizon, the location, ongoing costs and your tolerance for risk. Always review relevant documents and seek independent legal and financial advice before making a commitment.",
    },
    {
      question: "Can you help me explore residential and commercial property?",
      answer:
        "The website is designed to cover both residential and commercial interests. Final service details and available opportunities will be confirmed with Nexus before launch.",
    },
    {
      question: "What can I expect from a first conversation?",
      answer:
        "A first conversation is an opportunity to explain what you have in mind and ask questions. Any next steps should be based on your priorities and the information available at that time.",
    },
  ],
};

/** Retained for a future inner page (not rendered on the homepage). */
export const audience = {
  eyebrow: "WHO WE'RE HERE FOR",
  title: "Built Around Your Property Goals.",
  cards: [
    {
      name: "Property Buyers",
      role: "A PLACE TO CALL YOURS",
      text: "Looking for a home, apartment or plot? Begin with the kind of place — and life — you want to create.",
      cta: "Explore opportunities",
    },
    {
      name: "Real Estate Investors",
      role: "THINK LONG TERM",
      text: "From residential to commercial property, consider opportunities in the context of your own goals and time horizon.",
      cta: "Explore opportunities",
    },
    {
      name: "Property Developers",
      role: "GROW THROUGH PARTNERSHIP",
      text: "Share the vision behind your development and explore a thoughtful approach to marketing and positioning.",
      cta: "Start a conversation",
    },
  ],
};

export const whyUs = {
  eyebrow: "THE NEXUS APPROACH",
  title: "A Partnership Built Around Your Future.",
  button: { label: "Start a Conversation", href: "#consultation" },
  values: [
    {
      label: "COMMUNICATION",
      title: "Clear Communication",
      text: "We talk through prices, paperwork and the steps involved, using terms that are easy to understand.",
    },
    {
      label: "INSIGHT",
      title: "Informed Property Decisions",
      text: "We look at the property and the surrounding area to see how well they fit your plans.",
    },
    {
      label: "PARTNERSHIP",
      title: "Long-Term Relationships",
      text: "A good working relationship starts with listening and leaves room for your plans to change over time.",
    },
  ],
};

export const footer = {
  ctaEyebrow: "READY WHEN YOU ARE",
  ctaTitle: "Let's Build Your Next Chapter.",
  ctaPrimary: { label: "Book a Consultation", href: "#consultation" },
  ctaSecondary: { label: "Explore Properties", href: "#properties" },
  description: "Local property advice for buyers, sellers and investors in Multan.",
  contactCta: { label: "Start a property conversation", href: "#consultation" },
  contactNote: "Residential · Commercial · Investment",
  connectConsultation: "Consultation",
  columns: {
    explore: "Explore",
    properties: "Properties",
    connect: "Connect",
  },
  tagline: "Sales · Marketing · Consultancy · Investment",
  copyright: `© ${new Date().getFullYear()} Nexus Real Estate Partner. All rights reserved.`,
};
