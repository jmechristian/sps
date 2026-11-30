import Image from "next/image";
import type { RibbonLogo } from "@/lib/ribbon";

const marks = [
  ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "M12 22V12", "M3.29 7 12 12l8.71-5", "M7.5 4.27 16.5 9.42"],
  ["M4 5v14", "M6.5 5v14", "M8.4 5v14", "M11.6 5v14", "M13.5 5v14", "M16.8 5v14", "M18.6 5v14", "M21 5v14"],
  ["M12 3a6 6 0 0 0-3.6 10.8c.5.5 1 1.1 1 1.8V17h5.2v-1.4c0-.7.4-1.3 1-1.8A6 6 0 0 0 12 3z", "M9.4 19.2h5.2", "M10.2 21.6h3.6"],
  ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  ["M12 20h9", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"],
  ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12", "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"],
  ["M6 6h12v12H6z", "M9 9h6v6H9z", "M9 6V3", "M15 6V3", "M9 21v-3", "M15 21v-3", "M6 9H3", "M6 15H3", "M21 9h-3", "M21 15h-3"],
  ["M7 16H10V8h7", "M3 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0", "M17 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0", "M10 12h5v5", "M13 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0"],
];

function Placeholder({ index }: { index: number }) {
  const paths = marks[index % marks.length];
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16 text-white" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(16 2) scale(1.333)">
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function LogoRibbon({ logos }: { logos: RibbonLogo[] }) {
  const sequence: (RibbonLogo | number)[] = logos.length > 0 ? [...logos] : marks.map((_, index) => index);
  while (sequence.length < 8) sequence.push(...sequence);
  const loop = [...sequence, ...sequence];

  return (
    <section aria-label="Partner logos" className="relative z-20 mt-8 overflow-hidden py-2">
      <div className="ribbon-track flex w-max items-center gap-20 pr-20">
        {loop.map((item, index) => (
          <div key={index} className="flex h-12 items-center justify-center">
            {typeof item === "number" ? (
              <Placeholder index={item} />
            ) : (
              <Image
                src={item.src}
                alt={item.name}
                width={160}
                height={36}
                unoptimized
                className="h-9 w-auto max-w-40 object-contain"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
