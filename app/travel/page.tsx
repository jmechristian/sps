import Image from "next/image";
import Link from "next/link";
import { Eyebrow, PageLinks } from "@/components/Blocks";
import { HotelQr } from "@/components/HotelQr";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { EVENT } from "@/lib/event";
import { roomBlock } from "@/lib/room-block";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Plan your visit",
  description: "Hotel, directions, and the Madren Conference Center at Clemson University.",
  path: "/travel",
});

const maps = "https://www.google.com/maps/search/?api=1&query=Madren+Conference+Center+230+Madren+Center+Drive+Clemson+SC";
const booking = "https://reservations.travelclick.com/110465?groupID=5509073";

export default function TravelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Plan your visit"
        title={
          <>
            Come for the work.
            <br />
            Stay close to it.
          </>
        }
        lede="The summit meets at the Madren Conference Center on the Clemson University campus. The James F. Martin Inn is on the same property, with a published summit room block."
        extra={
          <PageLinks
            label="Visit planning resources"
            items={[
              { href: "/travel#hotel", label: "Hotel & room block" },
              { href: "/travel#getting-here", label: "Directions & parking" },
              { href: "/faq", label: "FAQs" },
            ]}
          />
        }
      />
      <section className="section">
        <div className="wrap grid-2">
          <div className="location-panel">
            <Image
              src="/madren-aerial.jpg"
              alt="Aerial view of Madren Conference Center and the James F. Martin Inn beside Lake Hartwell"
              width={4648}
              height={2615}
              className="location-panel-photo"
              sizes="(max-width: 980px) 100vw, 50vw"
            />
            <div className="location-panel-content">
              <div>
                <Eyebrow light>The summit venue</Eyebrow>
                <h3>
                  Madren
                  <br />
                  Conference Center
                </h3>
                <p>
                  {EVENT.address}
                  <br />
                  {EVENT.city}
                  <br />
                  {EVENT.campus}
                </p>
              </div>
              <div className="actions">
                <a href={maps} className="btn btn-white" target="_blank" rel="noopener noreferrer">
                  Open directions
                </a>
              </div>
            </div>
          </div>
          <div id="hotel">
            <Eyebrow>The on-site hotel</Eyebrow>
            <h2>
              The James F.
              <br />
              Martin Inn
            </h2>
            <p className="lead">Keep the trip simple with a room a short walk from the summit.</p>
            <div className="hotel-rate" style={{ marginTop: 28 }}>
              $155–185 <small>published room rates</small>
            </div>
            <p className="small text-muted" style={{ marginTop: 13 }}>
              Availability, taxes, fees, and booking terms are set by the hotel. Confirm them in the booking system.
            </p>
            <div className="actions">
              <a href={booking} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                View the summit room block
              </a>
            </div>
            <div style={{ marginTop: 28 }}>
              <HotelQr />
            </div>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Published room options</Eyebrow>
              <h2>A room for your stay.</h2>
            </div>
            <p>These are the rates listed on the current summit website. The booking cutoff needs confirmation.</p>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Room</th>
                  <th scope="col">Published rate</th>
                </tr>
              </thead>
              <tbody>
                {roomBlock.map((row) => (
                  <tr key={row.room}>
                    <td>{row.room}</td>
                    <td>${row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section" id="getting-here">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Getting here</Eyebrow>
              <h2>
                Plan around
                <br />
                the full experience.
              </h2>
            </div>
          </div>
          <div className="grid-3">
            <article className="travel-box">
              <Icon name="globe" />
              <h3>Flying in</h3>
              <p>The current travel page identifies Greenville-Spartanburg (GSP) as the closest major airport, about an hour from campus. Charlotte (CLT) and Atlanta (ATL) are longer-drive alternatives.</p>
            </article>
            <article className="travel-box">
              <Icon name="pin" />
              <h3>Driving & parking</h3>
              <p>The Conference Center and Inn have on-site parking. Event arrival instructions, any parking requirements, and tour meeting points will be confirmed closer to the summit.</p>
              <a href={maps} className="text-link" target="_blank" rel="noopener noreferrer">
                Open directions
              </a>
            </article>
            <article className="travel-box">
              <Icon name="calendar" />
              <h3>When to arrive</h3>
              <p>Campus tours begin at noon on April 19 in the published program. The opening reception is 5:30–7:00 PM. The April 20 program begins with breakfast and networking at 7:30 AM.</p>
              <Link href="/agenda" className="text-link">
                Review the two-day program
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section mint">
        <div className="wrap grid-2">
          <div>
            <Eyebrow>Make the most of campus</Eyebrow>
            <h2>
              Leave time
              <br />
              to explore.
            </h2>
            <p className="lead">Facility tours are part of the planned April 19 experience. Check the tour details as you plan your arrival.</p>
            <Link href="/ecosystem#tours" className="btn btn-dark">
              Explore the tour schedule
            </Link>
          </div>
          <div className="travel-box">
            <h3>Need help with your visit?</h3>
            <p>For summit participation, tours, or accommodation questions, contact the organizing team.</p>
            <p>
              <a href={`mailto:${EVENT.email}`}>{EVENT.email}</a>
              <br />
              <a href="tel:8644125000">{EVENT.phone}</a>
            </p>
            <p style={{ marginTop: 25 }}>
              Venue desk:
              <br />
              <a href="tel:8646567155">{EVENT.venuePhone}</a>
              <br />
              <a href="mailto:madren@clemson.edu">madren@clemson.edu</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
