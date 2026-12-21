"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  emptyPlan,
  planIsEmpty,
  readRegistrantId,
  readStoredPlan,
  rememberRegistrant,
  toggleSlug,
  writeStoredPlan,
  type SummitPlanDraft,
} from "@/lib/summit-plan";

type SummitPlanContextValue = {
  plan: SummitPlanDraft;
  ready: boolean;
  message: string;
  status: string;
  registrantId: string;
  saved: (slug: string) => boolean;
  toggle: (slug: string) => void;
  update: (patch: Partial<SummitPlanDraft>) => void;
  bindRegistrant: (id: string) => void;
};

const SummitPlanContext = createContext<SummitPlanContextValue | null>(null);

export function SummitPlanProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlan] = useState<SummitPlanDraft>(emptyPlan);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [registrantId, setRegistrantId] = useState("");
  const dirty = useRef(false);
  const planRef = useRef(plan);
  planRef.current = plan;

  useEffect(() => {
    const local = readStoredPlan();
    const id = readRegistrantId();
    setPlan(local);
    setRegistrantId(id);
    setReady(true);
    if (!id) return;
    let cancel = false;
    fetch(`/api/summit-plan?registrantId=${encodeURIComponent(id)}`)
      .then((response) => response.json())
      .then((data: { plan?: SummitPlanDraft | null }) => {
        if (cancel || dirty.current || !data.plan) return;
        setPlan(data.plan);
        writeStoredPlan(data.plan);
      })
      .catch(() => undefined);
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStoredPlan(plan);
    if (!registrantId || !dirty.current) return;
    const handle = window.setTimeout(() => {
      const snapshot = planRef.current;
      fetch("/api/summit-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrantId, plan: snapshot }),
      })
        .then((response) => response.json())
        .then((data: { unavailable?: boolean; error?: string }) => {
          if (data.unavailable) setStatus("Saved in this browser. It will sync to your registration when the plan service is connected.");
          else if (data.error) setStatus(data.error);
          else setStatus(planIsEmpty(snapshot) ? "" : "Saved to your registration.");
        })
        .catch(() => setStatus("Saved in this browser."));
    }, 400);
    return () => window.clearTimeout(handle);
  }, [plan, ready, registrantId]);

  const value = useMemo<SummitPlanContextValue>(
    () => ({
      plan,
      ready,
      message,
      status,
      registrantId,
      saved: (slug) => plan.morning.includes(slug) || plan.afternoon.includes(slug),
      toggle: (slug) => {
        dirty.current = true;
        const next = toggleSlug(plan, slug);
        setPlan(next.plan);
        setMessage(next.message);
      },
      update: (patch) => {
        dirty.current = true;
        setMessage("");
        setPlan((current) => ({ ...current, ...patch }));
      },
      bindRegistrant: (id) => {
        if (!id) return;
        rememberRegistrant(id);
        setRegistrantId(id);
        fetch(`/api/summit-plan?registrantId=${encodeURIComponent(id)}`)
          .then((response) => response.json())
          .then((data: { plan?: SummitPlanDraft | null }) => {
            if (dirty.current || !data.plan) return;
            setPlan(data.plan);
            writeStoredPlan(data.plan);
          })
          .catch(() => undefined);
      },
    }),
    [message, plan, ready, registrantId, status],
  );

  return <SummitPlanContext.Provider value={value}>{children}</SummitPlanContext.Provider>;
}

export function useSummitPlan() {
  const value = useContext(SummitPlanContext);
  if (!value) throw new Error("Summit plan is unavailable.");
  return value;
}
