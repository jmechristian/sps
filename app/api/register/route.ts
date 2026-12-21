import { NextResponse } from "next/server";
import { sendRegistrationEmail } from "@/lib/registration-email";
import { createRegistration, registrationInput } from "@/lib/registrants";
import { normalizePlan, planIsEmpty } from "@/lib/summit-plan";
import { saveSummitPlan } from "@/lib/summit-plan-store";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  const input = registrationInput(body);
  if (!input) return NextResponse.json({ error: "Choose an attendee type." }, { status: 400 });

  try {
    const result = await createRegistration(input);
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
    try {
      await sendRegistrationEmail(input, result.id, new URL(request.url).origin, result.totalAmount);
    } catch (error) {
      console.error("SPS registration email failed", error);
    }
    const plan = normalizePlan(body.summitPlan);
    if (!planIsEmpty(plan)) {
      try {
        await saveSummitPlan(result.id, plan);
      } catch (error) {
        console.error("SPS summit plan was not attached", error);
      }
    }
    return NextResponse.json({ id: result.id });
  } catch (error) {
    console.error("SPS registration failed", error);
    const message = error instanceof Error ? error.message : "Could not save the registration.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
