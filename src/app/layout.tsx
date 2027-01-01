import type { Metadata, Viewport } from "next";
import LogoSprite from "@/components/LogoSprite";
import Loader from "@/components/Loader";
import AiReferralTracker from "@/components/AiReferralTracker";
import { Analytics } from "@vercel/analytics/react";
import { DOMAIN } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  applicationName: "TELES ADS",
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/assets/favicon.png", type: "image/png", sizes: "196x196" }], apple: "/assets/logo-512.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { themeColor: "#FF5C00", width: "device-width", initialScale: 1 };

// Show the loader only when JS runs and motion is allowed; never lock the page.
const loaderScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("is-loading");setTimeout(function(){document.documentElement.classList.remove("is-loading")},7000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/6f186b99b056d3e3-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/103fc5fac08dcb15-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="alternate" type="application/rss+xml" title="TELES ADS Insights" href="/rss.xml" />
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body suppressHydrationWarning>
        <LogoSprite />
        <a className="skip" href="#main">Skip to content</a>
        <Loader />
        {children}
        <AiReferralTracker />
        <Analytics />
      </body>
    </html>
  );
}
