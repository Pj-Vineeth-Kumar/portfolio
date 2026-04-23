import { ArrowUpRight } from "lucide-react";

/** Fading list - “No installing … No boring” (vertical opacity ramp). */
export function ManifestoFade({ lines, className = "" }) {
  return (
    <section
      className={`border-y-2 border-[#1B1B1F] bg-[#2BB0F5] py-10 sm:py-14 ${className}`.trim()}
      aria-label="Principles"
    >
      <ul className="manifesto-fade mx-auto max-w-md space-y-0.5 px-4 text-center sm:max-w-lg">
        {lines.map((line) => (
          <li
            key={line}
            className="font-display text-xl font-extrabold leading-tight text-white sm:text-2xl md:text-3xl"
          >
            {line.endsWith(".") ? line : `${line}.`}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Wavy underline; default wave color coral - pass e.g. `className="text-white"` on dark heroes. */
export function WavyCoral({ children, className = "" }) {
  const tone = className.trim() ? className : "text-[#E85D4A]";
  return (
    <span className={`relative inline-block ${tone}`.trim()}>
      {children}
      <svg
        viewBox="0 0 120 10"
        fill="none"
        className="absolute -bottom-1 left-0 w-full min-w-[4rem] text-current"
        aria-hidden
      >
        <path
          d="M2 6 Q 20 0 40 6 T 78 6 T 118 5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

export function ScribbleNote({ children, className = "" }) {
  return <p className={`font-hand text-xl text-[#E24D3B] sm:text-2xl ${className}`.trim()}>{children}</p>;
}

/** Parent org spotlight card; content from SITE.parentCompany. */
export function GlobalCodioParentCard({ site }) {
  const p = site.parentCompany;
  if (!p) return null;
  return (
    <div className="parent-org-card relative overflow-hidden rounded-3xl border-2 border-[#1B1B1F] p-6 text-white shadow-[6px_6px_0_0_#1B1B1F] sm:p-8 md:p-10 md:rounded-[1.75rem]">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/85 sm:text-sm">
        {p.label}
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
        {p.name}
      </h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{p.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
        {p.badges.map((b) => (
          <span
            key={b}
            className="rounded-full border-2 border-white/40 bg-white/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider sm:text-sm"
          >
            {b}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-air btn-pill-air--ember btn-pill-air--compact inline-flex items-center gap-1.5"
          >
            {p.cta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {p.sibling ? (
            <a
              href={p.sibling.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline-air btn-pill-outline-air--compact inline-flex items-center gap-1 text-white"
            >
              {p.sibling.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
        <p className="font-hand text-lg text-white/90 sm:text-xl">
          <span className="-rotate-1 inline-block">This way → live product ⚡</span>
        </p>
      </div>
    </div>
  );
}

/** Playful “floating” tiles - disabled; markup kept below for easy restore. */
export function HeroFloaties() {
  /*
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="hero-floaty hero-floaty-a -left-2 top-24 h-12 w-12 rounded-2xl border-2 border-[#1B1B1F] bg-[#60A5FA] shadow-[3px_3px_0_#1B1B1F] sm:left-4 sm:top-32 sm:h-14 sm:w-14" />
      <div className="hero-floaty hero-floaty-c bottom-32 left-8 h-11 w-11 rounded-2xl border-2 border-[#1B1B1F] bg-[#A78BFA] shadow-[3px_3px_0_#1B1B1F] sm:bottom-40 sm:left-12" />
      <div className="hero-floaty hero-floaty-d right-10 bottom-24 h-9 w-9 rounded-2xl border-2 border-[#1B1B1F] bg-[#34D399] shadow-[3px_3px_0_#1B1B1F] sm:bottom-28 sm:right-16" />
    </div>
  );
  */
  return null;
}
