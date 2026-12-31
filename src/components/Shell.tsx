import React from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import ContactOverlay from "./ContactOverlay";
import Motion from "./Motion";

/** Nav + page body + footer + contact overlay + motion layer. */
/* path: the page address, for the lead bot button's page tag (see lib/bot.ts). */
export default function Shell({ page, current, path, children }: { page: "home" | "about" | "work" | "case" | "seo"; current?: string; path?: string; children: React.ReactNode }) {
  return (
    <>
      <Nav current={current} path={path} />
      {children}
      <Footer />
      <ContactOverlay />
      <Motion page={page} />
    </>
  );
}
