import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { SummitPlanEditor } from "@/components/SummitPlanEditor";

export const metadata: Metadata = {
  title: "My summit plan",
  description: "Save workshop interests and a packaging challenge for the Southeastern Packaging Summit.",
};

export default function MySummitPage() {
  return (
    <>
      <PageHeader
        eyebrow="My summit"
        title={
          <>
            Make the day
            <br />
            your own.
          </>
        }
        lede="Save your workshop interests and write a short packaging challenge. Use the plan to prepare for the people, capabilities, and questions you want to explore."
      />
      <section className="section">
        <div className="wrap">
          <SummitPlanEditor />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
