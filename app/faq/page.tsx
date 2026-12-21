import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { FaqList } from "@/components/FaqList";
import { PageHeader } from "@/components/PageHeader";
import { faqs } from "@/lib/content";
import { EVENT } from "@/lib/event";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Dates, audience, labs, registration, travel, and contact for the Southeastern Packaging Summit.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Questions & answers"
        title={
          <>
            Know what
            <br />
            you’re coming for.
          </>
        }
        lede="Practical answers about the working sessions, campus tours, registration, and your visit to Clemson."
      />
      <section className="section">
        <div className="wrap faq-layout">
          <aside className="faq-aside">
            <h3>Have a specific question?</h3>
            <p>Tell us what you’re trying to accomplish and we’ll help you find the right information.</p>
            <a href={`mailto:${EVENT.email}`} className="text-link">
              Email the summit team
            </a>
            <p>
              <a href="tel:8644125000">{EVENT.phone}</a>
            </p>
          </aside>
          <FaqList items={faqs} />
        </div>
      </section>
      <ClosingCta title="Come with a clear purpose." />
    </>
  );
}
