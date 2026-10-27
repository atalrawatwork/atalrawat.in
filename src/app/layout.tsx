import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
//google analytics
import { GoogleAnalytics } from '@next/third-parties/google';
//ms clearity
import Script from 'next/script';



// Handwritten accent font, used sparingly for the hand-made feel.
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], display: "swap", variable: "--font-hand" });

export const viewport: Viewport = { themeColor: "#7c3aed", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  other: { "geo.region": "IN-RJ", "geo.placename": "Jaipur" },
};

const professionalService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#service`,
  name: "Atal Bihari Rawat - Web Development & SEO Specialist",
  url: SITE.url,
  description: SITE.description,
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Jaipur" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  founder: { "@type": "Person", name: SITE.name, jobTitle: "Full-Stack Web Developer & WordPress Expert" },
  knowsAbout: ["WordPress", "Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
  sameAs: [...SITE.sameAs],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: "en-IN",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return (
    <html lang="en-IN" className={hand.variable}>
      <body>
        <JsonLd data={professionalService} />
        <JsonLd data={website} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        {adClient ? (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`}
            crossOrigin="anonymous"
          />
        ) : null}

       <Script id="microsoft-clarity" strategy="afterInteractive">
          {`window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)};
          const t=document.createElement("script");t.async=1;t.src="https://clarity.ms";
          document.head.appendChild(t);`}
        </Script>

      </body>
      //google analytics
        <GoogleAnalytics gaId="G-LKCYG3LK5K" />
    </html>
  );
}
