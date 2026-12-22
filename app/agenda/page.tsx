import Link from "next/link";
import { AgendaBoard } from "@/components/AgendaBoard";
import { ClosingCta } from "@/components/ClosingCta";
import { Eyebrow } from "@/components/Blocks";
import { PageHeader } from "@/components/PageHeader";
import { getEventContent } from "@/lib/appsync";
import { previewSessions } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Agenda",
  description: "The published April 19–20 program for the Southeastern Packaging Summit. All times are Eastern.",
  path: "/agenda",
});

export default async function AgendaPage() {
  const { sessions } = await getEventContent();
  const published = sessions.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="The program"
        title={
          <>
            A day of working.
            <br />
            A campus worth exploring.
          </>
        }
        lede="Start with campus tours and an opening reception on April 19. Return April 20 for packaging workshops, a few featured voices, and conversations built around what you need."
      />
      <section className="section">
        <div className="wrap">
          <AgendaBoard sessions={published ? sessions : previewSessions} preview={!published} />
        </div>
      </section>
      <section className="section mint">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>Your four workshop selections</Eyebrow>
              <h2>
                Make the day
                <br />
                relevant to your package.
              </h2>
            </div>
            <p>Select two morning topics and two afternoon topics. The catalog contains all 12 choices; you attend one topic in each 30-minute round.</p>
          </div>
          <div className="grid-2">
            <div className="travel-box">
              <h3>Morning working sessions</h3>
              <p>
                <strong>9:30–10:00 AM & 10:00–10:30 AM</strong>
              </p>
              <p>Corrugated · Paperboard · Glass · Metal · Wood & Crates · Returnables · Flexible Plastics</p>
              <Link href="/workshops?session=Morning" className="text-link">
                Explore morning topics
              </Link>
            </div>
            <div className="travel-box">
              <h3>Afternoon working sessions</h3>
              <p>
                <strong>1:15–1:45 PM & 1:45–2:15 PM</strong>
              </p>
              <p>Semi-rigid Plastics · Rigid Plastics · Packaging Solutions and Services · Human Factors · Printing & Color</p>
              <Link href="/workshops?session=Afternoon" className="text-link">
                Explore afternoon topics
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
