import type { Metadata } from "next";
import { Eczar, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

// Self-hosted at build time instead of fetched from Google on every visit: one
// less third-party round trip before first paint, and no layout shift when the
// webfont swaps in. globals.css keeps using the families through these variables.
const eczar = Eczar({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://www.humundata.com";
const title = "HuMun — Your always-on data analyst";
const description =
  "HuMun is a senior data analyst that never sleeps — an AI agent watching your site, store, and ad data around the clock. Every morning it tells you what changed, why, and what to do.";

export const metadata: Metadata = {
  // Lets Next resolve the relative icon and Open Graph URLs below into the
  // absolute ones that link previews need.
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "HuMun",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${eczar.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        <Nav />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
