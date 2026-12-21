"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/Icon";
import type { AgendaPerson, AgendaSponsor, SessionItem } from "@/lib/appsync";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function weekdayIndex(year: number, month: number, day: number) {
  const offsets = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const adjusted = month < 3 ? year - 1 : year;
  return (adjusted + Math.floor(adjusted / 4) - Math.floor(adjusted / 100) + Math.floor(adjusted / 400) + offsets[month - 1] + day) % 7;
}

function calendar(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return null;
  return { year, month, day, weekday: weekdayIndex(year, month, day) };
}

function formatDay(iso: string) {
  const date = calendar(iso);
  if (!date) return iso;
  return `${WEEKDAYS[date.weekday]}, ${MONTHS[date.month - 1]} ${date.day}`;
}

function formatClock(hours: number, minutes: number) {
  const period = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${period}`;
}

function formatTime(value: string | null) {
  if (!value) return null;
  const clock = value.match(/(?:^|T)(\d{1,2}):(\d{2})/);
  if (!clock) return value;
  return formatClock(Number(clock[1]), Number(clock[2]));
}

function timeRange(session: SessionItem) {
  const start = formatTime(session.startTime);
  const end = formatTime(session.endTime);
  if (!start) return "Time to be announced";
  return end ? `${start} – ${end}` : start;
}

function agendaHtml(value: string) {
  return value
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/<(?!\/?(?:br|ul|ol|li|p|strong|em|a)\b)[^>]*>/gi, "")
    .replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/href\s*=\s*(['"])\s*javascript:[^'"]*\1/gi, 'href="#"');
}

function isWorkshop(session: SessionItem) {
  return /workshop/i.test(session.title);
}

export function AgendaBoard({ sessions, preview }: { sessions: SessionItem[]; preview: boolean }) {
  const days = useMemo(() => {
    const map = new Map<string, SessionItem[]>();
    for (const session of sessions) {
      const key = session.date.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), session]);
    }
    return [...map.entries()];
  }, [sessions]);

  const [active, setActive] = useState(days[0]?.[0] ?? "");
  const current = days.find(([day]) => day === active)?.[1] ?? days[0]?.[1] ?? [];

  function saveDates() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Southeastern Packaging Summit//EN",
      "BEGIN:VEVENT",
      "DTSTART;VALUE=DATE:20270419",
      "DTEND;VALUE=DATE:20270421",
      "SUMMARY:Southeastern Packaging Summit",
      "LOCATION:Madren Conference Center, Clemson, SC",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "southeastern-packaging-summit.ics";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      {preview && (
        <div className="intro-note" style={{ marginBottom: 28 }}>
          Published sessions are not in yet. This is the known shape of the two days. Times will be announced.
        </div>
      )}
      <div className="section-head">
        <div className="agenda-switch" role="tablist" aria-label="Agenda date">
          {days.map(([day]) => {
            const selected = day === (days.some(([key]) => key === active) ? active : days[0]?.[0]);
            return (
              <button key={day} type="button" role="tab" aria-selected={selected} onClick={() => setActive(day)}>
                <strong>{formatDay(day)}</strong>
                <span>{day.endsWith("-04-19") ? "Campus tours & opening reception" : "The working summit"}</span>
              </button>
            );
          })}
        </div>
        <span className="badge">All times Eastern</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.ol
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="schedule-list"
          id="agenda-schedule"
          role="tabpanel"
        >
          {current.map((session) => (
            <li key={session.id} className={`schedule-row${isWorkshop(session) ? " workshop" : ""}`}>
              <div className="schedule-time">{timeRange(session)}</div>
              <div>
                <h3>{session.title}</h3>
                {session.preview && <span className="badge orange">Publishing soon</span>}
                {session.description && (
                  <div className="agenda-html" dangerouslySetInnerHTML={{ __html: agendaHtml(session.description) }} />
                )}
                {session.location && (
                  <div className="location">
                    <Icon name="pin" /> {session.location}
                  </div>
                )}
                {isWorkshop(session) && (
                  <Link href="/workshops" className="text-link">
                    Choose a workshop
                  </Link>
                )}
                {/tour/i.test(session.title) && (
                  <Link href="/ecosystem#tours" className="text-link">
                    View tour information
                  </Link>
                )}
                {session.speakers.length > 0 && (
                  <ul className="agenda-people">
                    {session.speakers.map((speaker) => (
                      <Speaker key={speaker.id} speaker={speaker} />
                    ))}
                  </ul>
                )}
                {session.sponsors.length > 0 && (
                  <div className="agenda-sponsors">
                    <p className="small">Sponsored by</p>
                    <ul>
                      {session.sponsors.map((sponsor) => (
                        <Sponsor key={sponsor.id} sponsor={sponsor} />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
      <div className="intro-note agenda-note">
        Workshop activities, facilitators, tour logistics, and session times remain subject to confirmation.
      </div>
      <div className="actions">
        <Link href="/workshops" className="btn btn-dark">
          Choose my workshops
        </Link>
        <button className="btn btn-outline" type="button" onClick={saveDates}>
          Save the event dates
        </button>
      </div>
    </div>
  );
}

function Speaker({ speaker }: { speaker: AgendaPerson }) {
  const initials = speaker.name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <li className="speaker-feature">
      <div className="initials">
        {speaker.photo ? <img src={speaker.photo} alt="" /> : initials}
      </div>
      <div>
        <h3>{speaker.name}</h3>
        <p>{[speaker.title, speaker.company].filter(Boolean).join(" · ")}</p>
        {speaker.companyLogo && <img src={speaker.companyLogo} alt="" className="agenda-logo" />}
      </div>
    </li>
  );
}

function Sponsor({ sponsor }: { sponsor: AgendaSponsor }) {
  return (
    <li>
      {sponsor.logo ? <img src={sponsor.logo} alt={sponsor.name} className="agenda-logo" /> : <span>{sponsor.name}</span>}
    </li>
  );
}
