"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CheckList, Eyebrow } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { RegistrationCheckout } from "@/components/RegistrationCheckout";
import { EVENT } from "@/lib/event";
import { readStoredPlan, rememberRegistrant } from "@/lib/summit-plan";

const steps = ["About you", "Your goals", "Payment", "Confirmation"];
const price = 799;
const ticketLabel = `$${price.toLocaleString("en-US")}/ticket`;

const attendeeTypes = [
  {
    id: "brand",
    label: "Brand owners / packaging engineers / procurement",
    limit: "",
  },
  {
    id: "provider",
    label: "Solution provider",
    limit: "1 registration per solution provider company.",
  },
  {
    id: "sponsor",
    label: "Sponsor",
    limit: "Up to 3 registrations per company.",
  },
] as const;

const brandPrompt = "Describe your current packaging challenge and what you are looking to accomplish at this event";
const solutionPrompt = "Describe your leading solution(s) and the types of packaging or services you offer";

type AttendeeType = (typeof attendeeTypes)[number]["id"];

const otherInterest = "Other (describe)";

const interests = [
  "Paper and corrugated",
  "Plastics (e.g. bottles, films, bags, trays, foam)",
  "Metals (e.g. aluminum and steel cans, foil, and metal drums)",
  "Glass (e.g. bottles, jars)",
  "Wood (e.g. pallets, crates)",
  "Order assembly and fulfillment",
  "3rd party logistics",
  "Co-packaging / co-manufacturing",
  "Small-batch production / pilot plants",
  "Reusable packaging",
  "Protective packaging and dunnage",
  "Returnable packaging and tracking",
  "Bio-based materials",
  "Product and package testing",
  "Medical packaging",
  "Package design and/or prototyping",
  "Printing and color alignment",
  otherInterest,
];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  attendeeType: AttendeeType;
  challenge: string;
  solution: string;
  opportunity: string;
  interests: string[];
  otherInterest: string;
  coupon: string;
  terms: boolean;
};

const empty: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  jobTitle: "",
  attendeeType: "brand",
  challenge: "",
  solution: "",
  opportunity: "",
  interests: [],
  otherInterest: "",
  coupon: "",
  terms: false,
};

