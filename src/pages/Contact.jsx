import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import Navigation from "../components/Navigation.jsx";
import { useCvDownload } from "../components/CvDownloadModal.jsx";
import { Container, Eyebrow } from "../components/LayoutPrimitives.jsx";
import { ScribbleNote, WavyCoral } from "../components/PlayfulMarketing.jsx";
import { SITE } from "../config.js";

const Squiggle = ({ className = "" }) => (
  <svg viewBox="0 0 140 20" fill="none" className={className} aria-hidden>
    <path
      d="M2 10 Q 15 0, 28 10 T 54 10 T 80 10 T 106 10 T 138 10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { openCvModal } = useCvDownload();

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("Contact form response");
    const body = encodeURIComponent(
      [
        message.trim(),
        "",
        "-",
        "Best regards,",
        name.trim() || "-",
        `Contact: ${email}`,
      ].join("\n")
    );
    const addr = SITE.email || "";
    window.location.href = `mailto:${addr}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "mt-1.5 min-h-[48px] w-full rounded-xl border-2 border-[#1B1B1F] bg-white px-4 py-3 font-mono text-base text-ink placeholder:text-[#6B6B70] shadow-[2px_2px_0_0_#1B1B1F] outline-none transition-shadow focus:shadow-[3px_3px_0_0_#1D4ED8]";

  return (
    <div className="min-h-dvh">
      <Navigation />

      <section className="relative overflow-hidden border-b-2 border-[#1B1B1F] sect-cream">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-50" />
        <Container className="relative pb-6 pt-28 md:pb-8 md:pt-32">
          <div className="flex w-full max-w-2xl flex-col items-start gap-3 sm:gap-3.5">
            <Link
              to="/#cta"
              className="inline-flex shrink-0 items-center gap-1.5 font-display text-base font-bold text-[#1D4ED8] transition-colors hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <Eyebrow color="bg-[#D9E6FF]">Contact</Eyebrow>
          </div>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-ink sm:mt-4 sm:text-5xl md:text-6xl">
            Let&apos;s talk about your{" "}
            <WavyCoral>
              <span className="text-ink">next</span>
            </WavyCoral>{" "}
            project.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#3E3E43] sm:text-lg">
            Send a note - I usually reply within a couple of days. For a faster ping, use the
            social links below.
          </p>
        </Container>
        <Squiggle className="mx-4 mt-1 w-28 text-[#E24D3B] sm:mx-6 md:mx-10" />
      </section>

      <section className="py-16 md:py-20 sect-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="sticker p-6 sm:p-8 bg-[#DFF1E6] tilt-l">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8] sm:text-sm">
                  availability
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                  Open to collaborations
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#2B2B2F]">
                  Full stack, UI/UX, and product-minded builds - from prototypes to production.
                </p>
                <ul className="mt-6 space-y-2.5 text-base text-ink">
                  {["Web apps & design systems", "Freelance & contract work", "Open source"].map(
                    (x) => (
                      <li key={x} className="flex items-start gap-2 font-medium">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                        {x}
                      </li>
                    )
                  )}
                </ul>
                <div className="mt-6 border-t-2 border-dashed border-[#1B1B1F] pt-4">
                  <p className="text-sm font-mono uppercase tracking-[0.12em] text-[#4A4A4E]">
                    Elsewhere
                  </p>
                  <ul className="mt-3 space-y-2">
                    {SITE.social.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-display text-base font-bold text-ink underline-offset-2 hover:underline"
                        >
                          {s.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="sticker p-6 sm:p-8 bg-[#FFFBF3] tilt-r">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-dashed border-[#1B1B1F] pb-4">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E24D3B] sm:text-sm">
                      form.message
                    </p>
                    <h2 className="font-display text-3xl font-extrabold text-ink">Write to me</h2>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#4A4A4E] sm:text-sm">
                    Opens your mail app
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="c-name" className="font-display text-base font-bold text-ink">
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="font-display text-base font-bold text-ink">
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      className={inputClass}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="font-display text-base font-bold text-ink">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      className={`${inputClass} min-h-[120px] resize-y`}
                      placeholder="What are we building?"
                      required
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="btn-pill-solid-violet inline-flex min-h-[48px] items-center gap-2 px-5"
                    >
                      <Send className="h-4 w-4" />
                      Send with email
                    </button>
                    <button
                      type="button"
                      onClick={openCvModal}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-white px-4 py-2.5 font-display text-base font-bold text-ink shadow-[0_2px_4px_-1px_rgba(0,0,0,.1)] transition-transform hover:-translate-y-px touch-manipulation"
                    >
                      View CV
                    </button>
                  </div>
                  <ScribbleNote className="text-left text-lg">No SaaS form - your mail app opens.</ScribbleNote>
                </div>
                {SITE.email === "hello@example.com" && (
                  <p className="mt-4 text-sm text-[#4A4A4E]">
                    Tip: set your real address in <span className="font-mono">src/config.js</span> so
                    mailto has a recipient.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t-2 border-[#1B1B1F] sect-blue py-20 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow color="bg-[#FFE27A] text-[#1B1B1F]">Back to portfolio</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl">
              Curious about my work? Start on the home page.
            </h2>
            <div className="mt-8">
              <Link
                to="/"
                className="btn-pill-air btn-pill-air--indigo inline-flex min-h-[48px] w-fit items-center gap-2 px-5 touch-manipulation"
              >
                Back home <ArrowRight className="h-4 w-4" />
              </Link>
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
