import type { ReactNode } from "react";
import { Photo } from "@/components/Blocks";

export function PageHeader({
  eyebrow,
  title,
  accent,
  lede,
  extra,
  image,
  imageSrc,
  imageAlt,
  imagePosition,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  lede: string;
  extra?: ReactNode;
  image?: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
}) {
  const heading = (
    <>
      <div className="eyebrow">{eyebrow}</div>
      <h1>
        {title}
        {accent ? (
          <>
            <br />
            {accent}
          </>
        ) : null}
      </h1>
      <p className="lead">{lede}</p>
      {extra}
    </>
  );

  return (
    <section className="page-hero">
      <div className="wrap">
        {image || imageSrc ? (
          <div className="split">
            <div>{heading}</div>
            <Photo
              file={image}
              src={imageSrc}
              alt={imageAlt ?? ""}
              className="page-hero-photo"
              width={imageSrc ? 1920 : 1200}
              height={imageSrc ? 1080 : 900}
              objectPosition={imagePosition}
            />
          </div>
        ) : (
          heading
        )}
      </div>
    </section>
  );
}