export function RegisterWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState<number | null>(null);
  const [checkingCode, setCheckingCode] = useState(false);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [covered, setCovered] = useState(false);
  const [registrantId, setRegistrantId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const savingRef = useRef(false);
  const checkedOut = Boolean(paymentIntentId) || covered;
  const amountDue = discountApplied ? (discountAmount ?? 0) : price;

  const selected = attendeeTypes.find((type) => type.id === form.attendeeType) ?? attendeeTypes[0];

  function update<K extends keyof FormState>(name: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function toggleInterest(value: string) {
    setForm((current) => {
      const selected = current.interests.includes(value);
      return {
        ...current,
        interests: selected ? current.interests.filter((item) => item !== value) : [...current.interests, value],
        otherInterest: value === otherInterest && selected ? "" : current.otherInterest,
      };
    });
    if (value === otherInterest) {
      setErrors((current) => {
        if (!current.otherInterest) return current;
        const next = { ...current };
        delete next.otherInterest;
        return next;
      });
    }
  }

  function validate(index: number) {
    const next: Record<string, string> = {};
    if (index === 0) {
      if (!form.firstName.trim()) next.firstName = "First name is required.";
      if (!form.lastName.trim()) next.lastName = "Last name is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email.";
      if (!form.phone.trim()) next.phone = "Phone number is required.";
      if (!form.company.trim()) next.company = "Company name is required.";
      if (!form.jobTitle.trim()) next.jobTitle = "Job title is required.";
      if (form.attendeeType === "brand" && !form.challenge.trim()) next.challenge = "Describe your current packaging challenge and what you are looking to accomplish at this event.";
      if ((form.attendeeType === "provider" || form.attendeeType === "sponsor") && !form.solution.trim()) {
        next.solution = "Describe your leading solutions and the types of packaging or services you offer.";
      }
    }
    if (index === 1 && form.interests.includes(otherInterest) && !form.otherInterest.trim()) {
      next.otherInterest = "Describe the other interest.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function continueStep() {
    if (!validate(step)) return;
    setStep((value) => Math.min(2, value + 1));
  }

  function changeCoupon(value: string) {
    update("coupon", value);
    if (discountApplied) {
      setDiscountApplied(false);
      setDiscountAmount(null);
    }
    setErrors((current) => {
      if (!current.coupon) return current;
      const next = { ...current };
      delete next.coupon;
      return next;
    });
  }

  async function applyDiscount() {
    if (checkedOut) return;
    if (!form.coupon.trim()) {
      setErrors((current) => ({ ...current, coupon: "Please enter a voucher code" }));
      setDiscountApplied(false);
      return;
    }
    setCheckingCode(true);
    try {
      const response = await fetch("/api/discount-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: form.coupon }),
      });
      const data = (await response.json()) as { error?: string; amount?: number };
      if (!response.ok || typeof data.amount !== "number") {
        setDiscountApplied(false);
        setDiscountAmount(null);
        setErrors((current) => ({ ...current, coupon: data.error || "Invalid voucher code" }));
        return;
      }
      setDiscountAmount(data.amount);
      setDiscountApplied(true);
      setForm((current) => ({ ...current, coupon: current.coupon.trim() }));
      setErrors((current) => {
        if (!current.coupon) return current;
        const next = { ...current };
        delete next.coupon;
        return next;
      });
    } catch {
      setDiscountApplied(false);
      setDiscountAmount(null);
      setErrors((current) => ({ ...current, coupon: "Could not check that code. Try again." }));
    } finally {
      setCheckingCode(false);
    }
  }

  function removeDiscount() {
    if (checkedOut) return;
    setDiscountApplied(false);
    setDiscountAmount(null);
    update("coupon", "");
  }

  function requireTerms() {
    if (form.terms) return true;
    setErrors((current) => ({ ...current, terms: "Accept the event terms to continue." }));
    return false;
  }

  async function completeRegistration(intentId: string | null) {
    if (savingRef.current || registrantId) return;
    savingRef.current = true;
    setSaving(true);
    setSaveError("");
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          company: form.company,
          jobTitle: form.jobTitle,
          attendeeType: form.attendeeType,
          challenge: form.challenge,
          solution: form.solution,
          opportunity: form.opportunity,
          interests: form.interests,
          otherInterest: form.otherInterest,
          coupon: discountApplied ? form.coupon : "",
          terms: form.terms,
          paymentIntentId: intentId,
          summitPlan: readStoredPlan(),
        }),
      });
      const data = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !data.id) throw new Error(data.error || "Could not save the registration.");
      rememberRegistrant(data.id);
      setRegistrantId(data.id);
      setStep(3);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not save the registration.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <div className="form-layout">
      <div className="form-panel">
        <div className="form-steps" aria-label="Registration progress">
          {steps.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`form-step${index === step ? " active" : ""}`}
              onClick={() => {
                if (index < step && !registrantId) setStep(index);
              }}
            >
              <b>{index + 1}</b>
              {label}
            </button>
          ))}
        </div>

        {step === 0 && (
          <div>
            <h2>Let’s start with you.</h2>
            <p className="small text-muted">Required fields are marked *.</p>
            <div className="form-grid">
              <Field label="First name *" value={form.firstName} error={errors.firstName} onChange={(value) => update("firstName", value)} />
              <Field label="Last name *" value={form.lastName} error={errors.lastName} onChange={(value) => update("lastName", value)} />
              <Field label="Email address *" type="email" value={form.email} error={errors.email} onChange={(value) => update("email", value)} />
              <Field label="Phone number *" type="tel" value={form.phone} error={errors.phone} onChange={(value) => update("phone", value)} />
              <Field label="Company name *" value={form.company} error={errors.company} onChange={(value) => update("company", value)} />
              <Field label="Job title *" value={form.jobTitle} error={errors.jobTitle} onChange={(value) => update("jobTitle", value)} />
              <div className="field full">
                <label htmlFor="attendee-type">I’m attending as *</label>
                <select id="attendee-type" value={form.attendeeType} onChange={(event) => update("attendeeType", event.target.value as AttendeeType)}>
                  {attendeeTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="small text-muted" style={{ marginTop: 20 }}>
              Current policy: one registration per solution provider company; up to three per sponsoring company.
            </p>
            {form.attendeeType === "brand" ? (
              <div className="form-grid">
                <TextArea label={brandPrompt} value={form.challenge} error={errors.challenge} onChange={(value) => update("challenge", value)} />
              </div>
            ) : (
              <div className="form-grid">
                <TextArea label={solutionPrompt} value={form.solution} error={errors.solution} onChange={(value) => update("solution", value)} />
              </div>
            )}
            <div className="form-foot">
              <button type="button" className="btn btn-primary" onClick={continueStep}>
                Continue to my goals
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2>
              What would make
              <br />
              the trip worthwhile?
            </h2>
            <fieldset style={{ border: 0, padding: 0, margin: "25px 0 0" }}>
              <legend className="small" style={{ fontWeight: 650 }}>
                Interest areas
              </legend>
              <div className="interests-grid">
                {interests.map((item) => (
                  <label key={item} className="interest-option">
                    <input type="checkbox" checked={form.interests.includes(item)} onChange={() => toggleInterest(item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {form.interests.includes(otherInterest) && (
              <div className="form-grid">
                <Field label="Please describe" value={form.otherInterest} error={errors.otherInterest} onChange={(value) => update("otherInterest", value)} full />
              </div>
            )}
            <div className="form-foot actions">
              <button type="button" className="btn btn-outline" onClick={() => setStep(0)}>
                Back
              </button>
              <button type="button" className="btn btn-primary" onClick={continueStep}>
                Continue to payment
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2>Review and pay.</h2>
            <p className="small text-muted">Confirm the details below, then complete payment to finish registration.</p>
            <div className="registration-review">
              <div className="review-line">
                <strong>Name</strong>
                <span>
                  {form.firstName} {form.lastName}
                </span>
              </div>
              <div className="review-line">
                <strong>Email</strong>
                <span>{form.email}</span>
              </div>
              <div className="review-line">
                <strong>Company</strong>
                <span>{form.company}</span>
              </div>
              <div className="review-line">
                <strong>Attending as</strong>
                <span>{selected.label}</span>
              </div>
              <div className="review-line">
                <strong>Total</strong>
                <span>{amountDue === price ? ticketLabel : `$${amountDue.toLocaleString("en-US")}`}</span>
              </div>
            </div>
            {selected.limit ? <p className="small text-muted" style={{ marginTop: 16 }}>{selected.limit}</p> : null}
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="voucher">Voucher code</label>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <input
                    id="voucher"
                    value={form.coupon}
                    onChange={(event) => changeCoupon(event.target.value)}
                    disabled={discountApplied || checkedOut}
                    placeholder="Enter code"
                    aria-invalid={Boolean(errors.coupon)}
                    style={{ flex: 1 }}
                  />
                  {discountApplied ? (
                    <button type="button" className="btn btn-outline" onClick={removeDiscount} disabled={checkedOut}>
                      Remove
                    </button>
                  ) : (
                    <button type="button" className="btn btn-dark" onClick={applyDiscount} disabled={checkingCode || checkedOut}>
                      {checkingCode ? "Checking…" : "Apply"}
                    </button>
                  )}
                </div>
                {errors.coupon && <small>{errors.coupon}</small>}
                {discountApplied && <small>Code applied. Registration is {amountDue === price ? ticketLabel : `$${amountDue.toLocaleString("en-US")}`}.</small>}
              </div>
            </div>
            <label className="checkbox-line">
              <input type="checkbox" checked={form.terms} onChange={(event) => update("terms", event.target.checked)} />
              <span>
                I agree to the{" "}
                <Link href="/terms" target="_blank" rel="noopener noreferrer" className="text-link">
                  event terms
                </Link>
                .
              </span>
            </label>
            {errors.terms && <p className="small" style={{ color: "var(--orange-dark)" }}>{errors.terms}</p>}
            <RegistrationCheckout
              key={amountDue}
              amount={amountDue}
              coupon={discountApplied ? form.coupon : ""}
              payer={{
                firstName: form.firstName,
                lastName: form.lastName,
                email: form.email,
                phone: form.phone,
                company: form.company,
                attendeeType: selected.label,
              }}
              locked={checkedOut}
              accepted={form.terms}
              onNeedTerms={() => {
                requireTerms();
              }}
              onCovered={() => {
                setCovered(true);
                void completeRegistration(null);
              }}
              onPaid={(id) => {
                setPaymentIntentId(id);
                void completeRegistration(id);
              }}
            />
            {saveError && <p className="form-error" style={{ display: "block" }}>{saveError}</p>}
            {checkedOut && !registrantId && (
              <button type="button" className="btn btn-dark" onClick={() => void completeRegistration(paymentIntentId)} disabled={saving}>
                {saving ? "Saving registration…" : "Save registration"}
              </button>
            )}
            <div className="form-foot actions">
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)} disabled={checkedOut}>
                Back
              </button>
            </div>
          </div>
        )}

        {step === 3 && registrantId && (
          <Confirmation
            registrantId={registrantId}
            name={`${form.firstName} ${form.lastName}`.trim()}
            email={form.email}
            phone={form.phone}
            company={form.company}
            jobTitle={form.jobTitle}
            attendee={selected.label}
            discountCode={discountApplied ? form.coupon : ""}
            amountDue={amountDue}
          />
        )}
      </div>
      <aside className="ticket-panel">
        <Eyebrow light>Southeastern Packaging Summit</Eyebrow>
        <h3>
          Your packaging.
          <br />
          Your next opportunity.
        </h3>
        <div className="ticket-price">
          $799 <small>/ attendee</small>
        </div>
        <p className="small" style={{ marginTop: 17 }}>
          Published registration price
        </p>
        <hr />
        <p className="small">
          <strong>{EVENT.dates}</strong>
          <br />
          Clemson, South Carolina
          <br />
          {EVENT.venue}
        </p>
        <CheckList
          items={[
            "Twelve workshop topics to explore",
            "Four workshop selection rounds",
            "A campus packaging ecosystem",
            "Relevant industry connections",
          ]}
        />
        <hr />
        <p className="small">The final ticket inclusions, tour reservations, and cancellation terms are on the event terms page.</p>
        <p className="small" style={{ marginTop: 18 }}>
          Questions?
          <br />
          <a href={`mailto:${EVENT.email}`}>{EVENT.email}</a>
        </p>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  error,
  full = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  error?: string;
  full?: boolean;
}) {
  const id = label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
  return (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} />
      {error && <small>{error}</small>}
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const id = label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
  return (
    <div className="field full">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} rows={4} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} />
      {error && <small>{error}</small>}
    </div>
  );
}

