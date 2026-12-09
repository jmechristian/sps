import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HotelQr } from "@/components/HotelQr";
import { SchoolLink } from "@/components/SchoolLink";
import { EVENT } from "@/lib/event";
import { ATTENDEE_LABELS, TICKET_PRICE, getRegistrant } from "@/lib/registrants";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Registration",
  description: "Your Southeastern Packaging Summit registration.",
};

const kicker = "font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange";
const secondaryButton =
  "inline-flex w-full items-center justify-center rounded-full border border-navy/15 px-5 py-3 font-display text-sm font-semibold text-navy transition hover:border-orange hover:text-orange";

export default function RegistrantPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-20 text-deep/70">Loading your registration…</p>}>
      <RegistrantDashboard params={params} />
    </Suspense>
  );
}

async function RegistrantDashboard({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const registrant = await getRegistrant(id);
  if (!registrant) notFound();

  const name = [registrant.firstName, registrant.lastName].filter(Boolean).join(" ") || "Registrant";
  const role = [registrant.jobTitle, registrant.company].filter(Boolean).join(" · ");
  const status = statusCopy(registrant.status);
  const receipt = receiptUrl(registrant.invoice);
  const amount = registrant.totalAmount === TICKET_PRICE ? `$${TICKET_PRICE.toLocaleString("en-US")}/ticket` : `$${registrant.totalAmount.toLocaleString("en-US")}`;
  const label = ATTENDEE_LABELS[registrant.attendeeType] || registrant.attendeeType;
  const interests = [...registrant.interests];
  if (registrant.otherInterest && !interests.includes(registrant.otherInterest)) interests.push(registrant.otherInterest);
  const challengeLabel = registrant.attendeeType === "BRAND" || registrant.attendeeType === "OEM" ? "Packaging challenge" : "Solutions";

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <header className="max-w-3xl">
        <p className={kicker}>Your registration</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance text-deep sm:text-5xl">{name}</h1>
        {role && <p className="mt-4 leading-snug text-deep/75">{withSchool(role)}</p>}
        <p className="mt-2 leading-snug text-deep/75">
          {EVENT.dates} · {EVENT.venue}, {EVENT.city}
        </p>
      </header>

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <p className={kicker}>Status</p>
            <p className={`mt-4 inline-flex rounded-full px-3 py-1 font-display text-xs font-semibold uppercase tracking-[0.14em] ${status.tone}`}>{status.label}</p>
            <p className="mt-4 leading-snug text-deep/80">{status.note}</p>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-navy/10 pt-5">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">Amount paid</p>
                {registrant.discountCode && <p className="mt-2 text-deep/70">Voucher {registrant.discountCode}</p>}
              </div>
              <p className="font-display text-3xl font-semibold tracking-tight text-deep">{amount}</p>
            </div>
            {registrant.paymentConfirmation && (
              <p className="mt-4 break-all text-sm leading-snug text-deep/60">Payment reference {registrant.paymentConfirmation}</p>
            )}
            <div className="mt-6 grid gap-3">
              {receipt && (
                <a href={receipt} target="_blank" rel="noopener noreferrer" className={`${buttonClass} w-full`}>
                  Download receipt
                </a>
              )}
              <Link href="/agenda" className={secondaryButton}>
                View the agenda
              </Link>
              <Link href="/travel" className={secondaryButton}>
                Travel and venue
              </Link>
              <a href={`mailto:${EVENT.email}`} className={secondaryButton}>
                Contact the organizer
              </a>
            </div>
          </section>

          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <p className={kicker}>Stay</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-deep">The James F. Martin Inn</h2>
            <p className="mt-3 leading-snug text-deep/75">Stay on site, a short walk from the summit. The inn is holding rooms for April 19 and April 20.</p>
            <HotelQr className="mt-6" />
          </section>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-3xl border border-navy/10 bg-paper p-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-deep">Registration details</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <Detail label="Name" value={name} />
              <Detail label="Registration type" value={label} />
              <Detail label="Email" value={registrant.email} href={registrant.email ? `mailto:${registrant.email}` : undefined} wide />
              <Detail label="Phone" value={phoneLabel(registrant.phone)} href={registrant.phone ? `tel:${registrant.phone}` : undefined} />
              <Detail label="Company" value={registrant.company ? withSchool(registrant.company) : null} />
              <Detail label="Title" value={registrant.jobTitle} />
              {registrant.discountCode && <Detail label="Voucher code" value={registrant.discountCode} />}
              {registrant.paymentConfirmation && <Detail label="Payment reference" value={registrant.paymentConfirmation} />}
            </dl>
            {interests.length > 0 && (
              <div className="mt-8 border-t border-navy/10 pt-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">Interests</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <li key={interest} className="rounded-full bg-cream-deep px-4 py-1.5 text-deep">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {registrant.packagingChallenge && (
              <div className="mt-8 border-t border-navy/10 pt-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">{challengeLabel}</h3>
                <p className="mt-3 max-w-3xl leading-snug text-deep/80">{registrant.packagingChallenge}</p>
              </div>
            )}
            {registrant.buyerQuestion && (
              <div className="mt-8 border-t border-navy/10 pt-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">Buying opportunity</h3>
                <p className="mt-3 max-w-3xl leading-snug text-deep/80">{registrant.buyerQuestion}</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function withSchool(value: string) {
  return value.split(/(Packaging School)/g).map((part, index) =>
    part === "Packaging School" ? (
      <SchoolLink key={index} className="underline decoration-orange/50 underline-offset-4 hover:text-orange" />
    ) : (
      part
    ),
  );
}

function phoneLabel(value: string | null) {
  if (!value) return null;
  const digits = value.replace(/\D/g, "");
  const local = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (local.length !== 10) return value;
  return `${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
}

function Detail({ label, value, href, wide = false }: { label: string; value: React.ReactNode; href?: string; wide?: boolean }) {
  if (!value) return null;
  return (
    <div className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">{label}</dt>
      <dd className="mt-2 leading-snug break-words text-deep">
        {href ? (
          <a href={href} className="underline decoration-orange/50 underline-offset-4 hover:text-orange">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

function statusCopy(status: string) {
  if (status === "APPROVED") {
    return {
      label: "Confirmed",
      note: "You are confirmed for the summit.",
      tone: "bg-navy text-cream",
    };
  }
  if (status === "PENDING") {
    return {
      label: "Pending",
      note: (
        <>
          We have your registration. The <SchoolLink className="underline decoration-orange/50 underline-offset-4 hover:text-orange" /> will email you when it is confirmed.
        </>
      ),
      tone: "bg-gold/30 text-deep",
    };
  }
  const label = status
    .toLowerCase()
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return {
    label: label || "In review",
    note: "Contact the organizer if you need an update on this registration.",
    tone: "bg-cream-deep text-deep",
  };
}

function receiptUrl(invoice: string | null) {
  if (!invoice) return null;
  try {
    const url = new URL(invoice);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}
