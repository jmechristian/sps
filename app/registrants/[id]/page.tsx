import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/Blocks";
import { HotelQr } from "@/components/HotelQr";
import { PageHeader } from "@/components/PageHeader";
import { SummitPlanEditor } from "@/components/SummitPlanEditor";
import { SchoolLink } from "@/components/SchoolLink";
import { EVENT } from "@/lib/event";
import { ATTENDEE_LABELS, TICKET_PRICE, getRegistrant } from "@/lib/registrants";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Registration",
  description: "Your Southeastern Packaging Summit registration.",
  path: "/registrants",
  index: false,
});

export default function RegistrantPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <section className="section">
          <div className="wrap">
            <p className="text-muted">Loading your registration…</p>
          </div>
        </section>
      }
    >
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
    <>
      <PageHeader
        eyebrow="Your registration"
        title={name}
        lede={`${EVENT.dates} · ${EVENT.venue}, ${EVENT.city}${role ? ` · ${role}` : ""}`}
      />
      <section className="section">
        <div className="wrap dashboard-grid">
          <div className="dashboard-stack">
            <section className="form-panel">
              <Eyebrow>Status</Eyebrow>
              <span className={`badge${status.tone}`}>{status.label}</span>
              <p className="small text-muted" style={{ marginTop: 16 }}>
                {status.note}
              </p>
              <div className="review-line" style={{ marginTop: 22 }}>
                <strong>Amount paid</strong>
                <span>{amount}</span>
              </div>
              {registrant.discountCode && (
                <div className="review-line">
                  <strong>Voucher</strong>
                  <span>{registrant.discountCode}</span>
                </div>
              )}
              {registrant.paymentConfirmation && (
                <p className="small text-muted" style={{ marginTop: 16, overflowWrap: "anywhere" }}>
                  Payment reference {registrant.paymentConfirmation}
                </p>
              )}
              <div className="actions">
                {receipt && (
                  <a href={receipt} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Download receipt
                  </a>
                )}
                <Link href="/agenda" className="btn btn-outline">
                  View the agenda
                </Link>
                <Link href="/travel" className="btn btn-outline">
                  Travel and venue
                </Link>
                <a href={`mailto:${EVENT.email}`} className="btn btn-outline">
                  Contact the organizer
                </a>
              </div>
            </section>

            <section className="form-panel">
              <Eyebrow>Stay</Eyebrow>
              <h2>The James F. Martin Inn</h2>
              <p className="small text-muted">Stay on site, a short walk from the summit. The inn is holding rooms for April 19 and April 20.</p>
              <div style={{ marginTop: 22 }}>
                <HotelQr />
              </div>
            </section>
          </div>

          <div className="dashboard-stack">
            <section className="form-panel">
              <h2>Registration details</h2>
              <div className="registration-review">
                <Detail label="Name" value={name} />
                <Detail label="Registration type" value={label} />
                <Detail label="Email" value={registrant.email} href={registrant.email ? `mailto:${registrant.email}` : undefined} />
                <Detail label="Phone" value={phoneLabel(registrant.phone)} href={registrant.phone ? `tel:${registrant.phone}` : undefined} />
                <Detail label="Company" value={registrant.company ? withSchool(registrant.company) : null} />
                <Detail label="Title" value={registrant.jobTitle} />
                {registrant.discountCode && <Detail label="Voucher code" value={registrant.discountCode} />}
                {registrant.paymentConfirmation && <Detail label="Payment reference" value={registrant.paymentConfirmation} />}
              </div>
              {interests.length > 0 && (
                <div style={{ marginTop: 28 }}>
                  <h3>Interests</h3>
                  <div className="chip-row">
                    {interests.map((interest) => (
                      <span key={interest} className="badge">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {registrant.packagingChallenge && (
                <div style={{ marginTop: 28 }}>
                  <h3>{challengeLabel}</h3>
                  <p className="text-muted">{registrant.packagingChallenge}</p>
                </div>
              )}
              {registrant.buyerQuestion && (
                <div style={{ marginTop: 28 }}>
                  <h3>Buying opportunity</h3>
                  <p className="text-muted">{registrant.buyerQuestion}</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <Eyebrow>Summit plan</Eyebrow>
          <h2>Your workshops and brief</h2>
          <div style={{ marginTop: 28 }}>
            <SummitPlanEditor registrantId={registrant.id} />
          </div>
        </div>
      </section>
    </>
  );
}

function withSchool(value: string) {
  return value.split(/(Packaging School)/g).map((part, index) =>
    part === "Packaging School" ? (
      <SchoolLink key={index} className="text-link" />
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

function Detail({ label, value, href }: { label: string; value: React.ReactNode; href?: string }) {
  if (!value) return null;
  return (
    <div className="review-line">
      <strong>{label}</strong>
      <span>
        {href ? (
          <a href={href} className="text-link">
            {value}
          </a>
        ) : (
          value
        )}
      </span>
    </div>
  );
}

function statusCopy(status: string) {
  if (status === "APPROVED") {
    return {
      label: "Confirmed",
      note: "You are confirmed for the summit.",
      tone: " dark-badge",
    };
  }
  if (status === "PENDING") {
    return {
      label: "Pending",
      note: (
        <>
          We have your registration. The <SchoolLink className="text-link" /> will email you when it is confirmed.
        </>
      ),
      tone: " orange",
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
    tone: "",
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
