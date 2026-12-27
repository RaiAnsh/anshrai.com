import "./globals.css";
import Script from "next/script";
import { Besley, Radio_Canada_Big } from "next/font/google";
import { site } from "../data/profile";

const display = Besley({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Radio_Canada_Big({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Ansh Rai" },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: "en_CA",
    type: "website",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: site.url },
  other: {
    "google-site-verification": "R3wg1oa6FFzf-4UIi1YPTLB9wj983PMVggXiSxL0SRs",
  },
};

export const viewport = { themeColor: "#e6ebef" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  sameAs: [site.linkedin, site.github],
  jobTitle: "IT Operations Intern",
  worksFor: { "@type": "Organization", name: "Alpha Healthcare" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Toronto Metropolitan University" },
  knowsAbout: [
    "Cybersecurity compliance",
    "Governance, risk and compliance",
    "Access control",
    "Risk assessment",
    "IT project coordination",
    "Requirements gathering",
  ],
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* Google Analytics — only loads when env var is set */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
