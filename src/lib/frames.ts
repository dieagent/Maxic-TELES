import { PT_BR, NL, AR, UA, type Ui } from "./intl";

/* The words around a page that is not in English: header, menu, footer and contact panel. */
export type Frame = {
  lang: string; dir: "ltr" | "rtl"; locale: string; ui: Ui;
  services: string; work: string; about: string; aboutUs: string; cases: string; cpm: string; prices: string; privacy: string; contact: string;
  englishPages: string; email: string; emailNote: string; channel: string; team: string; close: string; plan: string;
  homeLabel: string; planLabel: string; openMenu: string; meta: [string, string]; talk: [string, string]; where: [string, string]; grow: [string, string];
  legal: string; contactCopy: string;
};

/* The key is the folder of the language in the address. */
export const FRAMES: Record<string, Frame> = {
  "pt-br": {
    lang: "pt-BR", dir: "ltr", locale: "pt_BR", ui: PT_BR,
    services: "Serviços", work: "Trabalhos", about: "Sobre", aboutUs: "Sobre nós", cases: "Estudos de caso", cpm: "CPM por país", prices: "Preços", privacy: "Política de privacidade", contact: "Contato",
    englishPages: "Páginas em inglês", email: "E-mail", emailNote: "E-mail (em inglês)", channel: "Canal ↗", team: "Fale com a equipe", close: "Fechar", plan: "Plano grátis",
    homeLabel: "TELES ADS, página inicial em inglês", planLabel: "Plano grátis, abre nosso bot no Telegram, em inglês", openMenu: "Abrir menu",
    meta: ["Foco em Telegram", "Atendimento em inglês"], talk: ["Vamos", "conversar?"], where: ["Índia · Emirados", "Clientes no mundo todo"], grow: ["Vamos", "crescer?"],
    legal: "O resultado de um anúncio depende de nicho, oferta, criativo, público, verba e das condições da plataforma. A TELES ADS não garante retorno financeiro, número de inscritos nem conversões, e não faz recomendação de investimento. Categorias reguladas só são anunciadas onde a lei e as regras da plataforma permitem.",
    contactCopy: "O jeito mais rápido é pelo Telegram, em inglês. Conte o que você quer divulgar, para quem e quanto pretende investir.",
  },
  nl: {
    lang: "nl", dir: "ltr", locale: "nl_NL", ui: NL,
    services: "Diensten", work: "Werk", about: "Over ons", aboutUs: "Over ons", cases: "Klantcases", cpm: "Prijzen per land", prices: "Pakketprijzen", privacy: "Privacybeleid", contact: "Contact",
    englishPages: "Engelstalige pagina's", email: "E-mail", emailNote: "E-mail (in het Engels)", channel: "Kanaal ↗", team: "Spreek het team", close: "Sluiten", plan: "Gratis plan",
    homeLabel: "TELES ADS, Engelstalige startpagina", planLabel: "Gratis plan, opent onze Telegram-bot in het Engels", openMenu: "Menu openen",
    meta: ["Gericht op Telegram", "Contact in het Engels"], talk: ["Zullen we", "praten?"], where: ["India · Emiraten", "Klanten wereldwijd"], grow: ["Klaar om", "te groeien?"],
    legal: "Het resultaat van een advertentie hangt af van niche, aanbod, tekst, doelgroep, budget en de regels van het platform. TELES ADS garandeert geen rendement, aantal leden of conversies en geeft geen beleggingsadvies. Gereguleerde producten adverteren we alleen waar de wet en de platformregels dat toestaan.",
    contactCopy: "Via Telegram gaat het het snelst, in het Engels. Vertel wat je wilt promoten, in welke landen en met welk budget.",
  },
  ar: {
    lang: "ar", dir: "rtl", locale: "ar_AE", ui: AR,
    services: "الخدمات", work: "أعمالنا", about: "من نحن", aboutUs: "من نحن", cases: "نتائج العملاء", cpm: "الأسعار حسب الدولة", prices: "أسعار الباقات", privacy: "سياسة الخصوصية", contact: "تواصل معنا",
    englishPages: "صفحات بالإنجليزية", email: "البريد الإلكتروني", emailNote: "البريد الإلكتروني (بالإنجليزية)", channel: "القناة ↗", team: "تحدث مع الفريق", close: "إغلاق", plan: "خطة مجانية",
    homeLabel: "الصفحة الرئيسية لموقع TELES ADS بالإنجليزية", planLabel: "خطة مجانية، يفتح بوت تيليجرام بالإنجليزية", openMenu: "فتح القائمة",
    meta: ["متخصصون في تيليجرام", "الرد بالإنجليزية"], talk: ["لنتحدث", "عن قناتك"], where: ["الهند · الإمارات", "عملاء حول العالم"], grow: ["جاهز", "للنمو؟"],
    legal: "تعتمد نتيجة الإعلان على المجال والعرض والنص والجمهور والميزانية وشروط المنصة. لا تضمن TELES ADS أرباحًا أو عددًا من الأعضاء أو التحويلات، ولا تقدم توصيات استثمارية. نعلن عن المنتجات الخاضعة للتنظيم فقط حيث يسمح القانون وقواعد المنصة بذلك.",
    contactCopy: "أسرع طريقة هي تيليجرام، وباللغة الإنجليزية. أخبرنا بما تريد الترويج له، ولمن، وبأي ميزانية.",
  },
  ua: {
    lang: "uk", dir: "ltr", locale: "uk_UA", ui: UA,
    services: "Послуги", work: "Роботи", about: "Про нас", aboutUs: "Про нас", cases: "Кейси", cpm: "Ціни за країнами", prices: "Ціни пакетів", privacy: "Політика приватності", contact: "Контакти",
    englishPages: "Сторінки англійською", email: "Ел. пошта", emailNote: "Ел. пошта (англійською)", channel: "Канал ↗", team: "Написати команді", close: "Закрити", plan: "План за 0 ₴",
    homeLabel: "TELES ADS, головна сторінка англійською", planLabel: "Безкоштовний план, відкриває нашого бота в Telegram англійською", openMenu: "Відкрити меню",
    meta: ["Фокус на Telegram", "Відповідаємо англійською"], talk: ["Поговорімо", "про канал"], where: ["Індія · Емірати", "Клієнти в різних країнах"], grow: ["Готові", "зростати?"],
    legal: "Результат реклами залежить від теми, пропозиції, тексту, аудиторії, бюджету та правил платформи. TELES ADS не гарантує прибутку, кількості підписників чи конверсій і не дає інвестиційних порад. Регульовані продукти рекламуємо лише там, де це дозволяють закон і правила платформи.",
    contactCopy: "Найшвидше через Telegram, англійською. Напишіть, що ви просуваєте, в яких країнах і з яким бюджетом.",
  },
};
