import Link from "next/link";
import { CapabilityBrowser } from "@/components/CapabilityBrowser";
import { CheckList, Eyebrow, MapCrosslink, Photo } from "@/components/Blocks";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { capabilities } from "@/lib/capabilities";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Packaging capabilities",
  description: "Find the materials, processes, and technologies to discuss at the Southeastern Packaging Summit.",
  path: "/suppliers",
});

export default function SuppliersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Find packaging capabilities"
        title={
          <>
            A stronger supply base
            <br />
            starts with a better question.
          </>
        }
        lede="What capability would make your packaging better? Explore the materials, processes, technologies, and partners worth putting on your sourcing radar."
      />
      <section className="section">
        <div className="wrap">
          <div className="intro-note" style={{ marginBottom: 30 }}>
            <strong>Capability explorer:</strong> These are sourcing categories to investigate, not a directory of confirmed exhibitors. Verified provider profiles can be added here as participation is confirmed.
          </div>
          <CapabilityBrowser capabilities={capabilities} />
        </div>
      </section>
      <section className="section white">
        <div className="wrap photo-split">
          <Photo file="packaging-samples" alt="Corrugated and protective packaging examples displayed at the Automotive Packaging Summit" />
          <div>
            <Eyebrow>From interesting to relevant</Eyebrow>
            <h2>
              Ask what they
              <br />
              can actually make.
            </h2>
            <p className="lead">The value of a new supplier is the fit with your product, volume, process, and supply chain. Use the summit to identify the right next conversation.</p>
            <CheckList
              items={[
                "Discuss the material, structure, and process they support.",
                "Ask about manufacturing locations and commercial scale.",
                "Compare tooling, minimum orders, and lead-time requirements.",
                "Identify the samples, specifications, or trials needed next.",
              ]}
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <Eyebrow>Your sourcing conversation</Eyebrow>
            <h2>
              Leave with
              <br />
              better questions.
            </h2>
            <p className="lead">Use this short framework to turn a supplier introduction into a useful follow-up.</p>
            <Link href="/my-summit" className="btn btn-dark">
              Add it to my summit plan
            </Link>
          </div>
          <div className="supplier-checklist">
            <div>
              <h3>Technical fit</h3>
              <p>Can you make the structure and tolerances our product needs?</p>
            </div>
            <div>
              <h3>Operational fit</h3>
              <p>What does our plant or co-manufacturer need to run this successfully?</p>
            </div>
            <div>
              <h3>Commercial fit</h3>
              <p>What are the volume, tooling, timing, and location considerations?</p>
            </div>
            <div>
              <h3>Evidence</h3>
              <p>What sample, trial, or test would help us evaluate the opportunity?</p>
            </div>
            <div>
              <h3>Next step</h3>
              <p>Who should continue the discussion, and what should we send them?</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section mint">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>For providers & co-manufacturers</Eyebrow>
              <h2>
                Help the right people
                <br />
                understand your capability.
              </h2>
              <p className="lead">Bring a specific material, process, or production capability and explain what it makes possible for a packaging team.</p>
            </div>
            <Link href="/sponsor" className="btn btn-dark">
              Explore participation
            </Link>
          </div>
        </div>
      </section>
      <MapCrosslink />
      <ClosingCta title="Find the capability your project needs." />
    </>
  );
}
