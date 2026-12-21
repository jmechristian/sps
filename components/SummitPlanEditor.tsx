"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { CheckList, Eyebrow } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { useSummitPlan } from "@/components/SummitPlanProvider";
import { getWorkshop } from "@/lib/workshops";
import { planText } from "@/lib/summit-plan";

const notes = [
  ["packageBringing", "The package I’m bringing", "Product, format, and current packaging system"],
  ["improvement", "The improvement I want to explore", "Performance, cost, material use, line operation, accessibility…"],
  ["peopleAndCapabilities", "People and capabilities I want to find", "Expertise, supplier capability, manufacturing process, or testing need"],
  ["questionsAndNextSteps", "Questions to answer and next steps", "What would make a useful follow-up after the summit?"],
] as const;

export function SummitPlanEditor({ registrantId }: { registrantId?: string }) {
  const planState = useSummitPlan();
  const { plan, message, status, toggle, update, bindRegistrant } = planState;
  const bindRef = useRef(bindRegistrant);
  bindRef.current = bindRegistrant;

  useEffect(() => {
    if (registrantId) bindRef.current(registrantId);
  }, [registrantId]);

  function download() {
    const blob = new Blob([planText(plan)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sps-summit-plan.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="plan-grid">
      <div>
        <div className="intro-note">
          <strong>Your planning space.</strong> Choose two morning and two afternoon workshops. Saved workshops are a planning aid. They do not reserve a seat.
        </div>
        {message ? <p className="small" style={{ marginTop: 16 }}>{message}</p> : null}
        {(["Morning", "Afternoon"] as const).map((group) => {
          const key = group === "Morning" ? "morning" : "afternoon";
          const chosen = plan[key];
          return (
            <div key={group} className="plan-group">
              <div className="section-head" style={{ marginBottom: 15 }}>
                <h3>{group} workshops</h3>
                <span className="small text-muted">{chosen.length} of 2 saved</span>
              </div>
              {chosen.length === 0 ? (
                <div className="empty-state" style={{ padding: 30 }}>
                  <h4>Your {group.toLowerCase()} is open.</h4>
                  <p>Choose up to two {group.toLowerCase()} workshop topics to explore.</p>
                  <Link href={`/workshops?session=${group}`} className="text-link">
                    Find {group.toLowerCase()} workshops
                  </Link>
                </div>
              ) : (
                chosen.map((slug) => {
                  const workshop = getWorkshop(slug);
                  if (!workshop) return null;
                  return (
                    <article key={slug} className="plan-item">
                      <div>
                        <h4>
                          <Link href={`/workshops/${workshop.id}`}>{workshop.shortTitle}</Link>
                        </h4>
                        <p>{workshop.subtitle}</p>
                        <p className="small" style={{ marginTop: 8 }}>
                          {workshop.group} · 30 minutes
                        </p>
                      </div>
                      <button className="remove-button" type="button" aria-label={`Remove ${workshop.shortTitle} from plan`} onClick={() => toggle(slug)}>
                        <Icon name="close" />
                      </button>
                    </article>
                  );
                })
              )}
            </div>
          );
        })}
        <div className="form-panel" style={{ marginTop: 38 }}>
          <h2>My packaging challenge.</h2>
          <p className="small text-muted">Use information you are comfortable discussing with a group.</p>
          <div className="form-grid">
            {notes.map(([key, label, placeholder]) => (
              <div key={key} className="field full">
                <label htmlFor={key}>{label}</label>
                <textarea id={key} value={plan[key]} placeholder={placeholder} onChange={(event) => update({ [key]: event.target.value })} />
              </div>
            ))}
          </div>
          {status ? (
            <div className="form-foot">
              <p className="small text-muted" aria-live="polite">
                {status}
              </p>
            </div>
          ) : null}
        </div>
      </div>
      <aside>
        <div className="plan-note">
          <Eyebrow>Take your plan with you</Eyebrow>
          <h3>
            Start focused.
            <br />
            Leave with direction.
          </h3>
          <p>Your plan includes the workshop interests you saved and the packaging challenge you want to work on.</p>
          <button className="btn btn-dark" type="button" onClick={download}>
            Download my plan
          </button>
          <button className="btn btn-outline" type="button" onClick={() => window.print()}>
            Print my plan
          </button>
        </div>
        <div className="travel-box" style={{ marginTop: 25 }}>
          <h3>What to bring</h3>
          <CheckList items={["A sample, photos, or a drawing", "Relevant, shareable specifications", "One packaging improvement question", "A way to record useful follow-ups"]} />
          <Link href="/faq" className="text-link">
            Practical questions
          </Link>
        </div>
        <div className="actions">
          <Link href="/workshops" className="text-link">
            Keep exploring workshops
          </Link>
        </div>
      </aside>
    </div>
  );
}
