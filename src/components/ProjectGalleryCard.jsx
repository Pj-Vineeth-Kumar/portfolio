import { Link2 } from "lucide-react";

/** Compact project tile (mirrors the original /projects page cards). */
export default function ProjectGalleryCard({ project, tilt = "tilt-l" }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`sticker block cursor-pointer overflow-hidden p-0 text-left transition-transform ${tilt} hover-wobble hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#1B1B1F]`}
    >
      <div className="relative h-[200px] overflow-hidden sm:h-[220px]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between sm:left-4 sm:right-4">
          <div className="pr-2 text-white">
            <h3 className="text-pretty font-display text-xl font-extrabold leading-tight sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-sm font-medium text-white/85">{project.tag}</p>
          </div>
          <span className="pointer-events-none inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white text-[#1B1B1F]">
            <Link2 className="h-4 w-4" />
          </span>
        </div>
      </div>
    </a>
  );
}
