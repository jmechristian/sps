import Link from "next/link";
import { CampusPhoto, Eyebrow, MapCrosslink, Photo } from "@/components/Blocks";
import { ClosingCta } from "@/components/ClosingCta";
import { Icon, type IconName } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Campus & Tours",
  description: "April 19 campus tours and the packaging facilities around the Southeastern Packaging Summit.",
  path: "/ecosystem",
});

const facilities: { icon: IconName; name: string; description: string; use: string; source: string; label: string }[] = [
  {
    icon: "layers",
    name: "Packaging Science facilities",
    description: "Explore the relationships between materials, package performance, and the environments a product moves through.",
    use: "Material evaluation, flexible packaging development, and distribution testing.",
    source: "https://www.clemson.edu/cafls/food-nutrition-packaging-sciences/research/",
    label: "Packaging Science capabilities",
  },
  {
    icon: "print",
    name: "Sonoco Institute of Packaging Design and Graphics",
    description: "An environment connecting structural design, graphics, print workflows, and physical prototypes.",
    use: "Package design, proofing, print trials, color evaluation, and development workflows.",
    source: "https://www.clemson.edu/centers-institutes/sonoco-institute/services/index.html",
    label: "Sonoco Institute capabilities",
  },
  {
    icon: "target",
    name: "Consumer experience & human factors",
    description: "Connect a package’s technical performance with how people find, understand, open, and use it.",
    use: "Consumer research and eye-tracking capabilities through the Sonoco Institute’s CUshop™.",
    source: "https://www.clemson.edu/centers-institutes/sonoco-institute/services/index.html",
    label: "Consumer experience capabilities",
  },
  {
    icon: "leaf",
    name: "Sustainable packaging research",
    description: "Discover how material innovation and evaluation can inform packaging development decisions.",
    use: "Research on sustainable packaging, material evaluation, and compostability testing.",
    source: "https://www.clemson.edu/cafls/food-nutrition-packaging-sciences/research/",
    label: "Sustainable packaging research",
  },
];

export default function EcosystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Campus & tours"
        title={
          <>
            A packaging hub.
            <br />
            Yours to explore.
          </>
        }
        lede="The summit takes place on Clemson’s campus, where packaging education, research, design, printing, and testing connect. See the ecosystem behind the conversation."
        extra={
          <div className="actions">
            <a href="#tours" className="btn btn-primary">
              Explore April 19 tours
            </a>
            <Link href="/workshops" className="btn btn-outline">
              Connect it to a workshop
            </Link>
          </div>
        }
      />
      <section className="section">
        <div className="wrap photo-split">
          <CampusPhoto
            title={
              <>
                See the capabilities
                <br />
                behind the ideas.
              </>
            }
            src="/clemson.jpg"
            alt="Tillman Hall and the Clemson tiger paw on the Clemson University campus"
            objectPosition="center 40%"
            width={660}
            height={464}
          />
          <div>
            <Eyebrow>Why campus matters</Eyebrow>
            <h2>
              Your next question
              <br />
              may need a lab.
            </h2>
            <p className="lead">A promising packaging idea raises practical questions. Can it be made? Will it protect the product? How will it print? What does the user experience?</p>
            <p className="text-muted" style={{ marginTop: 20 }}>
              The campus setting lets you discover the resources that help answer those questions—and consider where a future technical collaboration could begin.
            </p>
            <div className="intro-note" style={{ marginTop: 28 }}>
              Capabilities below describe the Clemson ecosystem. Specific tour stops, equipment access, and demonstrations will be confirmed separately.
            </div>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap photo-split reverse">
          <Photo
            src="/Hurley1.png"
            alt="A packaging specialist examining a clear prototype container in a Clemson packaging lab"
            width={1920}
            height={1080}
            objectPosition="62% 28%"
          />
          <div>
            <Eyebrow>Inside the labs</Eyebrow>
            <h2>
              See packaging work
              <br />
              up close.
            </h2>
            <p className="lead">
              Campus facilities connect design, prototyping, and evaluation. Use the tours to see how a packaging question moves from an idea to a physical sample you can inspect, print, or test.
            </p>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Explore the ecosystem</Eyebrow>
              <h2>
                From material choices
                <br />
                to real-world performance.
              </h2>
            </div>
          </div>
          {facilities.map((facility) => (
            <article key={facility.name} className="facility-card">
              <Icon name={facility.icon} />
              <div>
                <h3>{facility.name}</h3>
                <p>{facility.description}</p>
                <a href={facility.source} className="text-link" target="_blank" rel="noopener noreferrer">
                  {facility.label}
                </a>
              </div>
              <div className="use">
                <strong>What it can help you explore</strong>
                <p>{facility.use}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="tours" className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Monday, April 19</Eyebrow>
              <h2>Start with the campus.</h2>
              <p className="lead">Three facility tour blocks are listed in the published program. Use them to see how your packaging questions connect to campus capabilities.</p>
            </div>
            <span className="badge">All times Eastern</span>
          </div>
          <div className="tour-grid">
            <article className="tour-card">
              <span className="time">12:00–1:00 PM</span>
              <h3>
                Packaging science
                <br />
                facility tour
              </h3>
              <p>Explore the packaging research and education environment.</p>
              <span className="badge">Route & meeting point to follow</span>
            </article>
            <article className="tour-card">
              <span className="time">1:00–2:00 PM</span>
              <h3>
                Package design
                <br />
                workflow tour
              </h3>
              <p>Explore the journey from a packaging concept to a physical result.</p>
              <span className="badge">Route & meeting point to follow</span>
            </article>
            <article className="tour-card">
              <span className="time">2:00–3:00 PM</span>
              <h3>
                Testing lab
                <br />
                tour
              </h3>
              <p>A third laboratory tour is listed. The exact facility and tour title need confirmation.</p>
              <span className="badge orange">Facility confirmation pending</span>
            </article>
          </div>
          <div className="intro-note" style={{ marginTop: 28 }}>
            Tour capacity, booking requirements, ticket inclusions, meeting points, transport, and accessibility arrangements are still to be confirmed.{" "}
            <Link href="/faq" className="text-link">
              Read the tour questions
            </Link>
          </div>
        </div>
      </section>
      <section className="section mint">
        <div className="wrap">
          <Eyebrow>Make your visit useful</Eyebrow>
          <h2>
            Bring a question
            <br />
            into every facility.
          </h2>
          <div className="journey">
            <div>
              <span className="phase">Design</span>
              <h3>What could change?</h3>
              <p>Explore the package features, materials, or user interactions you want to improve.</p>
            </div>
            <div>
              <span className="phase">Process</span>
              <h3>What would it take?</h3>
              <p>Ask what tooling, setup, production, or handling constraints need attention.</p>
            </div>
            <div>
              <span className="phase">Testing</span>
              <h3>What would prove it?</h3>
              <p>Identify the measurements or trials needed before approving a change.</p>
            </div>
            <div>
              <span className="phase">Collaboration</span>
              <h3>Who comes next?</h3>
              <p>Define which capability or technical conversation belongs in your next step.</p>
            </div>
          </div>
          <div className="actions">
            <Link href="/my-summit" className="btn btn-dark">
              Create my challenge brief
            </Link>
          </div>
        </div>
      </section>
      <MapCrosslink />
      <ClosingCta title="Make the most of the ecosystem." />
    </>
  );
}
