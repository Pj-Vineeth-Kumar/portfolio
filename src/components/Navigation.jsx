import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE } from "../config.js";

const homeHashLinks = [
  { to: "/#about", label: "About" },
  { to: "/#tech-stack", label: "Tech Stack" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className="site-nav-dock fixed inset-x-0 top-0 z-50 flex justify-center pb-2 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] touch-manipulation"
      data-nav="dock"
    >
      <div className="flex w-full max-w-6xl flex-col items-stretch">
        <div
          className={`nav-dock-bar flex w-full flex-wrap items-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-[#FFFBF3] px-3 py-2 transition-all sm:flex-nowrap sm:gap-1.5 ${
            scrolled ? "shadow-[4px_4px_0_0_#1B1B1F]" : "shadow-[2px_2px_0_0_#1B1B1F]"
          }`}
        >
          <Link
            to="/"
            className="flex min-h-[24px] min-w-0 shrink-0 items-center gap-2 border-r-0 pr-0 md:border-r-2 md:border-[#1B1B1F] md:pr-3"
          >
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-[#1D4ED8]">
              <span className="h-2 w-2 rounded-[2px] bg-white" />
            </span>
            <span className="max-w-[220px] truncate font-display text-base font-extrabold tracking-tight text-ink sm:max-w-none sm:text-lg">
              {SITE.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {homeHashLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-full px-3 py-1.5 font-display text-base font-semibold text-ink transition-colors hover:bg-[#FFF1D6]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/projects"
              className={`rounded-full px-3 py-1.5 font-display text-base font-semibold transition-colors hover:bg-[#FFF1D6] ${
                location.pathname === "/projects" ? "bg-[#FFF1D6] text-ink" : "text-ink"
              }`}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className={`rounded-full px-3 py-1.5 font-display text-base font-semibold transition-colors hover:bg-[#FFF1D6] ${
                location.pathname === "/contact" ? "bg-[#FFF1D6] text-ink" : "text-ink"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#5E52F0] px-3 py-2 font-display text-sm font-bold text-white shadow-[0_2px_6px_-1px_rgba(0,0,0,.18)] transition-transform hover:-translate-y-px hover:bg-[#4f46e5] sm:px-4 sm:text-base"
            >
              Get in touch
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-2 max-h-[min(70vh,28rem)] w-full overflow-y-auto overscroll-contain rounded-2xl border-2 border-[#1B1B1F] bg-[#FFFBF3] p-2 shadow-[4px_4px_0_0_#1B1B1F] md:hidden">
            {homeHashLinks.map((l) => (
              <Link
                key={l.to + "m"}
                to={l.to}
                onClick={close}
                className="block min-h-[48px] rounded-xl px-3 py-3 font-display text-base font-semibold leading-snug text-ink hover:bg-[#FFF1D6] active:bg-[#FFF1D6]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/projects"
              onClick={close}
              className={`block min-h-[48px] rounded-xl px-3 py-3 font-display text-base font-semibold leading-snug hover:bg-[#FFF1D6] active:bg-[#FFF1D6] ${
                location.pathname === "/projects" ? "bg-[#FFF1D6] text-ink" : "text-ink"
              }`}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              onClick={close}
              className={`block min-h-[48px] rounded-xl px-3 py-3 font-display text-base font-semibold leading-snug hover:bg-[#FFF1D6] active:bg-[#FFF1D6] ${
                location.pathname === "/contact" ? "bg-[#FFF1D6] text-ink" : "text-ink"
              }`}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
