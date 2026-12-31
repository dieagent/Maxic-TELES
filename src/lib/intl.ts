/* Words of the page frame for pages that are not in English.
   A page in another language is written for its own country, so it has no hreflang twin.
   Add hreflang only when the same page exists in two languages. */
export type Ui = {
  home: string; onThisPage: string; faqKicker: string; faqTitle: string; related: string; cta: string; ctaStart: string; ctaBrief: string; followA: string; followB: string;
};
export const EN: Ui = {
  home: "Home", onThisPage: "On this page", faqKicker: "Frequently asked questions", faqTitle: "Common questions", related: "Related",
  cta: "Tell us what you are promoting and where it needs to reach.", ctaStart: "Start a campaign", ctaBrief: "Send a brief",
  followA: "Building a channel long-term? Follow", followB: "for case-study breakdowns and honest notes — no hype, no fake-member talk.",
};
export const PT_BR: Ui = {
  home: "Início", onThisPage: "Nesta página", faqKicker: "Perguntas frequentes", faqTitle: "Dúvidas comuns", related: "Leia também",
  cta: "Conte o que você quer divulgar e quem precisa ver.", ctaStart: "Falar com a equipe", ctaBrief: "Enviar um briefing (em inglês)",
  followA: "Quer acompanhar nosso trabalho? Siga", followB: "no Telegram. Os posts são em inglês.",
};

