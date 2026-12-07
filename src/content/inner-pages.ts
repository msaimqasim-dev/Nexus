import { digitalStrategy, leadManagement, services } from "./business";
import { inquiryHref } from "./inquiries";
import { consultation, images, showcase, site, type ImageAsset } from "./site";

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
    title: "Your Vision. Our Strategy. Shared Success.",
    description: "A partnership-driven approach to real estate marketing, professional sales management and long-term business growth.",
    image: islamabadTower,
    primary: { label: "Meet the Team", href: "#leadership" },
    secondary: site.navCta,
  },
  projects: {
    eyebrow: "OUR PROJECTS",
    title: "Successful Projects. Meaningful Partnerships.",
    description: "Explore the residential and commercial developments featured in the Nexus Real Estate Partner portfolio.",
    image: islamabadAtDusk,
    primary: { label: "View Projects", href: "#portfolio" },
    secondary: site.navCta,
  },
  services: {
    eyebrow: "OUR SERVICES",
    title: "Strategic Marketing. Professional Sales.",
    description: "Integrated real estate marketing and sales solutions designed to strengthen project visibility, attract relevant audiences and support business growth.",
    image: images.values[1],
    primary: { label: "Explore Services", href: "#core-services" },
    secondary: { label: "Partnerships", href: "#partnerships" },
  },
  contact: {
    eyebrow: consultation.eyebrow,
    title: "Let's Build a Successful Partnership.",
    description: "Have a real estate project to promote? Looking for a professional marketing and sales partner? Let's connect, discuss your project and explore how we can grow together.",
    image: images.split[1],
    primary: { label: "Let's Talk", href: "#consultation" },
  },
} as const;

export const marketSegmentDetails = showcase.map((segment) => ({
  ...segment,
  description: segment.text,
  button: { label: "Inquire", href: inquiryHref("property-investment") },
}));

export const serviceDetailsList = services.items.map(({ id, title, text, activities }, index) => ({
  id,
  title,
  description: text,
  considerations: activities,
  image: images.services[index],
  expansion: id === "digital-marketing" ? digitalStrategy : id === "sales-management" ? leadManagement : undefined,
  button: { label: "Inquire", href: inquiryHref(id) },
}));
