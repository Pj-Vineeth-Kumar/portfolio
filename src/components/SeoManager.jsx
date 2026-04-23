import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config.js";

const absolute = (path) => {
  const base = SITE.siteUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
};

function upsertMetaByName(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertMetaByProperty(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLinkRel(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const PAGES = {
  "/": {
    title: `Home · ${SITE.name}`,
    description: SITE.siteDescription,
  },
  "/projects": {
    title: `Projects · ${SITE.name}`,
    description: `Selected work by ${SITE.name} — design and full stack projects, case studies, and experiments in React, Next.js, and product engineering.`,
  },
  "/contact": {
    title: `Contact · ${SITE.name}`,
    description: `Get in touch with ${SITE.name} for collaborations, full stack roles, and product builds. Contact form and links.`,
  },
};

/**
 * Updates document title, canonical, and Open Graph / Twitter tags on client navigations
 * (complements static tags in index.html for crawlers that run JavaScript).
 */
export default function SeoManager() {
  const { pathname } = useLocation();
  const page = useMemo(() => PAGES[pathname] ?? PAGES["/"], [pathname]);
  const canonical = useMemo(
    () => absolute(pathname === "" ? "/" : pathname),
    [pathname]
  );
  const ogImage = useMemo(() => absolute(SITE.ogImagePath), []);

  useEffect(() => {
    document.title = page.title;
    upsertMetaByName("description", page.description);
    upsertLinkRel("canonical", canonical);

    upsertMetaByProperty("og:type", "website");
    upsertMetaByProperty("og:site_name", SITE.name);
    upsertMetaByProperty("og:title", page.title);
    upsertMetaByProperty("og:description", page.description);
    upsertMetaByProperty("og:url", canonical);
    upsertMetaByProperty("og:image", ogImage);
    upsertMetaByProperty("og:image:alt", `${SITE.name} — portfolio`);
    upsertMetaByProperty("og:locale", "en_US");

    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", page.title);
    upsertMetaByName("twitter:description", page.description);
    upsertMetaByName("twitter:image", ogImage);
  }, [page, canonical, ogImage]);

  return null;
}
