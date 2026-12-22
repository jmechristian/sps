import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { SummitPlanEditor } from "@/components/SummitPlanEditor";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "My summit plan",
  description: "Save workshop interests and a packaging challenge for the Southeastern Packaging Summit.",
  path: "/my-summit",
});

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
