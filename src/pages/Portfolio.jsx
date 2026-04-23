import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Download,
  Code2,
} from "lucide-react";
import Navigation from "../components/Navigation.jsx";
import { useCvDownload } from "../components/CvDownloadModal.jsx";
import { Container, Eyebrow } from "../components/LayoutPrimitives.jsx";
import { GlobalCodioParentCard, WavyCoral } from "../components/PlayfulMarketing.jsx";
import { SITE } from "../config.js";
import { FEATURED_PROJECTS, PROJECTS_INTRO } from "../data/projects.js";

const TECH_ICONS = [
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", "JavaScript"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", "TypeScript"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", "React"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", "Next.js"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", "Node.js"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", "MongoDB"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", "PostgreSQL"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", "MySQL"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", "Docker"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", "Git"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", "C"],
  ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", "C++"],
];

const HERO_FOCUS_CHIPS = [
  { label: "GlobalCodio", href: "#elsewhere" },
  { label: "IIIT Dharwad", href: "#about", active: true },
  { label: "Full stack", href: "#tech-stack" },
];

/** Bridges purple hero + warm section: half the card reads on each background. */
const HeroAboutFloatingCard = () => (
  <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
    <div
      id="about"
      className="scroll-mt-28 overflow-hidden rounded-[1.5rem] border-2 border-[#1B1B1F] bg-white shadow-[8px_10px_0_0_rgba(27,27,31,0.92)] sm:rounded-[1.75rem] sm:shadow-[10px_14px_0_0_rgba(27,27,31,0.92)] md:scroll-mt-32 md:rounded-[2rem] md:shadow-[12px_16px_0_0_rgba(27,27,31,0.92)]"
    >
      <div className="sect-warm px-4 pt-4 pb-4 sm:p-5 md:px-6 md:py-6">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10 lg:gap-y-0">
          <div className="flex flex-col gap-4 text-center sm:gap-5 lg:col-span-5 lg:px-2 lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <Eyebrow color="bg-[#FFE0C9]">About</Eyebrow>
            </div>
            <p className="text-lg font-medium leading-relaxed text-[#3E3E43] sm:text-[1.125rem]">
              CS grad from IIIT Dharwad. I ship with GlobalCodio and MediCodio - immigration case
              management and medical coding / RCM. Product UI and engineering: builds that are{" "}
              <span className="font-display font-semibold text-ink">functional</span>, considered, and
              pleasant to use.
            </p>
            <p className="text-base leading-relaxed text-[#3E3E43] sm:text-lg">
              Web apps, design systems, and the details that keep releases smooth. Small decisions are
              what make software feel trustworthy.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border-2 border-[#1B1B1F] bg-white shadow-[4px_4px_0_0_#1B1B1F]">
              <div className="relative aspect-[4/3] w-full sm:aspect-[5/3]">
                <img
                  src="/prof.jpg"
                  alt="Pj Vineeth Kumar"
                  className="h-full w-full object-cover"
                  width={1200}
                  height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <div className="absolute bottom-3 left-0 right-0 px-4 text-center sm:bottom-5">
                  <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Pj Vineeth Kumar
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-white/85 sm:text-sm">
                    Living life one day at a time
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* =================================================================
   HERO - bold upper band + floating “stage” card (Thursday-style, no river)
================================================================= */
const Hero = () => {
  const { openCvModal } = useCvDownload();
  return (
  <section
    id="top"
    className="pointer-events-none relative z-30 scroll-mt-24 pb-[clamp(7rem,16vh,12rem)]"
  >
    {/* Purple + blobs live in a clipped layer only — overflow-x-hidden on the stage would force overflow-y:auto and clip the translated about card */}
    <div className="relative h-[100dvh] min-h-[100dvh]">
      <div className="absolute inset-0 overflow-x-clip" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-[#5E52F0] via-[#4f46e5] to-[#4338ca]" />
        <div
          className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.14),transparent_55%)]"
          aria-hidden
        />
      </div>
      <Container className="pointer-events-auto relative z-10 flex h-full flex-col justify-center pb-32 pt-12 max-md:justify-start max-md:pt-20 max-md:pb-28 sm:pb-40 sm:pt-16 md:pb-44 md:pt-20">
        <div className="relative z-20 mx-auto w-full max-w-3xl px-0 text-center text-white">
          <p className="hero-pop-1 max-md:mt-8 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/65 sm:text-xs">
            A portfolio, but less boring
          </p>
          <p className="mt-4 font-hand text-xl text-amber-200/95 sm:text-2xl">craft &amp; code →</p>

          <p className="hero-pop-2 mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:mt-6 sm:text-4xl md:text-5xl">
            I&apos;m{" "}
            <span className="underline decoration-amber-200/80 decoration-2 underline-offset-4">
              {SITE.name}
            </span>
          </p>
          <p className="hero-pop-3 mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-white/70 sm:text-base">
            Full stack developer
          </p>

          <h1 className="hero-pop-4 mt-8 break-words font-display text-[1.85rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:mt-10 sm:text-4xl md:text-5xl md:leading-[1.05] lg:text-[3rem] lg:leading-[1.02]">
            Interfaces that <span className="text-lime-200">work</span> in the{" "}
            <WavyCoral className="text-white">world</WavyCoral>{" "}
            - not just in a deck.
          </h1>

          <p className="hero-pop-6 mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
            Real builds, readable code, and product sense - not slideware.
          </p>

          <div className="relative z-20 mt-8 hidden w-full max-w-3xl flex-wrap items-center justify-center gap-2 sm:mt-10 md:mt-12 md:flex">
            {HERO_FOCUS_CHIPS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className={`min-h-[44px] items-center rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors active:opacity-90 sm:text-sm ${
                  c.active
                    ? "inline-flex border-white bg-white text-[#4338ca] shadow-sm"
                    : "inline-flex border-white/35 bg-white/10 text-white/90 hover:bg-white/15"
                }`}
              >
                {c.label}
              </a>
            ))}
          </div>

          <div className="relative z-20 mx-auto mt-8 max-w-lg sm:mt-10">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={openCvModal}
                className="btn-pill-air inline-flex cursor-pointer items-center gap-2"
              >
                <Download className="h-5 w-5 shrink-0" />
                Download CV
              </button>
            </div>
            <div className="mt-5 flex items-center justify-center sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:max-w-[16rem] sm:justify-end md:max-w-[18rem]">
              <p className="max-w-[14rem] text-center font-hand text-lg leading-snug text-white/95 sm:text-left sm:text-xl">
                <span className="-rotate-6 inline-block">One tap - no friction ⚡</span>
              </p>
            </div>
          </div>
        </div>
      </Container>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center">
        <div className="pointer-events-auto w-full max-md:translate-y-[calc(58%+2rem-24px)] md:translate-y-[calc(50%+24px)]">
          <HeroAboutFloatingCard />
        </div>
      </div>
    </div>
  </section>
  );
};

