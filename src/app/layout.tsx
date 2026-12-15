import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import LogoSprite from "@/components/LogoSprite";
import Loader from "@/components/Loader";
import { DOMAIN } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-display", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  applicationName: "TELES ADS",
  icons: { icon: "/assets/favicon.png", apple: "/assets/logo-512.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { themeColor: "#FF5C00", width: "device-width", initialScale: 1 };

// Show the loader only when JS runs and motion is allowed; never lock the page.
const loaderScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("is-loading");setTimeout(function(){document.documentElement.classList.remove("is-loading")},7000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title="TELES ADS Insights" href="/rss.xml" />
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body suppressHydrationWarning>
        <LogoSprite />
        <a className="skip" href="#main">Skip to content</a>
        <Loader />
        {children}
      </body>
    </html>
  );
}
