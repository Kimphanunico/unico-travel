import type { Metadata } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import ScrollReveal from "@/components/ScrollReveal";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContactBar from "@/components/FloatingContactBar";
import CookieConsent from "@/components/CookieConsent";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SITE_URL } from "@/lib/site";

// Fonts are self-hosted from npm (@fontsource) instead of next/font/google,
// so builds never depend on fetching from Google. Poppins is applied to the
// English site only (no Vietnamese glyphs); Inter Tight covers Vietnamese.

export const metadata: Metadata = {
  title: {
    default: "Unico Travel Vietnam DMC | Journeys Worth Remembering",
    template: "%s | Unico Travel Vietnam DMC",
  },
  description:
    "Unico Travel designs thoughtfully crafted trips across the globe, from coastal escapes to mountain expeditions. Let's plan your next journey.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Unico Travel Vietnam DMC | Journeys Worth Remembering",
    description:
      "Thoughtfully crafted trips across the globe. Let's plan your next journey.",
    siteName: "Unico Travel Vietnam DMC",
    type: "website",
  },
  verification: {
    google: "sECprBaiZFwT4tnERMzj7YlQXTMYJuw8_0S1T1oU-eU",
  },
};

// Structured data (schema.org) so Google and AI-powered search results can
// correctly identify Unico Travel as a business, show its logo, and
// associate it with the Unico Visa sister brand via "sameAs". This does not
// control what appears in search on unicovisa.com.vn itself -- that would
// need the same kind of markup added on that site.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Unico Travel",
  alternateName: "Unico Travel Vietnam DMC",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/logo.png`,
  description:
    "Unico Travel designs thoughtfully crafted trips across Vietnam and beyond, from coastal escapes to mountain expeditions.",
  telephone: "+84376792974",
  email: "admin@unicovisa.com.vn",
  address: {
    "@type": "PostalAddress",
    streetAddress: "29A Nguyen Dinh Chieu",
    addressLocality: "Ho Chi Minh City",
    addressCountry: "VN",
  },
  areaServed: "VN",
  sameAs: ["https://unicovisa.com.vn"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-locale="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>
          <ScrollReveal />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContactBar />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
