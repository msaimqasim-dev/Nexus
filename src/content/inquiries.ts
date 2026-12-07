import { partnerships, services } from "./business";
import { projects, type ProjectId } from "./projects";

export const inquiryOptions = [
  ...services.items.map(({ id, title }) => ({ id, title })),
  { id: "property-investment", title: "Property or Investment Inquiry" },
  ...partnerships.map(({ id, title }) => ({ id, title })),
  { id: "other", title: "Other" },
] as const;

export type Interest = (typeof inquiryOptions)[number]["id"];

const legacyInterests = new Set([
  "buying-a-home", "selling-a-property", "residential-plots", "villas-homes", "apartments",
  "commercial", "investment-guidance",
]);

export function parseInterest(value: string | string[] | undefined): Interest | "" {
  if (typeof value !== "string") return "";
  if (legacyInterests.has(value)) return "property-investment";
  return inquiryOptions.find((option) => option.id === value)?.id ?? "";
}

export function parseProject(value: string | string[] | undefined) {
  return projects.find((project) => project.id === value);
}

export function inquiryHref(interest: Interest, project?: ProjectId) {
  const query = new URLSearchParams({ interest });
  if (project) query.set("project", project);
  return `/contact?${query}#consultation`;
}
