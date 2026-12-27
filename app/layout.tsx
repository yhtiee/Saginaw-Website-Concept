import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import "./css/base.css";
import "./css/shot.css";
import "./css/chrome.css";
import "./css/pages.css";
import "./css/phone.css";

const sign = localFont({ src: "./fonts/BioRhymeExpanded-Bold.woff2", variable: "--f-sign", weight: "700", fallback: ["Rockwell", "serif"], adjustFontFallback: false });
const text = localFont({ src: "./fonts/SofiaSansSemiCondensed-Variable.woff2", variable: "--f-text", weight: "1 1000", fallback: ["Arial Narrow", "Arial", "sans-serif"] });

export const viewport: Viewport = { themeColor: "#f3f5f1" };
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Saginaw County Cavalry, pro basketball", template: "%s | Saginaw County Cavalry" },
  description: "Saginaw County has a pro basketball team. See the games, pick your seat in the Norwaine D. Reed Gymnasium and meet the owners.",
  // A concept must not compete with the club in search results. Remove "robots" when the site becomes the real one.
  robots: { index: false },
  openGraph: { siteName: "Saginaw County Cavalry", images: ["/img/share.jpg"] },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={`${sign.variable} ${text.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body><a className="skip" href="#main">Skip to the page</a><Header />{children}</body>
    </html>
  );
}
