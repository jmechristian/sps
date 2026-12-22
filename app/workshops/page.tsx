import { Suspense } from "react";
import Link from "next/link";
import { CheckList, Eyebrow, Lenses, PageLinks, Photo } from "@/components/Blocks";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { WorkshopCatalog } from "@/components/WorkshopCatalog";
import { pageMetadata } from "@/lib/seo";
import { workshops } from "@/lib/workshops";

export const metadata = pageMetadata({
  title: "Workshops",
  description: "Twelve packaging workshops. Choose two morning and two afternoon sessions for your summit plan.",
  path: "/workshops",
});

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Workshops"
        title={
          <>
            Your package.
            <br />
            Your working session.
          </>
        }
        lede="Twelve packaging topics. Three connected lenses. Choose the workshops that help you explore your materials, process, and technology."
        extra={
          <PageLinks
            label="Workshop resources"
            items={[
              { href: "/workshops#catalog", label: "Explore all workshops" },
              { href: "/my-summit", label: "My Summit planner" },
              { href: "/workshops#what-to-bring", label: "What to bring" },
            ]}
          />
        }
      />
      <section className="section" id="catalog">
        <div className="wrap">
          <div className="intro-note" style={{ marginBottom: 32 }}>
            <strong>Build your day:</strong> Choose two morning and two afternoon workshops across four 30-minute rounds. Save your interests as you explore; saved selections are a planning aid, not a seat reservation.
          </div>
          <Suspense fallback={<p className="text-muted">Loading workshops…</p>}>
            <WorkshopCatalog workshops={workshops} />
          </Suspense>
        </div>
      </section>
      <section className="section white">
        <div className="wrap photo-split">
          <Photo
            src="/Workshops1.png"
            alt="A workshop facilitator leading a table discussion around a flip chart of packaging rules"
            width={1920}
            height={1080}
            objectPosition="center 28%"
          />
          <div>
            <Eyebrow>At the workshop table</Eyebrow>
            <h2>
              Work the problem
              <br />
              with the group.
            </h2>
            <p className="lead">
              Each session is built for a focused conversation around a real packaging challenge. Bring the question you want to make progress on and use the table to compare materials, process, and technology.
            </p>
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap">
          <Eyebrow light>Inside every workshop</Eyebrow>
          <h2>Look at the whole system.</h2>
          <Lenses />
        </div>
      </section>
      <section className="section white">
        <div className="wrap photo-split reverse">
          <Photo
            src="/Workshop2.png"
            alt="A packaging specialist measuring a folding carton with calipers at a worktable"
            width={1920}
            height={1080}
            objectPosition="72% 40%"
          />
          <div>
            <Eyebrow>Make the issue measurable</Eyebrow>
            <h2>
              Put a number
              <br />
              on the question.
            </h2>
            <p className="lead">
              Dimensions, materials, and performance targets turn a general concern into something a facilitator and the people around the table can actually work with.
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="what-to-bring">
        <div className="wrap photo-split">
          <Photo file="collaboration" alt="An expert and attendee examining packaging together at the Automotive Packaging Summit" />
          <div>
            <Eyebrow>Come ready to work</Eyebrow>
            <h2>
              Bring something
              <br />
              to put on the table.
            </h2>
            <p className="lead">A physical sample is a great starting point. Photos or a simple specification can also help people understand what you’re trying to improve.</p>
            <CheckList
              items={[
                "Your package, photographs, or a simple drawing.",
                "The product, supply chain, and operating constraints.",
                "One question you want to make progress on.",
                "Information you are comfortable discussing in a group.",
              ]}
            />
            <Link href="/my-summit" className="btn btn-dark">
              Write my packaging challenge
            </Link>
          </div>
        </div>
      </section>
      <ClosingCta title="Make your package the starting point." />
    </>
  );
}
