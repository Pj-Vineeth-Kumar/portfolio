import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Download, X } from "lucide-react";
import { SITE } from "../config.js";

const CvDownloadContext = createContext(null);

function CvDownloadDialog({ open, onClose, onConfirm }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-6 sm:items-center sm:p-6 sm:pb-6">
      <button
        type="button"
        className="absolute inset-0 bg-[#1B1B1F]/50 backdrop-blur-[2px]"
        aria-label="Close"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-download-title"
        className="relative z-10 max-h-[min(92dvh,100%)] w-full max-w-md overflow-y-auto overscroll-contain rounded-[1.5rem] border-2 border-[#1B1B1F] bg-[#FFFBF3] p-5 shadow-[6px_8px_0_0_#1B1B1F] sm:p-7 touch-manipulation"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1B1B1F] bg-white text-ink shadow-[2px_2px_0_0_#1B1B1F] transition-transform hover:-translate-y-px"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#5E52F0]">
          Resume
        </p>
        <h2
          id="cv-download-title"
          className="mt-2 pr-10 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl"
        >
          Download your copy?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#3E3E43]">
          This saves{" "}
          <span className="font-mono text-sm font-bold text-ink">
            {SITE.resumeDownloadFilename}
          </span>{" "}
          from this site to your device.
        </p>
        <p className="mt-2 font-hand text-lg text-[#E24D3B]">One confirm — then it&apos;s yours.</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-full border-2 border-[#1B1B1F] bg-white px-4 py-2.5 font-display text-base font-bold text-ink shadow-[2px_2px_0_0_#1B1B1F] transition-transform hover:-translate-y-px active:translate-y-0"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#1B1B1F] bg-[#FFE27A] px-4 py-2.5 font-display text-base font-bold text-ink shadow-[2px_2px_0_0_#1B1B1F] transition-transform hover:-translate-y-px active:translate-y-0"
          >
            <Download className="h-4 w-4 shrink-0" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export function CvDownloadProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openCvModal = useCallback(() => setOpen(true), []);
  const closeCvModal = useCallback(() => setOpen(false), []);

  const confirmDownload = useCallback(() => {
    const a = document.createElement("a");
    a.href = SITE.resumePdfUrl;
    a.download = SITE.resumeDownloadFilename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    closeCvModal();
  }, [closeCvModal]);

  return (
    <CvDownloadContext.Provider value={{ openCvModal }}>
      {children}
      <CvDownloadDialog open={open} onClose={closeCvModal} onConfirm={confirmDownload} />
    </CvDownloadContext.Provider>
  );
}

export function useCvDownload() {
  const ctx = useContext(CvDownloadContext);
  if (!ctx) {
    throw new Error("useCvDownload must be used within CvDownloadProvider");
  }
  return ctx;
}
