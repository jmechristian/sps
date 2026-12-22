import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, Eyebrow } from "@/components/Blocks";
import { PageHeader } from "@/components/PageHeader";
import { SaveWorkshopButton, WorkshopCard } from "@/components/WorkshopCard";
import { pageMetadata } from "@/lib/seo";
import { getWorkshop, workshops } from "@/lib/workshops";

export function generateStaticParams() {
  return workshops.map((workshop) => ({ slug: workshop.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) return { title: "Workshop" };
  return pageMetadata({
    title: workshop.title,
    description: workshop.summary,
    path: `/workshops/${workshop.id}`,
  });
}

export default async function WorkshopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workshop = getWorkshop(slug);
  if (!workshop) notFound();
  const related = workshops.filter((item) => item.id !== workshop.id && item.group === workshop.group).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`Workshop · ${workshop.group}`}
        title={workshop.title}
        lede={workshop.subtitle}
        extra={
          <div className="chip-row" style={{ marginTop: 25 }}>
            <span className="badge">30-minute working session</span>
            <span className="badge">Materials · Process · Technology</span>
          </div>
        }
      />
      <section className="section">
        <div className="wrap detail-layout">
          <div className="detail-content">
            <section>
              <Eyebrow>The challenge</Eyebrow>
              <h2>
                {workshop.shortTitle},
                <br />
                with your constraints in view.
              </h2>
              <p>{workshop.challenge}</p>
            </section>
            <section>
              <h2>Three connected lenses.</h2>
              <div className="lens-rows">
                {Object.entries(workshop.lensDetails).map(([label, body]) => (
                  <div key={label} className="lens-row">
                    <h3>{label}</h3>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h2>What you’ll work through.</h2>
              <ul>
                {workshop.activities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="takeaway">
              <h3>A useful next step.</h3>
              <p>{workshop.takeaway}</p>
            </section>
            <section>
              <h2>Bring to the table.</h2>
              <CheckList items={workshop.bring} />
              <p className="small">Use a sample, image, or information you can share with a group. No confidential specification is required.</p>
            </section>
            <section>
              <h2>People to seek out.</h2>
              <p style={{ marginBottom: 20 }}>Use these expertise areas to guide your conversations. Facilitator and participating company names will be added as confirmed.</p>
              <div className="chip-row">
                {workshop.expertiseNeeded.map((item) => (
                  <span key={item} className="badge">
                    {item}
                  </span>
                ))}
              </div>
            </section>
            <section>
              <h2>Capabilities to explore.</h2>
              <div className="topic-links">
                {workshop.relatedCapabilities.map((item) => (
                  <Link key={item} href={`/suppliers?q=${encodeURIComponent(item)}`}>
                    {item}
                  </Link>
                ))}
              </div>
              <p className="small" style={{ marginTop: 18 }}>
                Discover the capabilities to look for, then identify the provider and validation questions for your project.
              </p>
            </section>
          </div>
          <aside className="detail-aside">
            <Eyebrow>Your workshop plan</Eyebrow>
            <h3>{workshop.shortTitle}</h3>
            <dl>
              <div>
                <dt>When</dt>
                <dd>April 20</dd>
              </div>
              <div>
                <dt>Session</dt>
                <dd>{workshop.group}</dd>
              </div>
              <div>
                <dt>Length</dt>
                <dd>30 minutes</dd>
              </div>
              <div>
                <dt>Facilitator</dt>
                <dd>To be announced</dd>
              </div>
            </dl>
            <SaveWorkshopButton workshop={workshop} large />
            <p className="small text-muted" style={{ marginTop: 17 }}>
              Save up to two {workshop.group.toLowerCase()} interests. This does not reserve a seat.
            </p>
            <div style={{ marginTop: 24, borderTop: "1px solid var(--line)", paddingTop: 20 }}>
              <strong className="small">Especially relevant for</strong>
              <ul className="small text-muted">
                {workshop.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Link href="/workshops" className="text-link">
              Browse all workshops
            </Link>
          </aside>
        </div>
      </section>
      {related.length > 0 ? (
        <section className="section white">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Eyebrow>Keep exploring</Eyebrow>
                <h2>Other working sessions.</h2>
              </div>
              <Link href="/my-summit" className="text-link">
                View my summit plan
              </Link>
            </div>
            <div className="grid-3">
              {related.map((item) => (
                <WorkshopCard key={item.id} workshop={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
