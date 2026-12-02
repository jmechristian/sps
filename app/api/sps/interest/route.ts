import { NextResponse } from "next/server";
import { createSpsInterest, FLYER_URL, sendSpsInterestEmail, type SpsInterestInput } from "@/lib/sps-interest";

const INTERESTS = ["attend", "sponsor", "speak"] as const;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Send the form as JSON." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const company = clean(body.company, 160);
  const interest = clean(body.interest, 40) || "attend";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Name and a valid email are required." }, { status: 400 });
  }
  if (!INTERESTS.includes(interest as (typeof INTERESTS)[number])) {
    return NextResponse.json({ message: "Choose attend, sponsor, or speak." }, { status: 400 });
  }

  const input: SpsInterestInput = {
    name,
    email,
    company,
    interest: interest as SpsInterestInput["interest"],
  };

  try {
    const item = await createSpsInterest(input);
    try {
      await sendSpsInterestEmail(input);
    } catch (mailError) {
      console.error("SPS interest email failed", mailError instanceof Error ? mailError.message : mailError);
    }
    return NextResponse.json({ id: item?.id, flyerUrl: FLYER_URL }, { status: 201 });
  } catch (error) {
    console.error("SPS interest save failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { message: "Could not save your request. Email info@packagingschool.com." },
      { status: 500 },
    );
  }
}
