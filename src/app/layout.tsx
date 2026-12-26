import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Loader } from "@/components/layout/Loader";
import { Cursor } from "@/components/layout/Cursor";
import { ScrollTheme } from "@/components/motion/ScrollTheme";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Digital Experiences. Engineered for What's Next.`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Software Development Studio`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05081C",
  width: "device-width",
  initialScale: 1,
};

/** Sets the display mode before first paint. Every page opens on a dark hero,
 *  so the unified :root tokens match that first section until ScrollTheme runs.
 *
 *  It also sweeps host-injected nodes out of <head> first. Netlify Edge adds a
 *  promotional HTML comment (and a newline) to <head> on every response, and
 *  React 19 hydrates the whole document — that stray node triggers error #418
 *  and forces a full client re-render on every page. There is no setting to
 *  disable the injection, so we remove comment nodes and whitespace-only text
 *  nodes that are direct children of <head> before the React chunks load. Our
 *  own build emits neither there, so on other hosts this is a no-op. */
const modeScript = `(function(){try{var h=document.head;if(h){for(var i=h.childNodes.length-1;i>=0;i--){var n=h.childNodes[i];if(n.nodeType===8||(n.nodeType===3&&!n.data.trim()))h.removeChild(n);}}}catch(e){}try{var m=localStorage.getItem("eliano-mode");if(m!=="dark"&&m!=="light"){m=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.mode=m;}catch(e){}})();`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.contact.email,
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="inverse" data-mode="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body>
        <noscript>
          <style>{`#eliano-loader{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Loader />
        <Cursor />
        <Nav />
        <ScrollTheme />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
