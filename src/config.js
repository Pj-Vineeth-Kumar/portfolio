/** `email` is the mailto recipient for the contact form. Resume is served from `/public`. */
export const SITE = {
  /** Production origin — used for canonical URLs, Open Graph, and sitemap. */
  siteUrl: "https://pjvineeth.vercel.app",
  name: "Pj Vineeth Kumar",
  /** ~155 chars for meta description */
  siteDescription:
    "Pj Vineeth Kumar — IIIT Dharwad CS graduate and full stack developer. Product UI with GlobalCodio & MediCodio, React, TypeScript, and craft-forward web engineering.",
  /** Path under siteUrl for social previews (1200×630 recommended; falls back to portrait) */
  ogImagePath: "/prof.jpg",
  email: "pjkvm123@gmail.com",
  resumePdfUrl: "/Resume.pdf",
  resumeDownloadFilename: "Pj-Vineeth-Kumar-Resume.pdf",
  /** Home-page manifesto - thursday.social–style “No installing…” ramp (one block). */
  manifesto: [
    "No lorem ipsum",
    "No design theatre",
    "No ghost roadmaps",
    "No busywork PRs",
    "Yes shippable craft",
  ],
  /** Orange “parent org” card (Elsewhere + optional reuse). */
  parentCompany: {
    label: "Where I work",
    name: "GlobalCodio",
    body: "An AI-native immigration case management platform - workflows, forms, and compliance for modern practice. The same org also ships MediCodio for medical coding and RCM.",
    badges: ["Immigration", "Case management", "MediCodio", "RCM"],
    href: "https://landing-trails.vercel.app/",
    cta: "landing-trails.vercel.app",
    sibling: { label: "medicodio.ai", href: "https://medicodio.ai/" },
  },
  social: [
    { label: "GitHub", href: "https://github.com/PjVineeth" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pj-vineeth-kumar-88610927b/" },
    { label: "X (Twitter)", href: "https://x.com/Pj_Vineeth_" },
  ],
  /** Elsewhere section - tighten copy anytime */
  elsewhere: {
    /** Day job: parent org + product lines (edit titles/links in one place) */
    medicodio: {
      title: "GlobalCodio & MediCodio",
      blurb:
        "I work with GlobalCodio, the parent: an AI-native immigration case management platform-workflows, forms, and compliance for modern practice (from the team that built INSZoom). The same org ships MediCodio for Medical coding and RCM, where automation and compliance are first-class. I build and ship product across that stack.",
      links: [
        { href: "https://landing-trails.vercel.app/", label: "landing-trails.vercel.app" },
        { href: "https://medicodio.ai/", label: "medicodio.ai" },
      ],
    },
    photography: {
      blurb:
        "Off-keyboard: I chase light, composition, and candid moments-same eye for detail as in code reviews, different medium.",
    },
    /** How you build - not an “AI” silo; these are part of everyday development. */
    development: {
      blurb:
        "I develop and ship with these in the daily loop: Claude for reasoning and refactors, Cursor as the editor, MCP to wire tools and context, agent-style automations where they fit, and API design for clean boundaries. It’s all software development-just with a stronger toolchain.",
      tools: ["Claude", "MCP", "Agents", "Cursor", "API design"],
    },
  },
};
