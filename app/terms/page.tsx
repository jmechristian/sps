import { PageHeader } from "@/components/PageHeader";
import { SchoolLink } from "@/components/SchoolLink";
import { EVENT } from "@/lib/event";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Event terms",
  description: "Registration terms for the Southeastern Packaging Summit.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow={EVENT.dates}
        title="Event"
        accent="terms."
        lede="What you are agreeing to when you register for the Southeastern Packaging Summit."
      />
      <section className="section">
        <div className="wrap narrow">
        <article className="form-panel">
          <section>
            <h2>Registration</h2>
            <p>
              A registration is for one person at the {EVENT.name}, {EVENT.dates}, at the {EVENT.venue} at {EVENT.campus}, {EVENT.address}, {EVENT.city}. The <SchoolLink className="text-link" /> produces the event.
            </p>
          </section>
          <section style={{ marginTop: 32 }}>
            <h2>Fee</h2>
            <p>
              The registration fee is $799/ticket. A valid voucher code, applied before payment, can reduce that amount. The total shown at checkout is the amount due.
            </p>
          </section>
          <section style={{ marginTop: 32 }}>
            <h2>Company limits</h2>
            <p>
              Solution providers are limited to one registration per company. Sponsors may register up to three people per company. Brand, packaging engineer, and procurement registrations do not have a company cap on this form.
            </p>
          </section>
          <section style={{ marginTop: 32 }}>
            <h2>Program</h2>
            <p>
              The published plan is a cocktail reception on {EVENT.reception} and a one-day summit on {EVENT.summit}, including hands-on Packaging Labs. Session details can be updated on this site as the program is set.
            </p>
          </section>
          <section style={{ marginTop: 32 }}>
            <h2>Questions</h2>
            <p>
              Questions about a registration, including a change of attendee, go to{" "}
              <a className="text-link" href={`mailto:${EVENT.email}`}>
                {EVENT.email}
              </a>{" "}
              or {EVENT.phone}.
            </p>
          </section>
        </article>
        </div>
      </section>
    </>
  );
}
