/* Words of the page template for pages that are not in English.
   Most of them are written for one country, so they have no hreflang twin.
   A page that exists in two languages goes into TWINS, and both versions get hreflang from there. */
export const TWINS: Record<string, string>[] = [
  { en: "/telegram-advertising-agency-uae", ar: "/ar/telegram-advertising-agency-uae" },
];
/** Share image of a page in a language folder. */
export const intlImage = (dir: string, slug: string): string => `/assets/og/og-${slug}${dir === "pt-br" ? "" : `-${dir}`}.jpg`;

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

export const NL: Ui = {
  home: "Start", onThisPage: "Op deze pagina", faqKicker: "Veelgestelde vragen", faqTitle: "Goed om te weten", related: "Meer lezen",
  cta: "Vertel ons welke community je wilt laten groeien, en in welk land.", ctaStart: "Start een campagne", ctaBrief: "Stuur een briefing (Engels)",
  followA: "Ons werk volgen? Kijk op", followB: "op Telegram. De berichten zijn in het Engels.",
};
export const AR: Ui = {
  home: "الرئيسية", onThisPage: "في هذه الصفحة", faqKicker: "أسئلة شائعة", faqTitle: "أسئلة يطرحها أصحاب القنوات", related: "اقرأ أيضًا",
  cta: "أخبرنا بما تروّج له ومن يجب أن يراه.", ctaStart: "ابدأ حملتك", ctaBrief: "أرسل تفاصيل مشروعك (بالإنجليزية)",
  followA: "تابع عملنا على", followB: "في تيليجرام. المنشورات بالإنجليزية.",
};
export const UA: Ui = {
  home: "Головна", onThisPage: "На цій сторінці", faqKicker: "Часті запитання", faqTitle: "Що ще запитують", related: "Читайте також",
  cta: "Розкажіть, який канал ви просуваєте і в яких країнах.", ctaStart: "Почати кампанію", ctaBrief: "Надіслати бриф (англійською)",
  followA: "Стежте за нашою роботою в", followB: "у Telegram. Дописи там англійською.",
};
