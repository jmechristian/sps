"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { SchoolLink } from "@/components/SchoolLink";
import type { FaqItem } from "@/lib/content";

function linkSchool(text: string) {
  const parts = text.split(/(Packaging School)/g);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    part === "Packaging School" ? <SchoolLink key={index} className="text-link" /> : <span key={index}>{part}</span>,
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) => `${item.question} ${item.answer} ${item.category} ${item.linkHref ?? ""}`.toLowerCase().includes(needle));
  }, [items, query]);

  return (
    <div>
      <div className="search-input" style={{ maxWidth: "none", marginBottom: 28 }}>
        <Icon name="search" />
        <label htmlFor="faq-search" className="sr-only">
          Search frequently asked questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search workshops, travel, tickets…"
        />
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No matching question.</h3>
          <p>Try “workshop,” “hotel,” or “registration,” or contact the summit team.</p>
        </div>
      ) : (
        <div className="faq-list">
          {filtered.map((item) => (
            <details key={item.id} className="faq-item">
              <summary>
                <span className="faq-category">{item.category}</span>
                {item.question}
              </summary>
              <p>{linkSchool(item.answer)}</p>
              {item.linkHref ? (
                <p>
                  <a href={item.linkHref} className="text-link">
                    {item.linkLabel ?? item.linkHref}
                  </a>
                </p>
              ) : null}
            </details>
          ))}
        </div>
      )}
      <p className="small text-muted" aria-live="polite" style={{ marginTop: 20 }}>
        {filtered.length} question{filtered.length === 1 ? "" : "s"}
      </p>
    </div>
  );
}
