"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import type { Capability } from "@/lib/capabilities";

const filters = ["All", "Materials", "Process", "Technology"] as const;

const icons: Record<string, IconName> = {
  "Corrugated & protective packaging": "box",
  "Paperboard & printed cartons": "layers",
  "Flexible packaging": "layers",
  "Rigid & semi-rigid packaging": "box",
  "Glass & metal systems": "flask",
  "Returnables, wood & crates": "repeat",
  "Co-manufacturing & packing": "factory",
  "Equipment & process support": "tool",
  "Printing, graphics & color": "print",
  "Prototyping, testing & evaluation": "target",
  "Human factors & usability": "users",
  "Sustainability & material evidence": "leaf",
};

export function CapabilityBrowser({ capabilities }: { capabilities: Capability[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return capabilities.filter((item) => {
      if (filter !== "All" && item.group !== filter) return false;
      if (!needle) return true;
      return `${item.name} ${item.description} ${item.group}`.toLowerCase().includes(needle);
    });
  }, [capabilities, filter, query]);

  return (
    <div>
      <div className="filters">
        <div className="filter-tabs" aria-label="Filter capabilities">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item === "All" ? "All capabilities" : item}
            </button>
          ))}
        </div>
        <div className="search-input">
          <Icon name="search" />
          <label className="sr-only" htmlFor="capability-search">
            Search packaging capabilities
          </label>
          <input
            id="capability-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a material, process, or service"
          />
        </div>
      </div>
      <div className="results-line">
        <span aria-live="polite">
          {visible.length} capability area{visible.length === 1 ? "" : "s"}
        </span>
        <button
          className="filter-reset"
          type="button"
          onClick={() => {
            setFilter("All");
            setQuery("");
          }}
        >
          Reset filters
        </button>
      </div>
      {visible.length > 0 ? (
        <div className="grid-3">
          {visible.map((item) => (
            <article key={item.name} className="capability-card">
              <Icon name={icons[item.name] ?? "box"} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <Link href={`/workshops/${item.workshop}`} className="text-link">
                Explore a related workshop
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching capability.</h3>
          <p>Try a broader term such as film, testing, carton, printing, or production.</p>
        </div>
      )}
    </div>
  );
}
