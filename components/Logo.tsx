import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" className="brand" aria-label="Southeastern Packaging Summit home">
      <Image src={tone === "light" ? "/mark-on-dark.svg" : "/mark.svg"} alt="" width={42} height={45} priority />
      <span className="brand-text" style={tone === "light" ? { color: "#fff" } : undefined}>
        <span>Southeastern</span>
        <span>Packaging Summit</span>
      </span>
    </Link>
  );
}
