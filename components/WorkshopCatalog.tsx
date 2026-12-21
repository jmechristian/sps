"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { WorkshopCard } from "@/components/WorkshopCard";
import { useSummitPlan } from "@/components/SummitPlanProvider";
import type { Workshop } from "@/lib/workshops";

const filters = ["All", "Morning", "Afternoon"] as const;

export function WorkshopCatalog({ workshops }: { workshops: Workshop[] }) {
  const { message, plan } = useSummitPlan();
  const searchParams = useSearchParams();
  const requested = searchParams.get("session");
  const initial = requested === "Morning" || requested === "Afternoon" ? requested : "All";
  const [filter, setFilter] = useState<(typeof filters)[number]>(initial);
  const [query, setQuery] = useState("");
  const morning = workshops.filter((workshop) => workshop.group === "Morning").length;
  const afternoon = workshops.length - morning;
  const savedCount = plan.morning.length + plan.afternoon.length;
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return workshops.filter((workshop) => {
      if (filter !== "All" && workshop.group !== filter) return false;
      if (!needle) return true;
      return JSON.stringify(workshop).toLowerCase().includes(needle);
    });
  }, [filter, query, workshops]);

  return (
    <div>
      <div className="filters">
        <div className="filter-tabs" aria-label="Filter workshops by time">
          {filters.map((item) => {
            const label = item === "All" ? `All ${workshops.length} topics` : item === "Morning" ? `Morning · ${morning}` : `Afternoon · ${afternoon}`;
            return (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {label}
              </button>
            );
          })}
        </div>
        <div className="search-input">
          <Icon name="search" />
          <label htmlFor="workshop-search" className="sr-only">
            Search workshops by material or challenge
          </label>
          <input
            id="workshop-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Material, challenge, or capability"
          />
        </div>
      </div>
      {message ? <p className="small" style={{ marginBottom: 16 }}>{message}</p> : null}
      <div className="results-line">
        <span aria-live="polite">
          Showing {visible.length} workshop{visible.length === 1 ? "" : "s"}
        </span>
        <Link href="/my-summit" className="text-link">
          My saved workshops ({savedCount})
        </Link>
      </div>
      {visible.length > 0 ? (
        <div className="grid-3" id="workshop-grid">
          {visible.map((workshop) => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching workshops.</h3>
          <p>Try a material, packaging format, or a broader challenge such as printing, protection, or accessibility.</p>
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
          >
            Reset search & filters
          </button>
        </div>
      )}
    </div>
  );
}
