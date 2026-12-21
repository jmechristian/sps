export type Capability = {
  name: string;
  group: "Materials" | "Process" | "Technology";
  description: string;
  workshop: string;
};

export const capabilities: Capability[] = [
  {
    name: "Corrugated & protective packaging",
    group: "Materials",
    description: "Structural design, board conversion, cushioning, pack-out, and distribution performance.",
    workshop: "corrugated",
  },
  {
    name: "Paperboard & printed cartons",
    group: "Materials",
    description: "Carton structures, substrate selection, printing, finishes, and converting choices.",
    workshop: "paperboard",
  },
  {
    name: "Flexible packaging",
    group: "Materials",
    description: "Film structures, barriers, seals, laminations, and converting and filling compatibility.",
    workshop: "flexible-plastics",
  },
  {
    name: "Rigid & semi-rigid packaging",
    group: "Materials",
    description: "Containers, closures, trays, tooling, and formats for your product and production process.",
    workshop: "rigid-plastics",
  },
  {
    name: "Glass & metal systems",
    group: "Materials",
    description: "Containers, ends, closures, coatings, filling requirements, and handling performance.",
    workshop: "glass",
  },
  {
    name: "Returnables, wood & crates",
    group: "Process",
    description: "Reusable systems, transport packaging, unit loads, handling, and return logistics.",
    workshop: "returnables",
  },
  {
    name: "Co-manufacturing & packing",
    group: "Process",
    description: "Filling, assembly, packing, scale-up, and commercial production capability.",
    workshop: "packaging-solutions-and-services",
  },
  {
    name: "Equipment & process support",
    group: "Process",
    description: "Packaging line integration, equipment fit, automation, inspection, and process troubleshooting.",
    workshop: "packaging-solutions-and-services",
  },
  {
    name: "Printing, graphics & color",
    group: "Technology",
    description: "Prepress, print methods, color management, proofing, and graphic reproduction.",
    workshop: "printing-and-color-alignment",
  },
  {
    name: "Prototyping, testing & evaluation",
    group: "Technology",
    description: "Structural samples, design evaluation, distribution tests, and material performance.",
    workshop: "corrugated",
  },
  {
    name: "Human factors & usability",
    group: "Technology",
    description: "Opening, handling, legibility, ergonomics, accessibility, and user-centered evaluation.",
    workshop: "human-factors-accessibility-and-ergonomics",
  },
  {
    name: "Sustainability & material evidence",
    group: "Technology",
    description: "Material alternatives, testing questions, and evidence needed to evaluate environmental objectives.",
    workshop: "flexible-plastics",
  },
];