/* =================================================================
   ELSEWHERE - work · photography · AI tooling
================================================================= */
const Elsewhere = () => (
  <section
    id="elsewhere"
    className="sect-warm relative z-10 -mt-[clamp(5.5rem,12vh,9rem)] scroll-mt-28 pb-20 max-md:pt-[clamp(16rem,48vh,26rem)] md:scroll-mt-32 md:pt-[calc(12rem+4rem)] md:pb-28 lg:pt-[calc(13rem+4rem)]"
  >
    <Container>
      <div className="relative z-10 mx-auto max-w-3xl space-y-5 px-0 text-center sm:space-y-6 md:space-y-7">
        <Eyebrow color="bg-[#FFE27A]">Not only pixels</Eyebrow>
        <h2 className="break-words text-balance font-display text-[1.65rem] font-extrabold leading-[1.08] text-ink min-[400px]:text-4xl sm:text-5xl md:text-6xl md:leading-[0.98]">
          <WavyCoral>
            <span className="text-ink">Code</span>
          </WavyCoral><span className="text-ink">, </span>
          <span className="underline-sweep">care</span>
          <span className="text-ink">, and camera</span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#3E3E43] sm:text-xl">
          Three threads that don&apos;t compete—they tune how I think about products, users, and
          risk.
        </p>
        <p className="font-hand text-lg text-[#E24D3B] sm:text-xl md:text-2xl">
          random choice → pick a card
        </p>
      </div>

      <div className="mt-14 md:mt-16">
        <GlobalCodioParentCard site={SITE} />
      </div>

      <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-2 md:max-w-5xl md:mx-auto">
        {/* Mint + star texture - photography */}
        <div className="elsewhere-sticker elsewhere-card-mint relative flex min-h-[280px] flex-col overflow-hidden p-6 sm:p-7 tilt-r md:min-h-[300px]">
          <div
            className="pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full border-2 border-[#1B1B1F]/10 bg-teal-200/40 blur-[2px]"
            aria-hidden
          />
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white shadow-[2px_2px_0_0_#1B1B1F] ring-2 ring-teal-300/50">
              <Camera className="h-5 w-5 text-[#ea580c]" aria-hidden />
            </span>
            <div className="flex flex-wrap justify-end gap-1.5 pt-0.5" aria-hidden>
              <span className="h-6 rounded-lg border border-[#1B1B1F]/20 bg-teal-300/90 px-2 shadow-sm" />
              <span className="h-6 rounded-lg border border-[#1B1B1F]/20 bg-sky-300/90 px-3 shadow-sm" />
            </div>
          </div>
          <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#ea580c] sm:text-sm">
            offline
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-ink sm:text-[1.65rem]">
            <WavyCoral className="text-[#0d9488]">
              <span className="text-ink">Photography</span>
            </WavyCoral>
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Offline", "Composition", "Candid"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#1B1B1F]/15 bg-white/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-teal-900/90 sm:text-xs"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-3 flex-1 text-base leading-relaxed text-[#3f3f46]">
            {SITE.elsewhere.photography.blurb}
          </p>
          <p className="mt-4 font-hand text-xl text-[#c2410c] sm:text-2xl">
            <span className="-rotate-1 inline-block">light → frame → feeling</span>
          </p>
        </div>

        {/* Soft lavender - how I build */}
        <div className="elsewhere-sticker flex min-h-[280px] flex-col bg-[#EDE9FE] p-6 sm:p-7 tilt-l md:min-h-[300px]">
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white shadow-[2px_2px_0_0_#1B1B1F] ring-2 ring-violet-300/45">
              <Code2 className="h-5 w-5 text-[#6d28d9]" aria-hidden />
            </span>
            <div className="flex flex-wrap justify-end gap-1.5 pt-0.5" aria-hidden>
              <span className="h-2.5 w-11 rounded-md border border-[#1B1B1F]/25 bg-violet-400/90" />
              <span className="h-2.5 w-9 rounded-md border border-[#1B1B1F]/25 bg-indigo-300/90" />
            </div>
          </div>
          <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9] sm:text-sm">
            development
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-ink sm:text-[1.65rem]">
            How I{" "}
            <WavyCoral className="text-[#7c3aed]">
              <span className="text-ink">build</span>
            </WavyCoral>
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["AI tools", "APIs", "MCP"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#1B1B1F]/15 bg-white/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-violet-900/90 sm:text-xs"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-3 flex-1 text-base leading-relaxed text-[#3f3f46]">
            {SITE.elsewhere.development.blurb}
          </p>
          <p className="mt-4 font-hand text-lg text-[#6d28d9]">daily stack →</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SITE.elsewhere.development.tools.map((x) => (
              <span
                key={x}
                className="rounded-xl border-2 border-[#1B1B1F] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow-[2px_2px_0_0_#1B1B1F] sm:text-sm"
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </section>
);

/* =================================================================
   PROJECTS
================================================================= */
const ProjectCard = ({ project, tilt }) => (
  <article
    className={`sticker flex flex-col overflow-hidden p-0 ${tilt} transition-transform hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#1B1B1F]`}
  >
    <div className={`relative h-52 border-b-2 border-[#1B1B1F] sm:h-56 ${project.topBg}`}>
      <img src={project.image} alt="" className="h-full w-full object-cover" />
    </div>
    <div className="flex flex-1 flex-col bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E24D3B] sm:text-sm">
            {`project.${project.id}`}
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            {project.title}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border-2 border-[#1B1B1F] bg-[#FFF1D6] px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-wide text-ink">
          {project.pill}
        </span>
      </div>
      <p className="mt-3 flex-1 text-base leading-relaxed text-[#2B2B2F]">{project.desc}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#1B1B1F] pt-4">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-white px-2.5 py-1 font-mono text-xs font-bold sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
          {project.tag}
        </span>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill-solid-violet btn-pill-solid-violet--sm inline-flex items-center gap-1.5"
        >
          Open live
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  </article>
);

const Projects = () => (
  <section id="projects" className="sect-mint py-20 md:py-28">
    <Container>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow color="bg-white">Shipped work</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] text-ink sm:text-5xl md:text-6xl">
            Projects that
            <br />
            <span className="underline-sweep">ship</span> and feel great.
          </h2>
          <p className="mt-4 max-w-lg text-xl leading-relaxed text-[#3E3E43]">{PROJECTS_INTRO}</p>
        </div>
        <div className="lg:col-span-6">
          <div className="sticker-sm flex flex-col gap-2 bg-[#FFF1D6] p-4 sm:p-5 tilt-r">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              featured
            </p>
            <p className="font-display text-xl font-extrabold text-ink">Two case studies on this page</p>
            <p className="text-base text-[#2B2B2F]">
              More experiments, case studies, and write-ups live on the long-form project index.
            </p>
            <div className="mt-3">
              <Link to="/projects" className="btn-pill-solid-brand inline-flex items-center gap-1.5">
                See all my works
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 grid max-w-5xl mx-auto grid-cols-1 gap-8 sm:grid-cols-2">
        <ProjectCard project={FEATURED_PROJECTS[0]} tilt="tilt-l" />
        <ProjectCard project={FEATURED_PROJECTS[1]} tilt="tilt-r" />
      </div>
    </Container>
  </section>
);

/* =================================================================
   TECH - three identical rows, translate -33.333% (Array.from: no text-node flex gaps)
================================================================= */
const techGap = "gap-10 sm:gap-12";

const TechRow = () => (
  <div
    className={`flex shrink-0 flex-nowrap items-center ${techGap} pr-10 sm:pr-12`}
    aria-hidden
  >
    {TECH_ICONS.map(([src, title]) => (
      <div
        key={src}
        className="flex h-11 w-11 shrink-0 items-center justify-center sm:h-12 sm:w-12"
        title={title}
      >
        <img
          src={src}
          alt=""
          className="h-8 w-8 max-h-full max-w-full object-contain opacity-90 sm:h-9 sm:w-9"
          width={40}
          height={40}
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </div>
    ))}
  </div>
);

const TechStack = () => (
  <section
    id="tech-stack"
    className="scroll-mt-28 sect-white py-16 md:scroll-mt-32 md:py-20"
  >
    <Container>
      <div className="text-center">
        <Eyebrow>Stack</Eyebrow>
        <h2 className="mt-4 font-display text-4xl font-extrabold text-ink sm:text-5xl">Tech I reach for</h2>
        <p className="mt-2 text-lg text-[#3E3E43]">Logos in motion - tools I use in production and coursework.</p>
      </div>
    </Container>
    <div className="mt-10">
      <div className="relative overflow-x-hidden py-2">
        <div className="tech-marquee-track w-max select-none">
          {Array.from({ length: 3 }, (_, i) => (
            <TechRow key={i} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-16 bg-gradient-to-r from-[#FFFBF3] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-16 bg-gradient-to-l from-[#FFFBF3] to-transparent sm:w-24" />
      </div>
    </div>
  </section>
);

/* =================================================================
   CONTACT - full-width CTA band
================================================================= */
const ContactBlock = () => {
  const { openCvModal } = useCvDownload();
  return (
  <section id="cta" className="scroll-mt-28 md:scroll-mt-32">
    <div className="unboring-slab relative overflow-hidden py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[#1B1B1F]/10" />
      <Container className="relative">
        <div className="max-w-2xl">
          <Eyebrow color="bg-[#FFE27A] text-[#1B1B1F]">Contact</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] text-white sm:text-5xl">
            Thanks for{" "}
            <span className="underline decoration-white/50 decoration-2 underline-offset-[0.18em]">
              visiting
            </span>
            .
          </h2>
          <p className="mt-4 font-hand text-2xl text-white/90 sm:text-3xl">Calm UIs, loud craft.</p>
          <p className="mt-4 text-lg leading-relaxed text-white/85 sm:text-xl">
            If I sound like a fit, tell me about the problem you&apos;re solving - timeline, stack,
            and what success looks like. Form, socials, or mailto - same ink borders everywhere.{" "}
            <span className="font-display font-bold text-white">Boring is optional.</span> I read
            every note that isn&apos;t bulk outreach.
          </p>
          <h3 className="mt-6 font-display text-3xl font-extrabold leading-[0.95] text-white sm:text-4xl">
            Ready to <span className="text-white/90">work together</span>
            <span className="text-white">?</span>
          </h3>
          <ul className="mt-6 space-y-2 text-base text-white/95 sm:text-lg">
            {["Responses within a few days", "No spam, ever", "Side projects & collabs welcome"].map(
              (x) => (
                <li key={x} className="flex items-start gap-2 font-medium">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FDE68A]" />
                  {x}
                </li>
              )
            )}
          </ul>
          <p className="mt-6 font-hand text-xl text-white/90 sm:text-2xl">Say hi anyway - pick a door.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-pill-air btn-pill-air--indigo inline-flex w-fit items-center gap-2">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/projects"
              className="btn-pill-outline-air inline-flex w-fit items-center gap-2 text-base"
            >
              Project gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={openCvModal}
              className="btn-pill-outline-air inline-flex w-fit cursor-pointer items-center gap-2 text-base"
            >
              Download CV
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </div>
  </section>
  );
};

/* =================================================================
   PAGE
================================================================= */
export default function Portfolio() {
  return (
    <main className="min-h-dvh">
      <Navigation />
      <Hero />
      {/* <ManifestoFade lines={SITE.manifesto} /> - principles band disabled */}
      <Elsewhere />
      <Projects />
      <TechStack />
      <ContactBlock />
      <footer className="sect-cream py-3 sm:py-4">
        <Container>
          <p className="text-center font-mono text-sm leading-snug text-[#3E3E43] sm:text-base">
            <span className="block sm:inline">Hand-built with React, Vite &amp; a little chaos.</span>{" "}
            <span className="text-[#6B6B70] sm:mx-1">·</span>{" "}
            <span className="block sm:inline">
              © {new Date().getFullYear()} {SITE.name}.
            </span>
          </p>
        </Container>
      </footer>
    </main>
  );
}
