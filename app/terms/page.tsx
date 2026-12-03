import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SchoolLink } from "@/components/SchoolLink";
import { EVENT } from "@/lib/event";

export const metadata: Metadata = {
  title: "Event terms",
  description: "Registration terms for the Southeastern Packaging Summit.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow={EVENT.dates}
        title="Event"
        accent="terms."
        lede="What you are agreeing to when you register for the Southeastern Packaging Summit."
      />
      <div className="mx-auto max-w-3xl px-5 py-20">
        <article className="space-y-8 rounded-3xl border border-navy/10 bg-paper p-7 text-lg leading-snug text-deep/80 md:p-10">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Registration</h2>
            <p className="mt-3">
              A registration is for one person at the {EVENT.name}, {EVENT.dates}, at the {EVENT.venue} at {EVENT.campus}, {EVENT.address}, {EVENT.city}. The <SchoolLink className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange" /> produces the event.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Fee</h2>
            <p className="mt-3">
              The registration fee is $799/ticket. A valid voucher code, applied before payment, can reduce that amount. The total shown at checkout is the amount due.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Company limits</h2>
            <p className="mt-3">
              Solution providers are limited to one registration per company. Sponsors may register up to three people per company. Brand, packaging engineer, and procurement registrations do not have a company cap on this form.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Program</h2>
            <p className="mt-3">
              The published plan is a cocktail reception on {EVENT.reception} and a one-day summit on {EVENT.summit}, including hands-on Packaging Labs. Session details can be updated on this site as the program is set.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Questions</h2>
            <p className="mt-3">
              Questions about a registration, including a change of attendee, go to{" "}
              <a className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange" href={`mailto:${EVENT.email}`}>
                {EVENT.email}
              </a>{" "}
              or {EVENT.phone}.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
