import React from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import ContactOverlay from "./ContactOverlay";
import { WhatsAppFloat } from "./WhatsApp";
import Motion from "./Motion";

/** Nav + page body + footer + contact overlay + motion layer. */
export default function Shell({ page, current, children }: { page: "home" | "about" | "work" | "case" | "seo"; current?: string; children: React.ReactNode }) {
  return (
    <>
      <Nav current={current} />
      {children}
      <Footer />
      <ContactOverlay />
      <WhatsAppFloat />
      <Motion page={page} />
    </>
  );
}
