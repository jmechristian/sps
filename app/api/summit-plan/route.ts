import { NextResponse } from "next/server";
import { getSummitPlan, saveSummitPlan, SummitPlanUnavailable } from "@/lib/summit-plan-store";
import { normalizePlan, planIsEmpty } from "@/lib/summit-plan";

function registrantIdFrom(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request: Request) {
  const registrantId = registrantIdFrom(new URL(request.url).searchParams.get("registrantId"));
  if (!registrantId) return NextResponse.json({ error: "Missing registrant." }, { status: 400 });
  try {
    const plan = await getSummitPlan(registrantId);
    return NextResponse.json({ plan });
  } catch (error) {
    if (error instanceof SummitPlanUnavailable) return NextResponse.json({ unavailable: true, plan: null });
    console.error("SPS summit plan read failed", error);
    return NextResponse.json({ error: "Could not load the summit plan." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the plan as JSON." }, { status: 400 });
  }
  const registrantId = registrantIdFrom(body.registrantId);
  if (!registrantId) return NextResponse.json({ error: "Missing registrant." }, { status: 400 });
  const plan = normalizePlan(body.plan ?? body);
  if (planIsEmpty(plan)) return NextResponse.json({ plan });
  try {
    const saved = await saveSummitPlan(registrantId, plan);
    return NextResponse.json({ plan: saved });
  } catch (error) {
    if (error instanceof SummitPlanUnavailable) return NextResponse.json({ unavailable: true, plan });
    console.error("SPS summit plan save failed", error);
    const message = error instanceof Error ? error.message : "Could not save the summit plan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
