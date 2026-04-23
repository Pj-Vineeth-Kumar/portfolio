export const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 md:px-10 ${className}`}>{children}</div>
);

export const Eyebrow = ({ children, color = "bg-[#FFE27A]" }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B1F] px-3 py-1 font-display font-bold text-sm uppercase tracking-[0.14em] shadow-[3px_3px_0_0_#1B1B1F] ${color}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-[#1B1B1F]" />
    {children}
  </span>
);
