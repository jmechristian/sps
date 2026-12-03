import Link from "next/link";
import { BrandMapSection } from "@/components/BrandMapSection";
import { FlyerInterest } from "@/components/FlyerInterest";
import { HeroVisual } from "@/components/HeroVisual";
import { LogoRibbon } from "@/components/LogoRibbon";
import { People } from "@/components/People";
import { PhotoSlot, publicImage } from "@/components/PhotoSlot";
import { ProblemCycle } from "@/components/ProblemCycle";
import { Reveal } from "@/components/Reveal";
import { getEventContent } from "@/lib/appsync";
import { getBrandMap } from "@/lib/brand-map";
import { audiences, differentiators, pillars, venueShots } from "@/lib/content";
import { EVENT } from "@/lib/event";
import { ribbonLogos } from "@/lib/ribbon";
import { buttonClass, ghostButtonClass } from "@/lib/styles";

const eventLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: EVENT.name,
  startDate: "2027-04-19",
  endDate: "2027-04-20",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  description:
    "Connect southeastern companies with southeastern packaging providers. Cocktail reception April 19 and a one-day summit April 20.",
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
};

export default async function HomePage() {
  const [{ speakers, sponsors }, places] = await Promise.all([getEventContent(), getBrandMap()]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <div className="relative text-cream">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[122rem]">
          <div className="hero-bloom absolute inset-0" />
        </div>
        <section className="relative">
          <div className="absolute inset-0">
            <HeroVisual />
          </div>
          <div className="relative z-10 mx-auto max-w-[82rem] px-5 pt-14 pb-4 lg:pt-20 lg:pb-8">
            <div className="flex min-h-[420px] items-center lg:min-h-[560px]">
              <div className="w-full lg:w-[calc((100%-1.5rem)*1.55/2.55)]">
                <p className="font-display text-base font-semibold uppercase tracking-[0.14em] text-cream">
                  {EVENT.venue} <span className="text-gold">|</span> {EVENT.campus}
                </p>
                <h1 className="mt-3 font-display text-5xl font-semibold leading-[0.88] tracking-[-0.03em] sm:text-[3.5rem] lg:text-[4rem]">
                  Local packaging.
                  <span className="block text-gold">Regional supply chains.</span>
                  <span className="block text-orange">National market readiness.</span>
                </h1>
                <p className="mt-6 max-w-xl text-2xl leading-snug text-cream/80">
                  Connect southeastern companies with southeastern packaging providers in the most innovative packaging space.
                </p>
                <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.22em] text-gold">
                  April 19 · Cocktail reception
                  <span className="mt-2 block">April 20 · One-day summit</span>
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/register" className={buttonClass.replace("text-sm", "text-base")}>
                    Registration is Open!
                  </Link>
                  <Link href="/speak" className={ghostButtonClass.replace("text-sm", "text-base")}>
                    Propose a talk
                  </Link>
                  <Link href="/sponsor" className={ghostButtonClass.replace("text-sm", "text-base")}>
                    Sponsor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <LogoRibbon logos={ribbonLogos} />
      </div>

      <section className="relative z-10 mx-auto w-full max-w-[82rem] px-5 pt-12 pb-16 lg:pt-24 lg:pb-20">
        <div className="rounded-3xl bg-[#e8e6e2] px-8 py-10 shadow-[0_30px_70px_-36px_rgba(7,30,54,0.45)] sm:px-12 sm:py-12">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">The place</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-deep">Madren Conference Center at Clemson University.</h2>
              <p className="mt-4 leading-snug text-deep/75">
                {EVENT.address}, {EVENT.city}. April 19 is the cocktail reception. April 20 is the one-day summit. The James F. Martin Inn is on site.
              </p>
              <Link href="/travel" className={`${buttonClass} mt-6`}>
                Travel details
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {venueShots.map((shot) => (
              <PhotoSlot key={shot.image} file={shot.image} label={shot.label} caption={shot.caption} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-[#e8e6e2]">
        <div className="mx-auto w-full max-w-[82rem] px-5 py-16 sm:px-8 sm:py-20">
          <ProblemCycle
            steps={differentiators.map((item) => ({
              title: item.title,
              body: item.body,
              image: publicImage("problem", item.image),
            }))}
          />
        </div>
      </section>

      <section className="relative z-10 bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <Reveal>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold">Who should attend</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance">
              A room of people who specify, make, and move packages.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {audiences.map((item) => (
              <Reveal key={item.kicker}>
                <article className="h-full border-t border-gold/50 pt-5">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">{item.kicker}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-3 leading-snug text-cream/75">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-cream-deep text-deep">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-tight text-balance">
              Looking for more information?
            </h3>
            <p className="mt-4 max-w-2xl leading-snug text-deep/75">
              Let us know your interest and download the information flyer.
            </p>
            <div className="mt-8">
              <FlyerInterest />
            </div>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((item) => (
              <Reveal key={item.title}>
                <PhotoSlot file={item.image} label={item.label} />
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-deep/75">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <People speakers={speakers} sponsors={sponsors} />

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <Reveal>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Regional CPG/Brand Map for Southeast
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight">
              A hotspot for packaging.
            </h2>
            <p className="mt-4 max-w-2xl leading-snug text-cream/75">
              Consumer packaged goods brands and the plants behind them are concentrated across the Southeast. Don&apos;t see your company?{" "}
              <Link href="/register" className="font-display font-semibold text-cream underline decoration-orange decoration-2 underline-offset-4">
                Register now
              </Link>{" "}
              to get involved.
            </p>
          </Reveal>
          <BrandMapSection places={places} />
        </div>
      </section>

    </>
  );
}
