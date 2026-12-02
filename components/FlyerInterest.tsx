"use client";

import { useState } from "react";
import { buttonClass, fieldClass, labelClass } from "@/lib/styles";

const interests = [
  { id: "attend", label: "Attend" },
  { id: "sponsor", label: "Sponsor" },
  { id: "speak", label: "Speak" },
] as const;

type Interest = (typeof interests)[number]["id"];

export function FlyerInterest() {
  const [form, setForm] = useState({ name: "", email: "", company: "", interest: "attend" as Interest });
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");
  const [flyerUrl, setFlyerUrl] = useState("");
  const [flyerOpened, setFlyerOpened] = useState(false);

  function update(key: "name" | "email" | "company" | "interest", value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const flyerTab = window.open("", "_blank");
    setStatus("saving");
    setMessage("");
    try {
      const response = await fetch("/api/sps/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => ({}))) as { message?: string; flyerUrl?: string };
      if (!response.ok) throw new Error(data.message || "Could not save your request.");
      const nextFlyerUrl = typeof data.flyerUrl === "string" && data.flyerUrl.startsWith("https://") ? data.flyerUrl : "";
      let opened = false;
      if (nextFlyerUrl && flyerTab && !flyerTab.closed) {
        try {
          flyerTab.location.replace(nextFlyerUrl);
          opened = true;
        } catch {
          flyerTab.close();
        }
      } else if (flyerTab && !flyerTab.closed) {
        flyerTab.close();
      }
      setFlyerUrl(nextFlyerUrl);
      setFlyerOpened(opened);
      setStatus("saved");
      setForm({ name: "", email: "", company: "", interest: "attend" });
    } catch (error) {
      if (flyerTab && !flyerTab.closed) flyerTab.close();
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not save your request.");
    }
  }

  if (status === "saved") {
    return (
      <div className="rounded-3xl bg-paper px-6 py-8 text-deep sm:px-8" role="status">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">You are on the list</p>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">We will be in touch.</h3>
        <p className="mt-3 leading-snug text-deep/75">
          Details on attending and sponsoring will come to the email you shared.
          {flyerOpened ? " The flyer is open in a new tab." : " Open the flyer below."}
        </p>
        {flyerUrl ? (
          <a className={`${buttonClass} mt-6`} href={flyerUrl} target="_blank" rel="noopener noreferrer">
            Open the flyer
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-paper px-6 py-8 text-deep sm:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        <label>
          <span className={labelClass}>Name</span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            className={fieldClass}
          />
        </label>
        <label>
          <span className={labelClass}>Company</span>
          <input
            type="text"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            autoComplete="organization"
            className={fieldClass}
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <fieldset>
          <legend className={labelClass}>I want to</legend>
          <div className="flex flex-wrap gap-2">
            {interests.map((item) => (
              <label
                key={item.id}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-display text-sm font-semibold ${
                  form.interest === item.id ? "border-orange bg-orange/10 text-deep" : "border-navy/15 text-deep/80"
                }`}
              >
                <input
                  type="radio"
                  name="interest"
                  value={item.id}
                  checked={form.interest === item.id}
                  onChange={(event) => update("interest", event.target.value)}
                  className="accent-orange"
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className={`${buttonClass} w-full sm:w-auto`} disabled={status === "saving"}>
          {status === "saving" ? "Sending..." : "Download the flyer"}
        </button>
      </div>
      {message ? (
        <p className="mt-4 rounded-xl bg-orange/10 px-4 py-3 text-orange-deep" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
