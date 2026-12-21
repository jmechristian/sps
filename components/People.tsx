import Link from "next/link";
import type { Speaker, Sponsor } from "@/lib/appsync";
import { Eyebrow } from "@/components/Blocks";

export function People({ speakers, sponsors }: { speakers: Speaker[]; sponsors: Sponsor[] }) {
  const featured = speakers[0];

  return (
    <section className="section white">
      <div className="wrap grid-2">
        <div>
          <Eyebrow>A few voices. A broader perspective.</Eyebrow>
          <h2>
            Ideas that inform
            <br />
            the work.
          </h2>
          <p className="lead">Featured conversations add context to a day built around your packaging, your choices, and your connections.</p>
        </div>
        {featured ? (
          <div className="speaker-feature">
            <div className="initials" aria-hidden="true">
              {featured.name
                .split(/\s+/)
                .map((part) => part[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div>
              <span className="badge">Announced speaker</span>
              <h3>{featured.name}</h3>
              <p>
                {[featured.jobTitle, featured.company].filter(Boolean).map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </p>
              {featured.presentationTitle ? <div className="speaker-topic">{featured.presentationTitle}</div> : null}
              <div className="actions">
                <Link href="/agenda" className="text-link">
                  See the full program
                </Link>
              </div>
            </div>
          </div>
        ) : (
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
              <p style={{ marginTop: 13 }}>Exploring new possibilities in packaging innovation.</p>
              <div className="actions">
                <Link href="/agenda" className="text-link">
                  See the full program
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      {sponsors.length > 0 ? (
        <div className="wrap" style={{ marginTop: 48 }}>
          <Eyebrow>Sponsors</Eyebrow>
          <ul className="grid-4" style={{ listStyle: "none", padding: 0 }}>
            {sponsors.map((sponsor) => (
              <li key={sponsor.id} className="travel-box" style={{ display: "grid", placeItems: "center", minHeight: 112 }}>
                {sponsor.logo ? <img src={sponsor.logo} alt={sponsor.name} style={{ maxHeight: 48, width: "auto" }} /> : <span>{sponsor.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
