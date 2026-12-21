const paths = {
  box: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />,
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2" />
    </>
  ),
  factory: <path d="M3 21V10l6 3V8l6 4V3h4l2 18H3ZM7 17h1m4 0h1m4 0h1" />,
  check: <path d="m4 12 5 5L20 6" />,
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M7 3v4m10-4v4M3 10h18m-13 5h1m6 0h1" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  building: <path d="m3 8 9-5 9 5H3Zm1 13h16M6 8v10m6-10v10m6-10v10M3 18h18" />,
  flask: <path d="M9 3h6m-5 0v7L4 20h16l-6-10V3M8 14h8" />,
  print: <path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7v-7Zm10-3h1" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  repeat: <path d="M4 8h13l-3-3m6 11H7l3 3M20 8v4M4 16v-4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  tool: <path d="m14 4 3 3-3 3-3-3a6 6 0 0 0-1 7l-7 7 3 2 7-8a6 6 0 0 0 7-8l-3 3-3-3 3-3" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  circlecheck: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m7 12 3 3 7-7" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  leaf: <path d="M20 3C5 1 2 11 8 17s16-2 12-14ZM5 20 16 9" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m11 7-5 9m7-9 5 9M7 18h10" />
    </>
  ),
  file: <path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6" />,
  truck: (
    <>
      <path d="M2 5h12v13H2V5Zm12 5h4l4 5v3h-8M18 10v5h4" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),
  type: <path d="M3 5h18M12 5v16M7 21h10M3 5v3m18-3v3" />,
  shield: (
    <>
      <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function workshopIcon(id: string): IconName {
  const icons: Record<string, IconName> = {
    corrugated: "box",
    paperboard: "layers",
    glass: "flask",
    metal: "shield",
    "wood-and-crates": "box",
    returnables: "repeat",
    "flexible-plastics": "layers",
    "semi-rigid-plastics": "layers",
    "rigid-plastics": "box",
    "packaging-solutions-and-services": "tool",
    "human-factors-accessibility-and-ergonomics": "users",
    "printing-and-color-alignment": "print",
  };
  return icons[id] ?? "box";
}
