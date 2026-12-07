import type { ImageAsset } from "./site";

type ProjectStatus = "Completed" | "Ongoing";

type Project = {
  id: string;
  name: string;
  location: string;
  type: string;
  status: ProjectStatus;
  image?: ImageAsset;
};

const projectType = "Residential / Commercial Project";

// Order and status labels follow page 10 of the client profile.
export const projects = [
  { id: "metro-city-khanewal", name: "Metro City Khanewal", location: "Khanewal", type: projectType, status: "Completed" },
  { id: "metro-villas-housing-society", name: "Metro Villas Housing Society", location: "Khanewal", type: projectType, status: "Completed" },
  { id: "91-avenue", name: "91-Avenue", location: "Khanewal", type: projectType, status: "Ongoing" },
  { id: "metro-city-mian-channu", name: "Metro City Mian Channu", location: "Mian Channu", type: projectType, status: "Completed" },
  { id: "metro-city-arifwala", name: "Metro City Arifwala", location: "Arifwala", type: projectType, status: "Ongoing" },
  { id: "motorway-smart-city", name: "Motorway Smart City", location: "Khanewal", type: projectType, status: "Ongoing" },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]["id"];
export const featuredProjectIds: readonly ProjectId[] = ["metro-city-khanewal", "metro-city-mian-channu", "91-avenue"];

export const marketSegments = [
  { id: "residential-housing-societies", title: "Residential Housing Societies", text: "Marketing and sales solutions for residential plots, homes and housing developments.", aliases: ["residential-plots", "villas-homes", "homes-plots", "apartments"] },
  { id: "commercial-projects", title: "Commercial Projects", text: "Promoting commercial plots, offices, shops and business spaces.", aliases: ["commercial"] },
  { id: "mixed-use-developments", title: "Mixed-Use Developments", text: "Marketing integrated projects combining residential, commercial and lifestyle facilities.", aliases: [] },
  { id: "investment-opportunities", title: "Investment Opportunities", text: "Connecting potential investors with promising real estate investment opportunities.", aliases: [] },
] as const;
