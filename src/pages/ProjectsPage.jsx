import { Link } from "react-router-dom";
import { ArrowLeft, Code2, Linkedin, Github, Palette, Sparkles } from "lucide-react";
import Navigation from "../components/Navigation.jsx";
import { useCvDownload } from "../components/CvDownloadModal.jsx";
import { Container, Eyebrow } from "../components/LayoutPrimitives.jsx";
import { WavyCoral } from "../components/PlayfulMarketing.jsx";
import ProjectGalleryCard from "../components/ProjectGalleryCard.jsx";
import { PROJECT_SECTIONS, PROJECTS_INTRO } from "../data/projects.js";
import { SITE } from "../config.js";

const tilts = ["tilt-l", "tilt-r"];

export default function ProjectsPage() {
  const { openCvModal } = useCvDownload();
  return (
    <div className="min-h-dvh">
      <Navigation />

      <section className="relative overflow-hidden border-b-2 border-[#1B1B1F] sect-cream">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
        <Container className="relative pb-8 pt-28 md:pb-10 md:pt-32">
          <Link
            to="/"
            className="mb-3 inline-flex items-center gap-2 font-display text-base font-bold text-[#1D4ED8] transition-colors hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back home
          </Link>

          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
            <div className="max-w-2xl flex-1">
              <div className="mb-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-[#E7E1FB] text-[#6B38FB] sm:h-10 sm:w-10">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} aria-hidden />
              </div>
              <Eyebrow color="bg-[#DFF1E6]">Index</Eyebrow>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
                <WavyCoral>
                  <span className="text-ink">Projects</span>
                </WavyCoral>{" "}
                in the open
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3E3E43] sm:text-lg">
                {PROJECTS_INTRO}
              </p>
            </div>

            <div className="flex w-full flex-wrap items-center justify-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-[#FFFBF3] px-3 py-2 shadow-[3px_3px_0_0_#1B1B1F] sm:w-auto sm:flex-nowrap sm:px-4 sm:py-3">
              <a
                href="https://www.linkedin.com/in/pj-vineeth-kumar-88610927b/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white text-ink transition-colors hover:bg-[#FFF1D6] sm:h-12 sm:w-12"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="https://github.com/PjVineeth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white text-ink transition-colors hover:bg-[#FFF1D6] sm:h-12 sm:w-12"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <Link
                to="/contact"
                className="btn-pill-solid-brand inline-flex min-h-10 min-w-[10rem] flex-1 items-center justify-center sm:min-w-0 sm:flex-initial"
              >
                Contact me
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <div className="space-y-16 py-12 md:space-y-20 md:py-16">
        {PROJECT_SECTIONS.map((section, sIdx) => {
          const Icon = section.id === "design" ? Palette : Code2;
          return (
            <section key={section.id} className="scroll-mt-24" id={section.id}>
              <Container>
                <div
                  className={`mb-8 inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B1F] px-4 py-2 font-display text-base font-bold text-ink shadow-[3px_3px_0_0_#1B1B1F] ${
                    section.id === "design"
                      ? "bg-gradient-to-r from-[#FDE3E0] to-[#FFE0C9]"
                      : "bg-gradient-to-r from-[#D9E6FF] to-[#DFF1E6]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.5} />
                  {section.label}
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
                  {section.items.map((project, i) => (
                    <ProjectGalleryCard
                      key={project.id}
                      project={project}
                      tilt={tilts[(i + sIdx) % 2]}
                    />
                  ))}
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <section className="border-t-2 border-[#1B1B1F] sect-peach py-16 md:py-20">
        <Container>
          <div className="sticker max-w-2xl bg-[#FFFBF3] p-6 sm:p-8 tilt-l">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E24D3B] sm:text-sm">
              next step
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Let&apos;s work together on your next build.
            </h2>
            <p className="mt-2 text-lg text-[#3E3E43]">
              Full contact form, CV, and social links - all on this site, same design system.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <p className="font-hand text-lg text-[#E24D3B] sm:text-xl">This way →</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-pill-solid-violet inline-flex items-center gap-2">
                  Get in touch
                </Link>
                <button
                  type="button"
                  onClick={openCvModal}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-white px-4 py-2.5 font-display text-base font-bold text-ink shadow-[0_2px_4px_-1px_rgba(0,0,0,.1)] transition-transform hover:-translate-y-px"
                >
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <footer className="border-t-2 border-[#1B1B1F] sect-cream py-8">
        <Container>
          <p className="text-center font-mono text-base text-[#3E3E43]">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </Container>
      </footer>
    </div>
  );
}
