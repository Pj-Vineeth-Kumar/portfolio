/** Project gallery content (mirrors https://pjvineeth.vercel.app/projects). */

export const PROJECTS_INTRO =
  "Covering UI/UX, frontend, backend, realtime, and AI, these projects turned ideas into production‑ready experiences with faster load times, cleaner architectures, and happier users.";

const designBg = [
  "bg-[#FFE27A]",
  "bg-[#DFF1E6]",
  "bg-[#FFE0C9]",
  "bg-[#E7E1FB]",
];
const devBg = [
  "bg-[#D9E6FF]",
  "bg-[#FDE3E0]",
  "bg-[#DFF1E6]",
  "bg-[#FFF1D6]",
  "bg-[#E7E1FB]",
  "bg-[#FFE0C9]",
];

export const PROJECT_SECTIONS = [
  {
    id: "design",
    label: "Design Projects",
    items: [
      {
        id: "d1",
        title: "Asterisks Media",
        tag: "Design",
        href: "https://www.asterisks.media",
        image: "/asterisks.png",
        topBg: designBg[0],
        desc: "Brand and editorial web - design-first storytelling and crisp product narrative.",
        pill: "Live",
      },
      {
        id: "d2",
        title: "Agartha - Roots of Earth",
        tag: "Design",
        href: "https://www.agartha.in",
        image: "/agartha.png",
        topBg: designBg[1],
        desc: "Immersive brand presence and visual identity for a sustainability-minded initiative.",
        pill: "Live",
      },
      {
        id: "d3",
        title: "Fuel My App",
        tag: "Design",
        href: "https://www.fuelmyapp.com",
        image: "/fuelmyapp.png",
        topBg: designBg[2],
        desc: "Product marketing site - conversion-focused layout and clear value proposition.",
        pill: "Live",
      },
      {
        id: "d4",
        title: "IIIT Dharwad (UI/UX Design)",
        tag: "Design",
        href: "https://iiitdwd.ac.in/",
        image: "/iiit.png",
        topBg: designBg[3],
        desc: "Institutional design exploration - wayfinding, layout, and UI patterns for the college web.",
        pill: "Institution",
      },
    ],
  },
  {
    id: "development",
    label: "Development Projects",
    items: [
      {
        id: "gc",
        title: "GlobalCodio AI",
        tag: "Web App",
        href: "https://landing-trails.vercel.app/",
        image: "/globalcodio.png",
        topBg: devBg[0],
        desc: "Immigration, at the edge - marketing and product story for an AI-native case platform: agent-assisted document intake, form prep, compliance checks, and drafting support so attorneys stay in judgment while the stack handles the mechanical work.",
        pill: "Live",
      },
      {
        id: "v1",
        title: "Vocab AI",
        tag: "Web App",
        href: "https://vocab-ai-new.vercel.app/",
        image: "/vocab.png",
        topBg: devBg[1],
        desc: "Vocabulary learning with AI assistance - fast UI, clear flows, and engaging practice.",
        pill: "Production",
      },
      {
        id: "v2",
        title: "Quisly Leaderboard",
        tag: "Web App",
        href: "https://quisly-leaderboard.vercel.app/",
        image: "/qusily_leaderborad.png",
        topBg: devBg[2],
        desc: "Real-time leaderboards and rankings for quiz competitions.",
        pill: "Production",
      },
      {
        id: "v3",
        title: "Emmetra Website",
        tag: "Web App",
        href: "https://emmetra-website.vercel.app/",
        image: "/emmetra.png",
        topBg: devBg[3],
        desc: "Marketing and product site - responsive, accessible, and deploy-ready on Vercel.",
        pill: "Production",
      },
      {
        id: "v5",
        title: "Quisly Quiz Platform",
        tag: "Web App",
        href: "https://quisly-quiz-platform.vercel.app/",
        image: "/qusily.png",
        topBg: devBg[4],
        desc: "Full quiz flow - questions, sessions, and results with a clean participant UX.",
        pill: "Production",
      },
      {
        id: "v6",
        title: "Blogy - Blogging Platform",
        tag: "Web App",
        href: "https://blogy-rho.vercel.app/",
        image: "/blogy.png",
        topBg: devBg[5],
        desc: "Content-first blogging - authoring, reading, and sharing with a minimal surface.",
        pill: "Production",
      },
    ],
  },
];

/** Featured pair for the home page (#projects) - first from each section. */
export const FEATURED_PROJECTS = [
  { ...PROJECT_SECTIONS[0].items[0], id: "01" },
  { ...PROJECT_SECTIONS[1].items[0], id: "02" },
];

export const ALL_PROJECTS_FLAT = PROJECT_SECTIONS.flatMap((s) => s.items);
