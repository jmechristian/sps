import Link from "next/link";
import { EVENT } from "@/lib/event";
import { Logo } from "./Logo";
import { SchoolLink } from "./SchoolLink";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo tone="light" />
            <p>
              Bring your packaging.
              <br />
              Build something better.
              <br />
              <br />
              {EVENT.dates}
              <br />
              Clemson, South Carolina
            </p>
          </div>
          <div className="footer-col">
            <h3>The experience</h3>
            <Link href="/workshops">Explore workshops</Link>
            <Link href="/ecosystem">Campus & facility tours</Link>
            <Link href="/people">People & suppliers</Link>
            <Link href="/suppliers">Find packaging capabilities</Link>
            <Link href="/map">Regional company map</Link>
            <Link href="/agenda">Two-day program</Link>
            <Link href="/my-summit">My summit plan</Link>
          </div>
          <div className="footer-col">
            <h3>Get involved</h3>
            <Link href="/register">Register to attend</Link>
            <Link href="/speak">Lead a workshop</Link>
            <Link href="/sponsor">Partner with SPS</Link>
            <Link href="/travel">Plan your visit</Link>
            <Link href="/faq">Questions & answers</Link>
          </div>
          <div className="footer-col">
            <h3>Let’s talk packaging</h3>
            <a href={`mailto:${EVENT.email}`}>{EVENT.email}</a>
            <a href="tel:8644125000">{EVENT.phone}</a>
            <p style={{ marginTop: 22 }}>
              {EVENT.venue}
              <br />
              {EVENT.address}
              <br />
              {EVENT.city}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            From the <SchoolLink /> team behind the Automotive Packaging Summit.
          </span>
          <span>Developed at Clemson University & Licensed by the SC Commission on Higher Education</span>
        </div>
      </div>
    </footer>
  );
}
