import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scroll to top on route changes, except when targeting a hash on the home page
 * (handled by the second effect). React Router keeps scroll position by default.
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash, key]);

  useEffect(() => {
    if (pathname !== "/") return;
    if (!hash) return;
    const id = hash.replace("#", "");
    if (!id) return;
    // double rAF: wait for home layout + images to claim height
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }, [pathname, hash, key]);

  return null;
}
