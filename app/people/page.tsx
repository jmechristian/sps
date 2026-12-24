import Link from "next/link";
import { Eyebrow, PageLinks, Photo } from "@/components/Blocks";
import { ClosingCta } from "@/components/ClosingCta";
import { Icon, type IconName } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "People & Suppliers",
  description: "Meet packaging teams, suppliers, and co-manufacturers through the work at the Southeastern Packaging Summit.",
  path: "/people",
});

const roles: [IconName, string, string][] = [
  ["box", "Brand & packaging teams", "Bring the product requirements, performance targets, and the packaging choices you need to make."],
  ["factory", "Converters & material providers", "Bring insight into structures, substrates, manufacturing capabilities, and practical alternatives."],
  ["tool", "Operations & engineering", "Connect packaging decisions with line efficiency, tooling, handling, and process constraints."],
  ["network", "Procurement & supply chain", "Explore potential alternatives, production locations, specifications, lead times, and supplier fit."],
  ["users", "Co-manufacturers & co-packers", "Discuss filling, assembly, packing, scale-up, and the requirements behind commercial production."],
  ["flask", "Research & technical experts", "Help frame the testing, prototyping, and evidence needed to evaluate the next idea."],
];

export default function PeoplePage() {
  return (
    <>
      <PageHeader
        eyebrow="People & Suppliers"
        title={
          <>
            Meet through
            <br />
            the work.
          </>
        }
        lede="Find people who understand your packaging challenge. Explore regional companies, packaging capabilities, and useful ways to connect with potential partners."
        extra={
          <PageLinks
            label="People and supplier resources"
            items={[
              { href: "/map", label: "Regional map" },
              { href: "/suppliers", label: "Packaging capabilities" },
              { href: "/sponsor", label: "Sponsor" },
              { href: "/speak", label: "Lead a workshop" },
            ]}
          />
        }
        imageSrc="/Hurleyhome.png"
        imageAlt="A packaging specialist demonstrating a 3D-printed prototype beside a MakerBot printer in a Clemson lab"
        imagePosition="28% 30%"
      />
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Who the summit is built for</Eyebrow>
              <h2>
                A useful mix of
                <br />
                perspectives and capabilities.
              </h2>
            </div>
            <p>These are the roles the summit is designed to connect. Confirmed participating organizations will be added as registrations and permissions are verified.</p>
          </div>
          <div className="grid-3">
            {roles.map(([icon, title, body]) => (
              <article key={title} className="people-role">
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap photo-split">
          <Photo
            src="/People1.png"
            alt="Packaging professionals shaking hands across a table during a working session"
            width={1920}
            height={1080}
            objectPosition="center 42%"
          />
          <div>
            <Eyebrow>Around the table</Eyebrow>
            <h2>
              Introductions start
              <br />
              with a shared problem.
            </h2>
            <p className="lead">
              The useful connections at SPS happen while people are looking at the same package, process, or supply question. Meet the person who can help, then agree on the next conversation.
            </p>
            <Link href="/map" className="btn btn-dark">
              Explore the regional map
            </Link>
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap">
          <Eyebrow light>A shared purpose</Eyebrow>
          <h2>
            Good conversations
            <br />
            start with something specific.
          </h2>
          <div className="three-lenses">
            <div className="lens">
              <span className="lens-label">At your workshop table</span>
              <h3>Show the package.</h3>
              <p>Make the problem tangible. Ask the person beside you what they would need to know before suggesting a change.</p>
            </div>
            <div className="lens">
              <span className="lens-label">During tours & breaks</span>
              <h3>Connect the capability.</h3>
              <p>Ask how a process, material, test, or technology might apply to your product and operating environment.</p>
            </div>
            <div className="lens">
              <span className="lens-label">Before you leave</span>
              <h3>Agree on the follow-up.</h3>
              <p>Identify the right next conversation, the person who owns it, and the information that will make it useful.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <Eyebrow>On the announced program</Eyebrow>
            <h2>
              A perspective
              <br />
              from industry.
            </h2>
            <p className="lead">A few featured speakers create context for the hands-on work and the conversations throughout the day.</p>
          </div>
          <div className="speaker-feature">
            <div className="initials" aria-hidden="true">
              KB
            </div>
            <div>
              <span className="badge">Announced speaker</span>
              <h3>Kevin Brong</h3>
              <p>
                VP Packaging Engineering
                <br />
                Newell Brands
              </p>
              <div className="speaker-topic">Human-Led. AI-Enhanced.</div>
              <p style={{ marginTop: 16 }}>Exploring how AI can expand packaging development while creativity, engineering fundamentals, and sound judgment remain essential.</p>
              <div className="actions">
                <Link href="/agenda" className="text-link">
                  View the keynote in the agenda
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="announcement">
            <div>
              <Eyebrow>The people behind the capabilities</Eyebrow>
              <h3>Confirmed participant profiles are next.</h3>
              <p>This space is designed for verified companies, attendee roles, and workshop facilitators. Company names will be shown only when participation is confirmed.</p>
            </div>
            <span className="badge orange">Roster forthcoming</span>
          </div>
          <div className="actions">
            <Link href="/suppliers" className="btn btn-dark">
              Explore packaging capabilities
            </Link>
            <Link href="/speak" className="btn btn-outline">
              Bring your expertise
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap photo-split">
          <Photo file="networking" alt="Three attendees discussing packaging capabilities at the Automotive Packaging Summit" />
          <div>
            <Eyebrow>From the Packaging School team</Eyebrow>
            <h2>
              Built on real
              <br />
              industry conversations.
            </h2>
            <p className="lead">SPS comes from the team behind the Automotive Packaging Summit. This new event brings that experience to the packaging challenges and supply relationships of the Southeast.</p>
            <p className="small text-muted" style={{ marginTop: 22 }}>
              The original photographs throughout this site show earlier Automotive Packaging Summit events. They demonstrate the organizers’ experience, not a confirmed SPS attendee roster.
            </p>
            <div className="actions">
              <Link href="/agenda" className="btn btn-outline">
                See when to connect
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ClosingCta title="Find your next working relationship." />
    </>
  );
}
