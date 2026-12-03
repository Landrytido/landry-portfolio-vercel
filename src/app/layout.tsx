import "./globals.css";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { EMAIL, GITHUB, LINKEDIN, pageTitle } from "../../components/content";

const font = Outfit({ subsets: ["latin"], display: "swap" });

const url = "https://landry-portfolio.vercel.app";
const title = pageTitle.fr;
const description =
  "Portfolio de Landry Tido, analyste fonctionnel junior avec une base de développeur full-stack. Basé à Bruxelles, à la recherche d'un premier poste en CDI en Belgique.";
const images = [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Landry Tido" }];

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: "Landry Tido", url }],
  openGraph: { type: "website", locale: "fr_BE", url, siteName: "Landry Tido", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
  verification: { google: "6C_NU4a0x5wyHo00NEp9KYa01jHuMgFuh0M7QlEp_Sk" },
  alternates: { canonical: url },
  icons: {
    icon: [
      { url: "/icons/favicon.ico", sizes: "32x32" },
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/icons/site.webmanifest",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Landry Tido",
  jobTitle: "Analyste fonctionnel junior",
  url,
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Bruxelles", addressCountry: "BE" },
  sameAs: [GITHUB, LINKEDIN],
  alumniOf: { "@type": "EducationalOrganization", name: "EAFC Uccle" },
  knowsAbout: ["Analyse fonctionnelle", "UML", "Java", "Spring Boot", "React", "TypeScript", "MySQL"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={font.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
