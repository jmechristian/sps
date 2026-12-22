import { Eyebrow } from "@/components/Blocks";
import { InterestForm } from "@/components/InterestForm";
import { PageHeader } from "@/components/PageHeader";
import { SchoolLink } from "@/components/SchoolLink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Lead a workshop",
  description: "Propose a working session for the Southeastern Packaging Summit.",
  path: "/speak",
});

const fields = [
  { name: "fullname", label: "Full name", required: true },
  { name: "company", label: "Company", required: true },
  { name: "title", label: "Job title", required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
  { name: "description", label: "Topic", required: true, textarea: true },
  { name: "objectives", label: "What should an engineer leave knowing?", required: true, textarea: true },
];

export default function SpeakPage() {
  return (
    <>
      <PageHeader
        eyebrow="Lead a workshop"
        title={
          <>
            Bring expertise
            <br />
            people can use.
          </>
        }
        lede="Help packaging teams work through a real challenge. Propose a focused working session grounded in materials, process, technology, and practical decisions."
      />
      <section className="section">
        <div className="wrap grid-3">
          <div className="involvement-card">
            <Eyebrow>Make it tangible</Eyebrow>
            <h3>Start with a package.</h3>
            <p>Use a sample, process, or case that gives participants something specific to inspect and discuss.</p>
          </div>
          <div className="involvement-card">
            <Eyebrow>Make it participatory</Eyebrow>
            <h3>Give people a task.</h3>
            <p>Propose a short exercise that helps attendees apply the idea to their own packaging.</p>
          </div>
          <div className="involvement-card">
            <Eyebrow>Make it useful</Eyebrow>
            <h3>Define the takeaway.</h3>
            <p>Help participants leave with a question answered, an option to evaluate, or a next step to pursue.</p>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap form-layout">
          <div className="form-panel">
            <Eyebrow>Propose a contribution</Eyebrow>
            <h2>
              What could you help
              <br />
              someone improve?
            </h2>
            <InterestForm
              endpoint="/api/speak"
              fields={fields}
              submitLabel="Send speaker interest"
              successTitle="We have your topic."
              successBody={
                <>
                  A note is on its way to the <SchoolLink className="text-link" /> team. They will follow up at the email you gave us.
                </>
              }
            />
          </div>
          <aside>
            <div className="plan-note">
              <h3>
                A working session,
                <br />
                built around a decision.
              </h3>
              <p>A useful proposal makes the participant’s task clear: what they will examine, which tradeoffs they will discuss, and what they can do next.</p>
              <div className="conversation-prompts">
                <p>What should they bring?</p>
                <p>What should they try?</p>
                <p>What should they ask next?</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
