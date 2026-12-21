import { getWorkshop, workshops, type WorkshopGroup } from "@/lib/workshops";

export const PLAN_STORAGE_KEY = "sps-summit-plan";
export const REGISTRANT_STORAGE_KEY = "sps-registrant-id";
export const PLAN_LIMIT = 2;

export type SummitPlanDraft = {
  morning: string[];
  afternoon: string[];
  packageBringing: string;
  improvement: string;
  peopleAndCapabilities: string;
  questionsAndNextSteps: string;
};

export const emptyPlan = (): SummitPlanDraft => ({
  morning: [],
  afternoon: [],
  packageBringing: "",
  improvement: "",
  peopleAndCapabilities: "",
  questionsAndNextSteps: "",
});

const NOTE_MAX = 2000;

function cleanList(value: unknown, group: WorkshopGroup) {
  if (!Array.isArray(value)) return [];
  const slugs: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    const slug = item.trim();
    const workshop = getWorkshop(slug);
    if (!workshop || workshop.group !== group || slugs.includes(slug)) continue;
    slugs.push(slug);
    if (slugs.length === PLAN_LIMIT) break;
  }
  return slugs;
}

function cleanNote(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, NOTE_MAX) : "";
}

export function normalizePlan(value: unknown): SummitPlanDraft {
  const source = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    morning: cleanList(source.morning ?? source.morningWorkshopSlugs, "Morning"),
    afternoon: cleanList(source.afternoon ?? source.afternoonWorkshopSlugs, "Afternoon"),
    packageBringing: cleanNote(source.packageBringing),
    improvement: cleanNote(source.improvement),
    peopleAndCapabilities: cleanNote(source.peopleAndCapabilities),
    questionsAndNextSteps: cleanNote(source.questionsAndNextSteps),
  };
}

export function planIsEmpty(plan: SummitPlanDraft) {
  return (
    plan.morning.length === 0 &&
    plan.afternoon.length === 0 &&
    !plan.packageBringing &&
    !plan.improvement &&
    !plan.peopleAndCapabilities &&
    !plan.questionsAndNextSteps
  );
}

export function readStoredPlan(): SummitPlanDraft {
  if (typeof window === "undefined") return emptyPlan();
  try {
    return normalizePlan(JSON.parse(window.localStorage.getItem(PLAN_STORAGE_KEY) || "null"));
  } catch {
    return emptyPlan();
  }
}

export function writeStoredPlan(plan: SummitPlanDraft) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(normalizePlan(plan)));
}

export function readRegistrantId() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(REGISTRANT_STORAGE_KEY) || "";
}

export function rememberRegistrant(id: string) {
  if (typeof window === "undefined" || !id) return;
  window.localStorage.setItem(REGISTRANT_STORAGE_KEY, id);
}

export function toggleSlug(plan: SummitPlanDraft, slug: string): { plan: SummitPlanDraft; message: string } {
  const workshop = workshops.find((item) => item.id === slug);
  if (!workshop) return { plan, message: "" };
  const key = workshop.group === "Morning" ? "morning" : "afternoon";
  const selected = plan[key];
  if (selected.includes(slug)) {
    return { plan: { ...plan, [key]: selected.filter((item) => item !== slug) }, message: "" };
  }
  if (selected.length >= PLAN_LIMIT) {
    return {
      plan,
      message: `Choose ${PLAN_LIMIT} ${workshop.group.toLowerCase()} workshops. Remove one to add another.`,
    };
  }
  return { plan: { ...plan, [key]: [...selected, slug] }, message: "" };
}

export function planText(plan: SummitPlanDraft) {
  const lines = [
    "SOUTHEASTERN PACKAGING SUMMIT",
    "My summit plan",
    "April 19–20, 2027 · Clemson, South Carolina",
    "",
    "Planning aid only. Saved workshops are not seat reservations.",
    "",
    "MORNING",
    ...(plan.morning.length
      ? plan.morning.map((slug) => `- ${getWorkshop(slug)?.title || slug}`)
      : ["- None saved"]),
    "",
    "AFTERNOON",
    ...(plan.afternoon.length
      ? plan.afternoon.map((slug) => `- ${getWorkshop(slug)?.title || slug}`)
      : ["- None saved"]),
    "",
    "THE PACKAGE I'M BRINGING",
    plan.packageBringing || "(To be completed)",
    "",
    "THE IMPROVEMENT I WANT TO EXPLORE",
    plan.improvement || "(To be completed)",
    "",
    "PEOPLE AND CAPABILITIES I WANT TO FIND",
    plan.peopleAndCapabilities || "(To be completed)",
    "",
    "QUESTIONS AND NEXT STEPS",
    plan.questionsAndNextSteps || "(To be completed)",
  ];
  return lines.join("\n");
}
