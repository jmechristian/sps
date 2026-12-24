import type { Metadata } from "next";
import { EVENT } from "@/lib/event";

export const SITE_URL = "https://www.southeasternpacksummit.com";
export const SITE_NAME = EVENT.name;
export const DEFAULT_DESCRIPTION =
  "Work on your packaging with the people who can improve it. Hands-on workshops, campus tours, and packaging connections. April 19–20, 2027 at Clemson University.";
export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "A packaging specialist demonstrating a 3D-printed prototype beside a MakerBot printer in a Clemson lab",
} as const;

export function absoluteUrl(path = "/") {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title?: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : SITE_NAME;

  return {
    title: title ?? { absolute: SITE_NAME },
    description,
    ...(index ? { alternates: { canonical: path } } : {}),
    robots: index
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "The Packaging School",
    url: "https://www.packagingschool.com",
    email: EVENT.email,
    telephone: EVENT.phone,
    logo: `${SITE_URL}/mark.svg`,
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: "The Packaging School",
      url: "https://www.packagingschool.com",
    },
  };
}

export function eventLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: SITE_NAME,
    url: SITE_URL,
    image: [`${SITE_URL}/og.jpg`],
    startDate: "2027-04-19",
    endDate: "2027-04-20",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    description:
      "Work on your packaging with the people who can improve it. Explore materials, process, and technology through hands-on workshops in Clemson’s packaging ecosystem.",
    location: {
      "@type": "Place",
      name: `${EVENT.venue} at ${EVENT.campus}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: EVENT.address,
        addressLocality: "Clemson",
        addressRegion: "SC",
        postalCode: "29634",
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "The Packaging School",
      url: "https://www.packagingschool.com",
      email: EVENT.email,
      telephone: EVENT.phone,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/register`,
      price: "799",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
    },
  };
}
