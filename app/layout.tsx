import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import { DISPLAY_BOOT_SCRIPT } from "@/lib/themes";
import "./globals.css";
import "./fonts/extended.css";

/**
 * Both fonts are served from files in app/fonts rather than fetched from
 * Google at build time: a failed download there fails the whole deploy. The
 * files are Google's own (SIL Open Font License). The Latin subsets are loaded
 * and preloaded here; the other scripts are declared in fonts/extended.css and
 * fetched by the browser only when a page uses them.
 */
const cinzel = localFont({
  // One variable file covers both weights the site uses.
  src: "./fonts/cinzel-latin.woff2",
  weight: "500 700",
  variable: "--font-cinzel",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const alegreya = localFont({
  src: [
    { path: "./fonts/alegreya-sans-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/alegreya-sans-500-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/alegreya-sans-700-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-alegreya",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.tagline,
};

export const viewport: Viewport = {
  // The default palette's mid tone. Reading the chosen theme here would force
  // every page to render per-request and lose static generation, which is a bad
  // trade for the colour of the mobile browser chrome.
  themeColor: "#ece3f7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script sets data-theme on this element
    // before React hydrates, so server and client markup legitimately differ.
    <html
      lang="en"
      className={`${cinzel.variable} ${alegreya.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking on purpose. It must run before the body paints, or every
            visitor on a non-default theme sees a flash of Midnight. */}
        <script dangerouslySetInnerHTML={{ __html: DISPLAY_BOOT_SCRIPT }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
