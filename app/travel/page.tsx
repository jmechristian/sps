import type { Metadata } from "next";
import { HotelQr } from "@/components/HotelQr";
import { PageHeader } from "@/components/PageHeader";
import { PhotoSlot } from "@/components/PhotoSlot";
import { venueShots } from "@/lib/content";
import { EVENT } from "@/lib/event";
import { ROOM_BLOCK_RELEASE, roomBlock } from "@/lib/room-block";

export const metadata: Metadata = {
  title: "Travel",
  description: "Madren Conference Center at Clemson University. Airports, parking, and where to stay.",
};

const maps = "https://www.google.com/maps/search/?api=1&query=Madren+Conference+Center+230+Madren+Center+Drive+Clemson+SC";

export default function TravelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Clemson, South Carolina"
        title="Getting to"
        accent="Madren."
        lede="The summit is at the Madren Conference Center on the Clemson University campus. The James F. Martin Inn, on the same property, is holding a room block for the summit."
      />
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="rounded-3xl border border-navy/10 bg-paper p-7">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Stay</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">The James F. Martin Inn</h2>
          <p className="mt-3 max-w-3xl leading-snug text-deep/80">
            Rooms are held for the nights of April 19 and April 20, 2027. The count is how many rooms are in the block, and the rate is per night. The block is released {ROOM_BLOCK_RELEASE}.
          </p>
          <HotelQr className="mt-8 max-w-xl" />
          <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-navy/15 font-display text-xs font-semibold uppercase tracking-[0.12em] text-navy">
                    <th className="py-3 pr-4 font-semibold">Room</th>
                    <th className="px-3 py-3 font-semibold">Rate</th>
                    <th className="px-3 py-3 font-semibold">Mon, April 19</th>
                    <th className="py-3 pl-3 font-semibold">Tue, April 20</th>
                  </tr>
                </thead>
                <tbody>
                  {roomBlock.map((row) => (
                    <tr key={row.room} className="border-b border-navy/10 text-deep">
                      <td className="py-3 pr-4">{row.room}</td>
                      <td className="px-3 py-3">${row.rate}</td>
                      <td className="px-3 py-3">{row.monday}</td>
                      <td className="py-3 pl-3">{row.tuesday}</td>
                    </tr>
                  ))}
                  <tr className="font-display font-semibold text-deep">
                    <td className="py-3 pr-4">Total rooms</td>
                    <td className="px-3 py-3" />
                    <td className="px-3 py-3">{roomBlock.reduce((sum, row) => sum + row.monday, 0)}</td>
                    <td className="py-3 pl-3">{roomBlock.reduce((sum, row) => sum + row.tuesday, 0)}</td>
                  </tr>
                </tbody>
              </table>
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Venue</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">{EVENT.venue}</h2>
            <p className="mt-3 leading-snug text-deep/80">
              {EVENT.address}
              <br />
              {EVENT.city}
              <br />
              {EVENT.campus}
            </p>
            <p className="mt-3 text-deep/70">
              Venue desk:{" "}
              <a className="underline decoration-orange underline-offset-4" href="tel:8646567155">
                {EVENT.venuePhone}
              </a>
              {" · "}
              <a className="underline decoration-orange underline-offset-4" href="mailto:madren@clemson.edu">
                madren@clemson.edu
              </a>
            </p>
            <a
              href={maps}
              className="mt-5 inline-flex rounded-full bg-navy px-4 py-2 font-display text-sm font-semibold text-cream transition hover:bg-ink"
            >
              Open in Maps
            </a>
          </section>
          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Airports</p>
            <ul className="mt-4 space-y-4">
              <li>
                <p className="font-display text-lg font-semibold">Greenville-Spartanburg (GSP)</p>
                <p className="text-deep/75">Closest major airport. About an hour from campus.</p>
              </li>
              <li>
                <p className="font-display text-lg font-semibold">Charlotte (CLT) and Atlanta (ATL)</p>
                <p className="text-deep/75">Longer drives, useful if GSP connections are thin.</p>
              </li>
            </ul>
          </section>
          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">Parking</p>
            <p className="mt-3 leading-snug text-deep/80">
              The Conference Center and Inn has on-site parking. Arrival instructions will be confirmed closer to April 2027.
            </p>
          </section>
        </div>
        <div className="grid gap-4">
          {venueShots.map((shot) => (
            <PhotoSlot key={shot.image} file={shot.image} label={shot.label} caption={shot.caption} />
          ))}
        </div>
      </div>
    </>
  );
}