function Confirmation({
  registrantId,
  name,
  email,
  phone,
  company,
  jobTitle,
  attendee,
  discountCode,
  amountDue,
}: {
  registrantId: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  attendee: string;
  discountCode: string;
  amountDue: number;
}) {
  const registrationLabel = attendee === "Sponsor" ? "Sponsor registration" : attendee === "Solution provider" ? "Solution provider registration" : "General registration";
  return (
    <div className="success-panel">
      <Icon name="circlecheck" />
      <h2>Registration complete.</h2>
      <p>A confirmation email will be sent shortly. The receipt is below, and your dashboard has the same details.</p>
      <div className="registration-review">
        <div className="review-line">
          <strong>Registrant</strong>
          <span>{name}</span>
        </div>
        <div className="review-line">
          <strong>Email</strong>
          <span>{email}</span>
        </div>
        <div className="review-line">
          <strong>Company</strong>
          <span>{company}</span>
        </div>
        <div className="review-line">
          <strong>Title</strong>
          <span>{jobTitle}</span>
        </div>
        <div className="review-line">
          <strong>Phone</strong>
          <span>{phone}</span>
        </div>
        <div className="review-line">
          <strong>Type</strong>
          <span>{attendee}</span>
        </div>
        <div className="review-line">
          <strong>Item</strong>
          <span>
            {registrationLabel} · {ticketLabel}
          </span>
        </div>
        {discountCode && amountDue < price && (
          <div className="review-line">
            <strong>Voucher</strong>
            <span>
              {discountCode} · -${(price - amountDue).toLocaleString("en-US")}
            </span>
          </div>
        )}
        <div className="review-line">
          <strong>Total</strong>
          <span>{amountDue === price ? ticketLabel : `$${amountDue}`}</span>
        </div>
        <div className="review-line">
          <strong>Reference</strong>
          <span>{registrantId}</span>
        </div>
      </div>
      <div className="actions">
        <Link href={`/registrants/${registrantId}`} className="btn btn-primary">
          View registrant dashboard
        </Link>
        <button type="button" className="btn btn-outline" onClick={() => window.print()}>
          Print invoice
        </button>
      </div>
    </div>
  );
}
