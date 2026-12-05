import { images, services, showcase, site, type ImageAsset } from "@/content/site";

const pexelsLicense = "https://www.pexels.com/license/";

const islamabadTower: ImageAsset = {
  src: "/images/editorial/islamabad-tower.webp",
  alt: "A modern skyscraper seen from street level in Islamabad, Pakistan",
  credit: "Salman Rafique / Pexels",
  sourceUrl: "https://www.pexels.com/photo/tall-modern-skyscraper-in-islamabad-pakistan-39989091/",
  licenseUrl: pexelsLicense,
  position: "50% 42%",
};

const islamabadAtDusk: ImageAsset = {
  src: "/images/editorial/islamabad-at-dusk.webp",
  alt: "An aerial view of Islamabad, Pakistan, at dusk",
  credit: "ahmed ismail / Pexels",
  sourceUrl: "https://www.pexels.com/photo/aerial-view-of-islamabad-cityscape-at-dusk-38773558/",
  licenseUrl: pexelsLicense,
};

export const innerHeroes = {
  about: {
    eyebrow: "ABOUT NEXUS",
    title: "A Partnership Built Around Your Future.",
    description: "Real estate is more than finding the right property. It is about understanding your goals and making informed decisions for the future.",
    image: islamabadTower,
    primary: { label: "Meet the Team", href: "#leadership" },
    secondary: site.navCta,
  },
  properties: {
    eyebrow: "PROPERTY OPPORTUNITIES",
    title: "Find Your Next Property Opportunity.",
    description: "Explore residential and commercial property possibilities across Pakistan, shaped around your lifestyle, business needs and future plans.",
    image: islamabadAtDusk,
    primary: { label: "Explore Property Types", href: "#property-categories" },
    secondary: site.navCta,
  },
  services: {
    eyebrow: "WHAT WE DO",
    title: "Real Estate Solutions for Every Ambition.",
    description: "Explore property sales, marketing, consultancy and investment guidance designed around your property goals.",
    image: images.values[1],
    primary: { label: "Explore Services", href: "#core-services" },
    secondary: site.navCta,
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    title: "Let's Start Your Next Chapter.",
    description: "Whether you're buying, selling, investing or planning a property project, tell us what you have in mind.",
    image: images.split[1],
    primary: { label: "Book a Consultation", href: "#consultation" },
  },
} as const;

export const company = {
  story: [
    "Nexus Real Estate Partner works with buyers, sellers, investors and developers across Pakistan. Our focus is property sales, marketing, consultancy and investment guidance.",
    "A first home, a property sale and a development launch each call for different questions. We start with what you want to achieve and talk through the choices that matter to you.",
  ],
  purpose: [
    { title: "Our Vision", text: "To contribute to a real estate experience where people can explore opportunities and make property decisions with greater clarity and confidence." },
    { title: "Our Mission", text: "To connect clients with relevant property opportunities through clear communication, thoughtful guidance and professional relationships." },
  ],
};

const interests = {
  "buying-a-home": "Buying a home",
  "selling-a-property": "Selling a property",
  "residential-plots": "Residential plots",
  "villas-homes": "Villas & homes",
  apartments: "Apartments",
  commercial: "Commercial property",
  consultancy: "Property consultancy",
  "investment-guidance": "Property investment",
  "project-marketing": "Project marketing",
  other: "Other",
} as const;

export type Interest = keyof typeof interests;
export const inquiryOptions = Object.entries(interests);

export function parseInterest(value: string | string[] | undefined): Interest | "" {
  return typeof value === "string" && Object.hasOwn(interests, value) ? value as Interest : "";
}

export function inquiryHref(interest: Interest) {
  return `/contact?interest=${interest}#consultation`;
}

type EditorialCopy = {
  description: string;
  considerations: readonly string[];
};

const propertyDetails = {
  "residential-plots": {
    description: "If you plan to build, look beyond the plot itself. Road access, the shape and size of the land and how the area is developing can all affect whether it suits your plans.",
    considerations: ["Location and road access", "Plot size and layout", "Neighbourhood development"],
  },
  "villas-homes": {
    description: "Consider how a house or villa would work for your household. The number of rooms, the layout and the surrounding area matter for both a ready home and one still being built.",
    considerations: ["Layout and outdoor space", "Condition or stage of construction", "Nearby schools, shops and services"],
  },
  apartments: {
    description: "Apartment living involves decisions about both the home and the building. Think about how much space you need, how you get around and which shared facilities you would use.",
    considerations: ["Floor plan and natural light", "Building access and upkeep", "Everyday travel and amenities"],
  },
  commercial: {
    description: "A shop, office or other business space needs to work for the people who use it. Consider how customers or staff would reach it and whether the space suits the way your business operates.",
    considerations: ["Visibility and access", "Layout and intended use", "Surrounding businesses and transport"],
  },
} satisfies Record<(typeof showcase)[number]["id"], EditorialCopy>;

export const propertyCategories = showcase.map(({ id, title }, index) => ({
  id, title, image: images.showcase[index], ...propertyDetails[id],
  button: { label: "Discuss this property type", href: inquiryHref(id) },
}));

const serviceDetails = {
  "sales-marketing": {
    description: "If you are preparing to sell a home or commercial property, we can discuss how to present it, which buyers may be interested and what information they are likely to ask for.",
    considerations: ["Property presentation", "Potential buyers", "Marketing approach"],
    interest: "selling-a-property",
  },
  consultancy: {
    description: "A consultation gives you time to compare property options and work through questions that can be easy to overlook before buying or selling.",
    considerations: ["Your priorities", "How properties compare", "Questions to clarify before deciding"],
    interest: "consultancy",
  },
  "investment-guidance": {
    description: "Start with what you want from a property investment. We can discuss your budget, preferred locations and how long you expect to hold a property.",
    considerations: ["Budget and objectives", "Locations and property types", "Investment time horizon"],
    interest: "investment-guidance",
  },
  "project-marketing": {
    description: "Developers considering a launch can discuss the people they want to reach, how to explain the project and which details prospective buyers will need.",
    considerations: ["Audience and positioning", "Project presentation", "Launch priorities"],
    interest: "project-marketing",
  },
} satisfies Record<(typeof services.items)[number]["id"], EditorialCopy & { interest: Interest }>;

export const serviceDetailsList = services.items.map(({ id, title }, index) => {
  const { interest, ...detail } = serviceDetails[id];
  return { id, title, image: images.services[index], ...detail, button: { label: "Request Consultation", href: inquiryHref(interest) } };
});

export const propertyProcess = [
  { title: "Share Your Requirements", text: "Tell us your preferred location, property type, budget and objectives." },
  { title: "Explore Your Options", text: "Discuss relevant possibilities and the details that could affect your decision." },
  { title: "Plan Your Next Step", text: "Consider the information you have and decide how you want to proceed." },
];

export const serviceProcess = [
  { title: "Discover", text: "Start with your requirements and what you want to achieve." },
  { title: "Discuss", text: "Talk through the options and the factors that matter to you." },
  { title: "Move Forward", text: "Agree on the next steps that make sense for your situation." },
];
