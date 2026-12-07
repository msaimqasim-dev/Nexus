import { company, companyTitle, differentiators } from "./business";
import { marketSegments } from "./projects";

/**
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
    photo("service-partnerships", 5921653, "Two colleagues reviewing large plans at a table", "RDNE Stock project", "50% 38%"),
    photo("service-sales", 8292816, "A woman gestures towards the entrance during a property viewing", "RDNE Stock project", "50% 30%"),
    {
      src: "/images/editorial/digital-marketing.webp",
      alt: "A person working on a digital campaign at a computer",
      credit: "Mikael Blomkvist / Pexels",
      sourceUrl: "https://www.pexels.com/photo/back-view-shot-of-a-person-working-on-his-computer-6476373/",
      licenseUrl: "https://www.pexels.com/license/",
    },
    photo("service-investment", 7641870, "A real estate agent discusses floor plans with a client", "Alena Darmel", "50% 38%"),
  ],
  split: [
    photo("split-exterior", 14686150, "Modern home with dark cladding and broad windows behind a garden hedge", "Iryna Varanovich", "50% 52%"),
    photo("split-interior", 34277650, "Double-height living room with tall windows and warm neutral seating", "Alef Morais", "50% 50%"),
  ],
  values: [
    photo("why-clarity", 7642020, "Two people sitting together and reviewing documents", "Alena Darmel"),
    photo("why-informed", 7642113, "A person pointing to details on an architectural floor plan", "Alena Darmel"),
    photo("why-relationships", 7937691, "A house key being handed from one person to another", "Pavel Danilyuk"),
  ],
  footer: photo("footer-villa", 30781823, "Illuminated modern villa and swimming pool at twilight", "aksinfo7 universe", "50% 50%"),
};

export { services } from "./business";

export const site = {
  name: "Nexus Real Estate Partner",
  shortName: "Nexus",
  descriptor: "REAL ESTATE MARKETING & SALES",
  slogan: "Building Futures, Securing Legacies.",
  location: "Pakistan",
  description: "Nexus Real Estate Partner helps residential and commercial developers across Pakistan with strategic project marketing, professional sales management and targeted digital campaigns.",
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],
  navCta: { label: "Let's Talk", href: "/contact#consultation" },
};

export const hero = {
  eyebrow: "YOUR REAL ESTATE MARKETING & SALES PARTNER",
  lines: ["Building Partnerships.", "Creating Opportunities."],
  description: "Nexus helps residential and commercial real estate developers reach the right audiences through strategic marketing, professional sales management and targeted digital campaigns across Pakistan.",
  primaryCta: { label: "View Projects", href: "/projects" },
  secondaryCta: site.navCta,
  categories: [
    { title: "Residential", detail: "Housing Societies", href: "/projects#residential-housing-societies" },
    { title: "Commercial", detail: "Projects & Spaces", href: "/projects#commercial-projects" },
    { title: "Marketing", detail: "Sales & Campaigns", href: "/services#core-services" },
  ],
  note: "Building Better Together.",
};

export const about = {
  eyebrow: "ABOUT NEXUS",
  title: companyTitle,
  paragraphs: [
    "Nexus Real Estate Partner helps residential and commercial property developers achieve their business goals through strategic project marketing, digital advertising, lead generation and professional sales operations.",
    company.story[2],
  ],
  button: { label: "Discover Nexus", href: "/about" },
};

export const typoSolutions = {
  lines: [
    { text: "YOUR VISION." },
    { text: "OUR STRATEGY.", imageAfter: true },
    { text: "SHARED SUCCESS." },
  ],
  mobileText: "Marketing and sales support for real estate projects across Pakistan.",
};

export const showcase = marketSegments.map((segment, index) => ({
  ...segment,
  image: [images.showcase[0], images.showcase[3], images.showcase[2], images.showcase[1]][index],
  cta: "View Segment",
  href: `/projects#${segment.id}`,
}));

export const consultation = {
  eyebrow: "LET'S CONNECT",
  title: "Your Next Successful Real\u00a0Estate Partnership Starts Here.",
  description: "Have a real estate project to promote? Looking for a professional marketing and sales partner? Let's discuss your project and explore how we can grow together.",
  previewNote: "This is a preview. The form does not send or save inquiries.",
  previewNotice: "This is a design preview. The form did not send your inquiry or save the details you entered.",
  faqs: [
    { question: "What services does Nexus provide?", answer: "Nexus provides project marketing, sales management, digital marketing, and branding and promotion for residential and commercial real estate projects." },
    { question: "Who does Nexus work with?", answer: "We work with real estate developers, housing societies, commercial project owners and potential business partners." },
    { question: "Does Nexus operate across Pakistan?", answer: "Yes. Nexus serves real estate projects across Pakistan, with its office located in Sahiwal, Punjab." },
    { question: "Does Nexus manage customer inquiries and sales follow-ups?", answer: "Yes. Our sales management approach includes lead handling, qualification, professional follow-ups, customer relationship management, site visits and booking coordination." },
    { question: "Can developers discuss exclusive marketing partnerships?", answer: "Yes. Nexus is open to exclusive marketing partnerships for selected projects, subject to mutually agreed terms and responsibilities." },
    { question: "How can I discuss a project with Nexus?", answer: "Contact our team by phone, WhatsApp or email to discuss your project and marketing requirements." },
  ],
};

export const whyUs = {
  eyebrow: "WHY CHOOSE NEXUS",
  title: "A Partnership Built Around Your Project.",
  button: { label: "Why Nexus", href: "/about#why-choose-nexus" },
  values: [
    { ...differentiators[0], image: images.values[1] },
    { ...differentiators[2], image: images.values[0] },
    { ...differentiators[6], image: images.values[2] },
  ],
};

export const footer = {
  ctaEyebrow: "READY WHEN YOU ARE",
  ctaTitle: "Let's Build Your Next Successful Partnership.",
  ctaPrimary: site.navCta,
  ctaSecondary: hero.primaryCta,
  description: "Your trusted real estate marketing and sales partner, supporting residential and commercial projects across Pakistan.",
  contactCta: site.navCta,
  contactNote: "Residential · Commercial · Mixed-use",
  columns: { explore: "Explore", services: "Services", connect: "Connect" },
  tagline: "Project Marketing · Sales Management · Digital Marketing · Branding",
  copyright: `© ${new Date().getFullYear()} Nexus Real Estate Partner. All rights reserved.`,
};
