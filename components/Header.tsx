"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "./Logo";

type NavLink = {
  href: string;
  label: string;
  active?: string[];
  children?: { href: string; label: string }[];
};

const links: NavLink[] = [
  {
    href: "/workshops",
    label: "Workshops",
    active: ["/workshops", "/my-summit"],
    children: [
      { href: "/workshops#catalog", label: "Explore all workshops" },
      { href: "/my-summit", label: "My Summit planner" },
      { href: "/workshops#what-to-bring", label: "What to bring" },
    ],
  },
  { href: "/ecosystem", label: "Campus & Tours", active: ["/ecosystem"] },
  {
    href: "/people",
    label: "People & Suppliers",
    active: ["/people", "/suppliers", "/map", "/sponsor", "/speak"],
    children: [
      { href: "/map", label: "Regional map" },
      { href: "/suppliers", label: "Packaging capabilities" },
      { href: "/sponsor", label: "Sponsor" },
      { href: "/speak", label: "Lead a workshop" },
    ],
  },
  { href: "/agenda", label: "Agenda", active: ["/agenda"] },
  {
    href: "/travel",
    label: "Plan Your Visit",
    active: ["/travel", "/faq"],
    children: [
      { href: "/travel#hotel", label: "Hotel & room block" },
      { href: "/travel#getting-here", label: "Directions & parking" },
      { href: "/faq", label: "FAQs" },
    ],
  },
];

function isActive(pathname: string, item: NavLink) {
  const paths = item.active ?? [item.href];
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  return <HeaderView pathname={pathname} open={open} setOpen={setOpen} expanded={expanded} setExpanded={setExpanded} />;
}

export function HeaderFallback() {
  return <HeaderView pathname="" open={false} setOpen={() => {}} expanded={null} setExpanded={() => {}} />;
}

function HeaderView({
  pathname,
  open,
  setOpen,
  expanded,
  setExpanded,
}: {
  pathname: string;
  open: boolean;
  setOpen: (value: boolean | ((value: boolean) => boolean)) => void;
  expanded: string | null;
  setExpanded: (value: string | null) => void;
}) {
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname, setOpen, setExpanded]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="utility">
        <div className="wrap">
          <span>
            APRIL 19–20, 2027 <span className="location-short">&nbsp; / &nbsp; CLEMSON, SOUTH CAROLINA</span>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Logo />
          <nav id="site-nav" className={`site-nav${open ? " open" : ""}`} aria-label="Main navigation">
            {links.map((link, index) => (
              <div key={link.href} className={`nav-item${isActive(pathname, link) ? " is-active" : ""}`}>
                <Link className="nav-label" href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
                {link.children ? (
                  <>
                    <button
                      className="nav-expand"
                      type="button"
                      aria-label={`Show ${link.label} links`}
                      aria-expanded={expanded === link.href}
                      aria-controls={`subnav-${index}`}
                      onClick={() => setExpanded(expanded === link.href ? null : link.href)}
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m4 6 4 4 4-4" />
                      </svg>
                    </button>
                    <div className="nav-submenu" id={`subnav-${index}`} hidden={expanded !== link.href}>
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} onClick={() => setOpen(false)}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            ))}
          </nav>
          <Link href="/register" className="btn btn-primary btn-small header-register">
            Register
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </header>
    </>
  );
}
