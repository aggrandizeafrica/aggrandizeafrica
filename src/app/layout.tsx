import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sales & AI Training Company in Kenya | Aggrandize Africa",
    template: "%s | Aggrandize Africa",
  },
  description:
    "Corporate sales training, AI adoption and digital marketing for African businesses. Nairobi-based trainers. Book a free consultation.",
  applicationName: site.shortName,
  openGraph: { siteName: site.shortName, locale: "en_KE", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#b8202a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
