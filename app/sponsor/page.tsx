import { CheckList, Eyebrow } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { InterestForm } from "@/components/InterestForm";
import { PageHeader } from "@/components/PageHeader";
import { SchoolLink } from "@/components/SchoolLink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sponsor",
  description: "Tell the Packaging School you want to sponsor the Southeastern Packaging Summit.",
  path: "/sponsor",
});

const fields = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: true },
  { name: "company", label: "Company", required: true },
  { name: "title", label: "Job title", required: true },
];

export default function SponsorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partner with SPS"
        title={
          <>
            Put your capability
            <br />
            in the conversation.
          </>
        }
        lede="Connect your expertise with packaging teams who are exploring a real material, process, or production challenge. Help them understand what becomes possible with the right partner."
        image="networking"
        imageAlt="Original Automotive Packaging Summit event photography"
      />
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>A practical reason to participate</Eyebrow>
              <h2>
                Show what you can do.
                <br />
                Understand what they need.
              </h2>
            </div>
            <p>Participation opportunities and availability are discussed with the organizing team.</p>
          </div>
          <div className="grid-3">
            <article className="involvement-card">
              <Icon name="layers" />
              <h3 style={{ marginTop: 20 }}>Bring a capability.</h3>
              <p>Make your materials, converting processes, equipment, or services clear through samples and practical examples.</p>
            </article>
            <article className="involvement-card">
              <Icon name="users" />
              <h3 style={{ marginTop: 20 }}>Contribute expertise.</h3>
              <p>Support focused discussions and help participants understand the constraints behind a packaging improvement.</p>
            </article>
            <article className="involvement-card">
              <Icon name="network" />
              <h3 style={{ marginTop: 20 }}>Build the next step.</h3>
              <p>Connect with packaging engineers, brands, procurement teams, and co-manufacturers around relevant projects.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap form-layout">
          <div className="form-panel">
            <Eyebrow>Tell us where you fit</Eyebrow>
            <h2>
              Start the partnership
              <br />
              conversation.
            </h2>
            <InterestForm
              endpoint="/api/sponsor"
              fields={fields}
              submitLabel="Send sponsor interest"
              successTitle="You are on the list."
              successBody={
                <>
                  The <SchoolLink className="text-link" /> team will follow up by email with sponsorship details.
                </>
              }
            />
          </div>
          <aside>
            <div className="plan-note">
              <h3>
                Relevant starts
                <br />
                with specific.
              </h3>
              <p>Tell attendees what you make, what you run, and which problems you can help them evaluate.</p>
              <CheckList
                items={[
                  "Packaging structures and formats",
                  "Manufacturing capabilities and locations",
                  "Equipment, testing, and development services",
                  "Commercial and operational requirements",
                ]}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
