"use client";

import { useEffect } from "react";

/**
 * Starts the site's motion layer (GSAP + Lenis) once the page has rendered.
 * `page` selects which page-specific animations run.
 */
export default function Motion({ page }: { page: "home" | "about" | "work" | "case" | "seo" }) {
  useEffect(() => {
    let cancelled = false;
    import("@/motion/site").then(({ initSite }) => {
      if (!cancelled) initSite(page);
    });
    return () => {
      cancelled = true;
    };
  }, [page]);
  return null;
}
