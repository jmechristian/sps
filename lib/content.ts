import { ROOM_BLOCK_URL } from "@/lib/room-block";

export const differentiators = [
  {
    title: "Bring the real problem",
    body: "Show up with a packaging challenge or an innovation you can describe in specs, not slogans.",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/real-solutions.png",
  },
  {
    title: "Meet the right counterpart",
    body: "Southeastern companies sit with southeastern packaging providers who can actually do the work.",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/02counterpart.png",
  },
  {
    title: "Get into the lab",
    body: "Hands-on Packaging Labs, so a conversation can turn into a trial instead of a follow-up deck.",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/03labs.png",
  },
  {
    title: "Leave with a plan",
    body: "You walk out with a custom plan for the packaging goal you came in with.",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/04solution.png",
  },
] as const;

export const audiences = [
  {
    kicker: "Engineers",
    title: "Packaging engineers with a live challenge",
    body: "Materials, line performance, damage, cost, or a spec that is not surviving the supply chain.",
  },
  {
    kicker: "Providers",
    title: "Packaging providers with a solution that holds up",
    body: "If it runs, tests, or ships, this room wants the method and the result.",
  },
  {
    kicker: "Brands",
    title: "Brand and supply chain teams",
    body: "People who have to match a package to a plant, a lane, and a customer.",
  },
] as const;

export const pillars = [
  {
    title: "Expert speakers",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/expert-speakers.png",
    label: "Expert speakers",
    body: "People who have run the problem, not a tour of the category.",
  },
  {
    title: "Real brands",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/real-brands.png",
    label: "Real brands",
    body: "Southeastern companies and the providers who package for them.",
  },
  {
    title: "Packaging innovations",
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/packaging-labs.png",
    label: "Packaging innovations",
    body: "Labs, materials, and formats you can inspect up close.",
  },
] as const;

export const venueShots = [
  {
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/arial-pic.JPG",
    label: "Madren exterior",
    caption: "Madren Conference Center",
  },
  {
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/meeting-space.png",
    label: "Summit room",
    caption: "Meeting space",
  },
  {
    image: "https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/clemson.jpg",
    label: "Lakeside grounds",
    caption: "Clemson University",
  },
] as const;

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
};

export const faqs: FaqItem[] = [
  {
    id: "when-where",
    category: "Event",
    question: "When and where is the summit?",
    answer:
      "April 19–20, 2027 at the Madren Conference Center at Clemson University, 230 Madren Center Drive, Clemson, SC 29634. April 19 is a cocktail reception. April 20 is the one-day summit.",
  },
  {
    id: "who",
    category: "Event",
    question: "Who should attend?",
    answer:
      "Packaging engineers with a real challenge, packaging providers with an innovative solution, and brand and supply chain professionals. The point is to connect southeastern companies with southeastern packaging providers.",
  },
  {
    id: "different",
    category: "Program",
    question: "What makes this different from a typical conference?",
    answer:
      "You bring a packaging challenge or innovation, meet suppliers and brands that match that need, spend time in hands-on Packaging Labs, and leave with a custom plan.",
  },
  {
    id: "who-produces",
    category: "Event",
    question: "Who is producing it?",
    answer:
      "The Packaging School, the same team behind the Automotive Packaging Summit, which has sold out for the past 10 years. Headquarters are in Greenville, SC.",
  },
  {
    id: "registration",
    category: "Registration",
    question: "Is registration open, and what does it cost?",
    answer:
      "Yes. Registration is $799 per ticket and includes the April 19 reception and the April 20 summit. A room at the James F. Martin Inn is booked separately.",
  },
  {
    id: "workshop-choice",
    category: "Workshops",
    question: "How do the workshops work?",
    answer:
      "Twelve topics run across four 30-minute rounds: two in the morning and two in the afternoon. Save up to two morning and two afternoon workshops in your summit plan. Saving a workshop does not reserve a seat.",
  },
  {
    id: "what-to-bring",
    category: "Workshops",
    question: "What should I bring?",
    answer:
      "A non-confidential package sample or photographs, a clear improvement goal, and any specifications you are comfortable sharing. Check with the event team before bringing anything that needs special handling.",
  },
  {
    id: "included",
    category: "Registration",
    question: "What is included?",
    answer:
      "The ticket includes the April 19 reception and the April 20 summit, with workshop rounds and campus tours on the published agenda. A room at the inn is booked separately.",
  },
  {
    id: "speak",
    category: "Program",
    question: "How do I propose a talk?",
    answer:
      "Use the workshop interest form. Include the package or process you want people to work on, and what they should leave able to do. The team follows up by email.",
  },
  {
    id: "sponsor",
    category: "Program",
    question: "How do I sponsor?",
    answer:
      "Use the sponsor interest form, or email info@packagingschool.com. Sponsorship details are still being set.",
  },
  {
    id: "agenda",
    category: "Program",
    question: "Is the agenda final?",
    answer:
      "Not yet. The agenda page shows published sessions for this event when they are in the system. Until then you will see the known shape of the two days, with times still to be announced.",
  },
  {
    id: "hotel",
    category: "Travel",
    question: "Is there a hotel block?",
    answer:
      "Yes. The James F. Martin Inn, on site at Madren, is holding rooms for April 19 and April 20, 2027. Standard Executive King rooms are $155 a night, Standard Two Queen rooms are $165, King Suites are $175, and Double Queen Suites are $185. The block is released March 8, 2026.",
    linkHref: ROOM_BLOCK_URL,
    linkLabel: ROOM_BLOCK_URL,
  },
  {
    id: "getting-there",
    category: "Travel",
    question: "How do I get to Madren?",
    answer:
      "The center is on the Clemson University campus at 230 Madren Center Drive. Greenville-Spartanburg International (GSP) is the closest major airport, about an hour away. Charlotte (CLT) and Atlanta (ATL) are longer drives. On-site parking is available. Specific arrival details will be confirmed closer to the event.",
  },
  {
    id: "contact",
    category: "Contact",
    question: "Who do I contact?",
    answer:
      "Email info@packagingschool.com or call 864-412-5000. For the building itself, the Madren Center can be reached at 864-656-7155 or madren@clemson.edu.",
  },
];

export const previewSessions = [
  {
    id: "preview-reception",
    title: "Cocktail reception",
    description:
      "The evening before the one-day summit. Session times and the run of show are still being set.",
    date: "2027-04-19",
    startTime: null,
    endTime: null,
    location: "Madren Conference Center",
    speakers: [],
    sponsors: [],
    preview: true,
  },
  {
    id: "preview-summit",
    title: "One-day summit",
    description:
      "Talks and working conversations for packaging engineers, providers, and brand teams.",
    date: "2027-04-20",
    startTime: null,
    endTime: null,
    location: "Madren Conference Center",
    speakers: [],
    sponsors: [],
    preview: true,
  },
  {
    id: "preview-labs",
    title: "Packaging Labs",
    description:
      "Hands-on time with relevant packaging labs. Stations will be published with the full agenda.",
    date: "2027-04-20",
    startTime: null,
    endTime: null,
    location: "Packaging Labs",
    speakers: [],
    sponsors: [],
    preview: true,
  },
];
