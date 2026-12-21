import Link from "next/link";
import { BrandMapSection } from "@/components/BrandMapSection";
import { CampusPhoto, CheckList, Eyebrow, Lenses, Photo } from "@/components/Blocks";
import { ClosingCta } from "@/components/ClosingCta";
import { Icon } from "@/components/Icon";
import { People } from "@/components/People";
import { WorkshopCard } from "@/components/WorkshopCard";
import { getEventContent } from "@/lib/appsync";
import { getBrandMap } from "@/lib/brand-map";
import { EVENT } from "@/lib/event";
import { workshops } from "@/lib/workshops";

const featured = [workshops[0], workshops[6], workshops[11]].filter(Boolean);

const eventLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: EVENT.name,
  startDate: "2027-04-19",
  endDate: "2027-04-20",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  description:
    "Work on your packaging with the people who can improve it. Explore materials, process, and technology through hands-on workshops in Clemson’s packaging ecosystem.",
  location: {
    "@type": "Place",
    name: `${EVENT.venue} at ${EVENT.campus}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: EVENT.address,
      addressLocality: "Clemson",
      addressRegion: "SC",
      postalCode: "29634",
      addressCountry: "US",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "The Packaging School",
    url: "https://www.packagingschool.com",
    email: EVENT.email,
    telephone: EVENT.phone,
  },
};

export default async function HomePage() {
  const [{ speakers, sponsors }, places] = await Promise.all([getEventContent(), getBrandMap()]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <section className="hero">
        <div className="wrap">
          <div>
            <Eyebrow>A working summit for packaging</Eyebrow>
            <h1>
              Bring your
              <br />
              packaging.
              <span className="accent-line">
                Build something
                <br />
                better.
              </span>
            </h1>
            <p className="lead">
              Work on your packaging with the people who can improve it. Explore materials, process, and technology through hands-on workshops in Clemson’s packaging ecosystem.
            </p>
            <div className="actions">
              <Link href="/workshops" className="btn btn-primary">
                Find your workshops
              </Link>
              <Link href="/ecosystem" className="btn btn-outline">
                Explore the campus experience
              </Link>
            </div>
            <div className="meta-inline">
              <span>
                <Icon name="calendar" />
                April 19–20, 2027
              </span>
              <span>
                <Icon name="pin" />
                Clemson, South Carolina
              </span>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="/conversation.webp"
              alt="Packaging professionals discussing a real project around a table at the Automotive Packaging Summit"
              width={853}
              height={784}
              fetchPriority="high"
            />
            <div className="hero-note">
              <strong>
                A real package.
                <br />
                A focused conversation.
                <br />
                A useful next step.
              </strong>
              <span>Your challenge is where the work begins.</span>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap hero-foot">
        <div>
          <strong>12 workshop topics</strong>
          <span>Choose the challenges that matter to you</span>
        </div>
        <div>
          <strong>3 connected lenses</strong>
          <span>Materials · Process · Technology</span>
        </div>
        <div>
          <strong>A packaging campus</strong>
          <span>Facility tours and specialized expertise</span>
        </div>
        <div>
          <strong>Relevant connections</strong>
          <span>Brands · Providers · Co-manufacturers</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <Eyebrow>Make the trip matter</Eyebrow>
          <h2>
            Better packaging starts
            <br />
            with the right people.
          </h2>
          <div className="outcomes">
            <article className="outcome">
              <Icon name="box" />
              <h3>
                Improve your
                <br />
                packaging system.
              </h3>
              <p>Bring a package, a performance issue, or an idea. Work through choices and tradeoffs with people who understand how packaging gets made and used.</p>
              <Link href="/workshops" className="text-link">
                Explore the working sessions
              </Link>
            </article>
            <article className="outcome">
              <Icon name="users" />
              <h3>
                Meet people
                <br />
                you can work with.
              </h3>
              <p>Connect through shared problems, samples, and workshop tables. Make your expertise and your needs part of the conversation.</p>
              <Link href="/people" className="text-link">
                Discover the connections
              </Link>
            </article>
            <article className="outcome">
              <Icon name="factory" />
              <h3>
                Expand your
                <br />
                packaging supply base.
              </h3>
              <p>Explore new materials, converting capabilities, equipment, and production partners. Leave knowing which conversations to continue.</p>
              <Link href="/suppliers" className="text-link">
                Find the capabilities you need
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap photo-split">
          <Photo
            src="/Home.png"
            alt="Two packaging professionals talking through a project at a worktable with samples and tools"
            width={1920}
            height={1080}
            objectPosition="38% 30%"
          />
          <div>
            <Eyebrow>A working conversation</Eyebrow>
            <h2>
              Start with the package
              <br />
              in front of you.
            </h2>
            <p className="lead">
              A useful summit conversation begins with something specific: a sample, a constraint, or a question you want to make progress on. Put the work on the table and talk it through with people who understand how packaging gets made.
            </p>
            <Link href="/workshops" className="btn btn-dark">
              Find your workshops
            </Link>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow light>The workshop experience</Eyebrow>
              <h2>
                One package.
                <br />
                Three ways to improve it.
              </h2>
            </div>
            <p className="lead">Every packaging choice affects the rest of the system. Our workshops connect the material, the process, and the technology.</p>
          </div>
          <Lenses />
          <div className="lenses-bottom">
            <p>A dozen topics. Four workshop rounds. Choose two morning and two afternoon sessions that fit the packaging you want to improve.</p>
            <Link href="/workshops" className="btn btn-white">
              Explore all 12 workshops
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Start with your package</Eyebrow>
              <h2>
                Find your place
                <br />
                at the workshop table.
              </h2>
            </div>
            <Link href="/workshops" className="text-link">
              Browse the full workshop catalog
            </Link>
          </div>
          <div className="grid-3">
            {featured.map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap photo-split">
          <CampusPhoto
            title={
              <>
                A campus built
                <br />
                around packaging.
              </>
            }
            src="/Hurleyhome.png"
            alt="A packaging specialist demonstrating a 3D-printed prototype beside a MakerBot printer in a Clemson lab"
            objectPosition="42% 28%"
            width={1920}
            height={1080}
          />
          <div>
            <Eyebrow>The Clemson advantage</Eyebrow>
            <h2>
              Step into the
              <br />
              packaging ecosystem.
            </h2>
            <p className="lead">
              Connect the conversations at the summit with the facilities, research, and technical capabilities on campus. See where packaging is designed, printed, evaluated, and improved.
            </p>
            <CheckList
              items={[
                "Explore packaging facilities during April 19 tours.",
                "Understand how design, materials, and testing connect.",
                "Discover capabilities that could support your next project.",
              ]}
            />
            <Link href="/ecosystem" className="btn btn-dark">
              Explore campus & facility tours
            </Link>
          </div>
        </div>
      </section>

      <section className="section mint map-home-section" id="regional-map">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>The regional packaging economy</Eyebrow>
              <h2>
                A hotspot for
                <br />
                packaging possibilities.
              </h2>
              <p className="lead">Explore the businesses around Clemson and across the region. Search companies, discover clusters, and make your next conversation more specific.</p>
              <div className="actions">
                <Link href="/map" className="btn btn-dark">
                  Open the full interactive map
                </Link>
              </div>
            </div>
          </div>
          <BrandMapSection places={places} />
          <p className="small text-muted" style={{ marginTop: 18 }}>
            Company names and locations come from the SPS regional map. Listings do not indicate summit attendance or supplier qualification.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap photo-split reverse">
          <Photo file="workshop" alt="Three professionals collaborating around a table at the Automotive Packaging Summit" />
          <div>
            <Eyebrow>Connections with a purpose</Eyebrow>
            <h2>
              Start with
              <br />
              “Here’s my package.”
            </h2>
            <p className="lead">A shared challenge gives you a reason to talk. Meet engineers, brands, suppliers, and co-manufacturers while working through the choices in front of you.</p>
            <div className="conversation-prompts">
              <p>“Who can help us produce this differently?”</p>
              <p>“What would we need to test before changing it?”</p>
              <p>“Is there a regional partner we haven’t considered?”</p>
            </div>
            <div className="actions">
              <Link href="/people" className="btn btn-outline">
                Meet the right expertise
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section mint">
        <div className="wrap">
          <Eyebrow>Build a useful day</Eyebrow>
          <h2>
            Bring a challenge.
            <br />
            Leave with a direction.
          </h2>
          <div className="journey">
            <div>
              <span className="phase">Before you arrive</span>
              <h3>Choose your focus.</h3>
              <p>Define the package, the problem, and the improvement you want to explore.</p>
            </div>
            <div>
              <span className="phase">At the workshop</span>
              <h3>Work through options.</h3>
              <p>Discuss real samples, constraints, and the tradeoffs behind a change.</p>
            </div>
            <div>
              <span className="phase">Across the campus</span>
              <h3>Find the capability.</h3>
              <p>Connect your ideas with relevant expertise, suppliers, and testing resources.</p>
            </div>
            <div>
              <span className="phase">Back at work</span>
              <h3>Know the next step.</h3>
              <p>Bring back potential partners, questions to resolve, and an improvement concept to evaluate.</p>
            </div>
          </div>
          <div className="actions">
            <Link href="/my-summit" className="btn btn-dark">
              Start my summit plan
            </Link>
          </div>
        </div>
      </section>

      <People speakers={speakers} sponsors={sponsors} />
      <ClosingCta />
    </>
  );
}
