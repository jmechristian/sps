import workshopsJson from "@/content/workshops.json";

export type WorkshopGroup = "Morning" | "Afternoon";

export type Workshop = {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  pillar: string;
  lenses: string[];
  group: WorkshopGroup;
  summary: string;
  challenge: string;
  bring: string[];
  activities: string[];
  takeaway: string;
  audience: string[];
  expertiseNeeded: string[];
  relatedCapabilities: string[];
  lensDetails: Record<string, string>;
};

export const workshops: Workshop[] = workshopsJson.map((item) => ({
  id: item.id,
  title: item.title,
  shortTitle: item.shortTitle,
  subtitle: item.subtitle,
  pillar: item.pillar,
  lenses: item.lenses,
  group: item.group === "Afternoon" ? "Afternoon" : "Morning",
  summary: item.summary,
  challenge: item.challenge,
  bring: item.bring,
  activities: item.activities,
  takeaway: item.takeaway,
  audience: item.audience,
  expertiseNeeded: item.expertiseNeeded,
  relatedCapabilities: item.relatedCapabilities,
  lensDetails: item.lensDetails,
}));

export function getWorkshop(slug: string) {
  return workshops.find((workshop) => workshop.id === slug) ?? null;
}

export function workshopsIn(group: WorkshopGroup) {
  return workshops.filter((workshop) => workshop.group === group);
}
