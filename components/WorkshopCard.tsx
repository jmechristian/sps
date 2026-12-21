"use client";

import Link from "next/link";
import { Icon, workshopIcon } from "@/components/Icon";
import { useSummitPlan } from "@/components/SummitPlanProvider";
import type { Workshop } from "@/lib/workshops";

export function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const { saved, toggle } = useSummitPlan();
  const active = saved(workshop.id);
  return (
    <article className="workshop-card" data-workshop={workshop.id}>
      <div className="workshop-top">
        <Icon name={workshopIcon(workshop.id)} />
        <span className="badge">{workshop.group} · 30 min</span>
      </div>
      <div className="workshop-body">
        <h3>
          <Link href={`/workshops/${workshop.id}`}>{workshop.shortTitle}</Link>
        </h3>
        <h4>{workshop.subtitle}</h4>
        <p>{workshop.summary}</p>
      </div>
      <div className="workshop-bottom">
        <Link href={`/workshops/${workshop.id}`} className="text-link">
          Explore workshop
        </Link>
        <button className="save-button" type="button" aria-pressed={active} onClick={() => toggle(workshop.id)}>
          <Icon name="bookmark" />
          <span>{active ? "Saved to my summit" : "Save"}</span>
        </button>
      </div>
    </article>
  );
}

export function SaveWorkshopButton({ workshop, large = false }: { workshop: Workshop; large?: boolean }) {
  const { saved, toggle } = useSummitPlan();
  const active = saved(workshop.id);
  return (
    <button
      className={large ? "btn btn-dark" : "save-button"}
      type="button"
      aria-pressed={active}
      onClick={() => toggle(workshop.id)}
    >
      <Icon name="bookmark" />
      <span>{active ? "Saved to my summit" : large ? "Add to my summit" : "Save"}</span>
    </button>
  );
}
