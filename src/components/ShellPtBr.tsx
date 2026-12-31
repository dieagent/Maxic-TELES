import React from "react";
import Motion from "./Motion";

/* Header, footer and contact panel in Brazilian Portuguese. Same classes as Nav, Footer and ContactOverlay,
   so the design and the motion layer are the same. Links lead to English pages and say so. */
const Dot = () => <span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span>;
const Btn = ({ children, className = "" }: { children: string; className?: string }) => (
  <button className={`talk ${className} cta-btn`.replace("  ", " ")} type="button"><span className="talk-fill"></span><span className="talk-text">{children}</span><Dot /></button>
);
const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="f-link" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>
);

export default function ShellPtBr({ children }: { children: React.ReactNode }) {
  return (
    <div lang="pt-BR" style={{ display: "contents" }}>
      {/* The site-wide layout says lang="en"; this page is Portuguese. */}
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang="pt-BR"` }} />
      <header className="nav">
        <div className="nav-left">
          <a href="/services/" className="nav-pill">Serviços</a>
          <a href="/work/" className="nav-pill">Trabalhos</a>
          <a href="/about/" className="nav-pill">Sobre</a>
        </div>
        <a href="/" className="nav-logo" aria-label="TELES ADS, página inicial em inglês"><svg className="logo-svg"><use href="#logo" /></svg></a>
        <div className="nav-right">
          <p className="nav-meta">Foco em Telegram<br />Atendimento em inglês</p>
          <a className="talk nav-bot" href="https://t.me/TelesAgencyAI" target="_blank" rel="noopener" aria-label="Plano grátis, abre nosso bot no Telegram, em inglês">
            <span className="talk-fill"></span><span className="talk-text">Plano grátis</span><Dot />
          </a>
          <Btn className="magnetic">Contato</Btn>
          <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" /><path className="m1" d="M7 9h10" /><path className="m2" d="M7 15h10" /></svg>
          </button>
        </div>
      </header>
      <div className="menu" id="menu" hidden>
        <nav className="menu-links" aria-label="Menu">
          <a href="/services/">Serviços</a>
          <a href="/work/">Trabalhos</a>
          <a href="/about/">Sobre</a>
          <a href="/telegram-ads-cost/">Preços</a>
          <a href="/contact/">Contato</a>
        </nav>
        <Btn>Contato</Btn>
      </div>
      {children}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-a">
            <h2 className="footer-title" data-split>Vamos <br />conversar?</h2>
            <Btn className="talk--sm magnetic">Contato</Btn>
            <p className="f-dim">E-mail (em inglês)</p>
            <L href="mailto:work@telesads.com">work@telesads.com</L>
          </div>
          <div className="footer-b">
            <p className="f-dim">Páginas em inglês</p>
            <L href="/services/">Serviços</L>
            <L href="/case-studies/">Estudos de caso</L>
            <L href="/telegram-ads-cost/">Preços</L>
            <L href="/telegram-ads-cpm/">CPM por país</L>
            <L href="/about/">Sobre nós</L>
            <L href="/contact/">Contato</L>
            <L href="/privacy-policy/">Política de privacidade</L>
          </div>
          <div className="footer-c">
            <L href="https://t.me/TeIeAd">Telegram ↗</L>
            <L href="https://t.me/TelesAds">Canal ↗</L>
            <L href="https://x.com/telesadsx">X ↗</L>
            <L href="https://www.instagram.com/telesads/">Instagram ↗</L>
          </div>
          <p className="footer-d">Automate. Advertise. <br />Achieve.</p>
          <p className="footer-e">Índia · Emirados <br />Clientes no mundo todo</p>
        </div>
        <p className="footer-legal">O resultado de um anúncio depende de nicho, oferta, criativo, público, verba e das condições da plataforma. A TELES ADS não garante retorno financeiro, número de inscritos nem conversões, e não faz recomendação de investimento. Categorias reguladas só são anunciadas onde a lei e as regras da plataforma permitem.</p>
        <p className="footer-copy">© <span data-year>{new Date().getFullYear()}</span> TELES ADS</p>
        <div className="footer-mark-wrap" aria-hidden="true">
          <svg className="footer-mark logo-svg" viewBox="-6 -6 738 112"><use href="#logo" /></svg>
        </div>
      </footer>
      <div className="contact" role="dialog" aria-modal="true" aria-labelledby="contact-title" hidden>
        <svg className="contact-wipe" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-300 450 C 200 0, 600 900, 900 400 S 1500 0, 1900 500" /></svg>
        <div className="contact-inner">
          <div className="contact-top"><span className="contact-logo" role="img" aria-label="TELES ADS"><svg className="logo-svg"><use href="#logo" /></svg></span><button className="contact-close" type="button"><span>Fechar</span> ✕</button></div>
          <div className="contact-left">
            <h2 id="contact-title" className="contact-title">Vamos <br />crescer?</h2>
            <p className="contact-copy">O jeito mais rápido é pelo Telegram, em inglês. Conte o que você quer divulgar, para quem e quanto pretende investir.</p>
          </div>
          <div className="contact-right">
            <p className="contact-h">Fale com a equipe</p>
            <a className="contact-link" href="https://t.me/TeIeAd" target="_blank" rel="noopener">@TeIeAd</a>
            <p className="contact-h">E-mail</p>
            <a className="contact-link" href="mailto:work@telesads.com">work@telesads.com</a>
          </div>
        </div>
      </div>
      <Motion page="seo" />
    </div>
  );
}
