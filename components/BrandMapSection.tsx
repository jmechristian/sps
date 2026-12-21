"use client";

import dynamic from "next/dynamic";
import type { BrandPlace } from "@/lib/brand-map";

const BrandMap = dynamic(() => import("./BrandMap").then((mod) => mod.BrandMap), {
  ssr: false,
  loading: () => <div className="mt-8 h-[560px] bg-cream-deep" />,
});

export function BrandMapSection({ places }: { places: BrandPlace[] }) {
  if (places.length === 0) {
    return <p className="text-muted">The regional map is unavailable right now.</p>;
  }
  return <BrandMap places={places} />;
}
