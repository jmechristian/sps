import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`eyebrow${light ? " light" : ""}`}>{children}</div>;
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Photo({
  file,
  src,
  alt,
  className = "",
  width = 1200,
  height = 900,
  priority = false,
  objectPosition,
}: {
  file?: string;
  src?: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  objectPosition?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src ?? `/${file}.webp`}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        style={objectPosition ? { objectPosition } : undefined}
      />
    </figure>
  );
}

export function CampusPhoto({
  title,
  src = "/clemson.jpg",
  alt,
  objectPosition = "center 40%",
  width = 660,
  height = 464,
}: {
  title: ReactNode;
  src?: string;
  alt: string;
  objectPosition?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="campus-photo">
      <Image src={src} alt={alt} width={width} height={height} style={{ objectPosition }} />
      <div className="campus-photo-overlay">
        <Icon name="building" />
        <div>
          <h3>{title}</h3>
          <div className="campus-words">
            <span>Design</span>
            <span>Print</span>
            <span>Test</span>
            <span>Improve</span>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function FacilityPlaceholder({ title, label }: { title: ReactNode; label: string }) {
  return (
    <div className="facility-placeholder" role="img" aria-label={`Photo placeholder: ${label}`}>
      <span className="photo-label">Original photography reserved</span>
      <Icon name="building" />
      <div>
        <h3>{title}</h3>
        <div className="campus-words">
          <span>Design</span>
          <span>Print</span>
          <span>Test</span>
          <span>Improve</span>
        </div>
      </div>
      <span className="photo-label">{label}</span>
    </div>
  );
}

export function Lenses() {
  return (
    <div className="three-lenses">
      <div className="lens">
        <span className="lens-label">What it’s made from</span>
        <h3>Materials.</h3>
        <p>Explore the structures, substrates, and formats that fit your product’s requirements.</p>
      </div>
      <div className="lens">
        <span className="lens-label">How it gets made & used</span>
        <h3>Process.</h3>
        <p>Connect package decisions to converting, filling, packing, distribution, and use.</p>
      </div>
      <div className="lens">
        <span className="lens-label">What makes it possible</span>
        <h3>Technology.</h3>
        <p>Identify the design tools, testing methods, and equipment that can move an idea forward.</p>
      </div>
    </div>
  );
}

export function MapCrosslink() {
  return (
    <section className="section white">
      <div className="wrap">
        <div className="map-crosslink">
          <div>
            <h3>Explore the regional company map.</h3>
            <p>See where consumer goods, industrial, and durable goods companies are located. Search the original SPS listings by company, city, state, or category.</p>
          </div>
          <Link href="/map" className="btn btn-dark">
            Open interactive map
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PageLinks({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <nav className="page-links" aria-label={label}>
      {items.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
